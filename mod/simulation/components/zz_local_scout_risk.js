/** Danger uses observed damage and currently visible enemies, never hidden attacker positions. */
var LocalScoutRisk = {
	"footprintRadius": function(entity)
	{
		const shape = Engine.QueryInterface(entity, IID_Footprint)?.GetShape();
		return shape?.type === "circle" ? shape.radius : shape?.type === "square" ?
			Math.hypot(shape.width, shape.depth) / 2 : 0;
	},
	"remember": function(component, entity)
	{
		if (!component?.localAutoScouts?.[entity] || component.GetState() !== "active" ||
			component.localExplorerSettings?.dangerMemory === false)
			return;
		const domain = LocalAutoScout.domain(entity, component.GetPlayerID());
		if (!domain)
			return;
		const position = Engine.QueryInterface(entity, IID_Position).GetPosition2D();
		const now = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).GetTime();
		const memory = component.localScoutDangerMemory ||= {};
		for (const key of Object.keys(memory))
			if (memory[key].expires <= now)
				delete memory[key];
		const key = domain + ":" + Math.floor(position.x / 32) + ":" + Math.floor(position.y / 32);
		if (!memory[key] && Object.keys(memory).length >= 64)
		{
			const oldest = Object.keys(memory).sort((a, b) => memory[a].expires - memory[b].expires || (a < b ? -1 : a > b ? 1 : 0))[0];
			delete memory[oldest];
		}
		memory[key] = { "x": position.x, "z": position.y, "domain": domain,
			"expires": now + (component.localExplorerSettings?.dangerSeconds || 120) * 1000 };
	},
	"scan": function(component, now)
	{
		for (const key of Object.keys(component.localScoutDangerMemory || {}))
			if (component.localScoutDangerMemory[key].expires <= now)
				delete component.localScoutDangerMemory[key];
		if (component.localExplorerSettings?.riskAvoidance === false)
		{
			delete component.localScoutVisibleRisk;
			return;
		}
		if (component.localScoutVisibleRisk?.nextScan > now)
			return;
		const player = component.GetPlayerID();
		const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
		const diplomacy = QueryPlayerIDInterface(player, IID_Diplomacy);
		const enemies = Engine.QueryInterface(SYSTEM_ENTITY, IID_PlayerManager).GetAllPlayers()
			.filter(owner => owner > 0 && diplomacy.IsEnemy(owner));
		const threats = { "land": {}, "water": {} };
		const counts = { "land": 0, "water": 0 };
		for (const key of Object.keys(component.localAutoScouts || {}))
		{
			const entity = +key;
			const domain = LocalAutoScout.domain(entity, player);
			if (!domain || component.localAutoScouts[key].recovering)
				continue;
			const origin = Engine.QueryInterface(entity, IID_Position).GetPosition2D();
			const nearby = range.ExecuteQueryAroundPos(origin, 0, 192, enemies, IID_Attack, false).sort((a, b) => a - b);
			for (const target of nearby)
			{
				if ((!threats[domain][target] && counts[domain] >= 64) ||
					range.GetLosVisibility(target, player) !== "visible")
					continue;
				const owner = Engine.QueryInterface(target, IID_Ownership)?.GetOwner();
				const position = Engine.QueryInterface(target, IID_Position);
				if (!(owner > 0) || !diplomacy.IsEnemy(owner) || !position?.IsInWorld() ||
					!(Engine.QueryInterface(target, IID_Health)?.GetHitpoints() > 0))
					continue;
				const attack = Engine.QueryInterface(target, IID_Attack);
				const ranges = attack.GetAttackTypes().filter(type => ["Melee", "Ranged"].includes(type) &&
					attack.CanAttack(entity, [type])).map(type => attack.GetRange(type).max);
				if (!ranges.length)
					continue;
				const point = position.GetPosition2D();
				const radius = Math.max(...ranges) + this.footprintRadius(target) +
					(component.localExplorerSettings?.riskMargin || 24);
				if (!threats[domain][target])
					++counts[domain];
				if (!threats[domain][target] || radius > threats[domain][target].radius)
					threats[domain][target] = { "x": point.x, "z": point.y, "radius": radius };
			}
		}
		component.localScoutVisibleRisk = { "nextScan": now + 1000,
			"land": Object.values(threats.land), "water": Object.values(threats.water) };
	},
	"context": function(component, entities, now)
	{
		const domain = LocalAutoScout.domain(entities[0], component.GetPlayerID());
		const settings = component.localExplorerSettings;
		const zones = settings?.dangerMemory === false ? [] :
			Object.values(component.localScoutDangerMemory || {}).filter(zone => zone.domain === domain && zone.expires > now)
				.map(zone => ({ "x": zone.x, "z": zone.z, "radius": settings?.dangerRadius || 48 }));
		if (settings?.riskAvoidance !== false)
		{
			const clearance = Math.max(...entities.map(entity => this.footprintRadius(entity)));
			zones.push(...(component.localScoutVisibleRisk?.[domain] || []).map(zone =>
				({ "x": zone.x, "z": zone.z, "radius": zone.radius + clearance })));
		}
		return { "zones": zones, "origins": entities.map(entity =>
			Engine.QueryInterface(entity, IID_Position).GetPosition2D()) };
	},
	"exposed": function(context)
	{
		return context.origins.some(point => context.zones.some(zone =>
			(point.x - zone.x) ** 2 + (point.y - zone.z) ** 2 <= zone.radius ** 2));
	},
	"routeSafe": function(context, x, z)
	{
		for (const zone of context.zones)
		{
			if ((x - zone.x) ** 2 + (z - zone.z) ** 2 <= zone.radius ** 2)
				return false;
			for (const origin of context.origins)
			{
				const dx = x - origin.x;
				const dz = z - origin.y;
				const ox = origin.x - zone.x;
				const oz = origin.y - zone.z;
				// An outward route lets scouts escape a circle they are already inside.
				if (ox * ox + oz * oz <= zone.radius ** 2)
				{
					if (ox * dx + oz * dz < 0)
						return false;
					continue;
				}
				const length = dx * dx + dz * dz;
				const t = length ? Math.max(0, Math.min(1, -(ox * dx + oz * dz) / length)) : 0;
				if ((ox + t * dx) ** 2 + (oz + t * dz) ** 2 <= zone.radius ** 2)
					return false;
			}
		}
		return true;
	}
};
Engine.RegisterGlobal("LocalScoutRisk", LocalScoutRisk);
const localRiskHealthChanged = Health.prototype.RegisterHealthChanged;
Health.prototype.RegisterHealthChanged = function(from)
{
	localRiskHealthChanged.call(this, from);
	if (this.GetHitpoints() < from)
	{
		const owner = Engine.QueryInterface(this.entity, IID_Ownership)?.GetOwner();
		if (owner > 0)
			LocalScoutRisk.remember(QueryPlayerIDInterface(owner), this.entity);
	}
};
