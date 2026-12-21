/** Complementary routes use only owned squads' plans and sampled movement. */
var LocalScoutCoordination = {
	"activeDomain": function(component, entity)
	{
		const scout = component.localAutoScouts?.[entity];
		const domain = LocalAutoScout.domain(entity, component.GetPlayerID());
		if (!scout || scout.recovering || !domain)
			return undefined;
		const health = Engine.QueryInterface(entity, IID_Health);
		if (health && health.GetHitpoints() <= 0 ||
			/FLEE|COMBAT/.test(Engine.QueryInterface(entity, IID_UnitAI).GetCurrentState()))
			return undefined;
		return domain;
	},
	"updateCoverage": function(component, now)
	{
		if (component.localExplorerSettings?.coordination === false)
			return;
		const coverage = component.localScoutCoverage ||= {};
		for (const key of Object.keys(coverage))
			if (coverage[key].expires <= now)
				delete coverage[key];
		if (component.localScoutCoverageNextSample > now)
			return;
		component.localScoutCoverageNextSample = now + 1000;
		for (const key of Object.keys(component.localAutoScouts || {}))
		{
			const entity = +key;
			const scout = component.localAutoScouts[key];
			const domain = this.activeDomain(component, entity);
			const group = component.localAutoScoutGroups?.[scout.groupId];
			if (!domain || !group || !LocalAutoScout.claimsFrontier(group))
				continue;
			const point = Engine.QueryInterface(entity, IID_Position).GetPosition2D();
			const cell = domain + ":" + scout.groupId + ":" + Math.floor(point.x / 48) + ":" + Math.floor(point.y / 48);
			if (!coverage[cell] && Object.keys(coverage).length >= 256)
			{
				const oldest = Object.keys(coverage).sort((a, b) => coverage[a].expires - coverage[b].expires ||
					(a < b ? -1 : a > b ? 1 : 0))[0];
				delete coverage[oldest];
			}
			coverage[cell] = { "x": point.x, "z": point.y, "domain": domain, "groupId": scout.groupId,
				"expires": now + (component.localExplorerSettings?.coverageSeconds || 90) * 1000 };
		}
	},
	"segmentDistance": function(x, z, start, end)
	{
		const dx = end.x - start.x;
		const dz = end.z - start.z;
		const length = dx * dx + dz * dz;
		const t = length ? Math.max(0, Math.min(1, ((x - start.x) * dx + (z - start.z) * dz) / length)) : 0;
		return Math.hypot(x - start.x - t * dx, z - start.z - t * dz);
	},
	"trimmedStart": function(start, end)
	{
		const length = Math.hypot(end.x - start.x, end.z - start.z);
		return length > 32 ? { "x": start.x + (end.x - start.x) * 32 / length,
			"z": start.z + (end.z - start.z) * 32 / length } : undefined;
	},
	"routeDistance": function(a, b, c, d)
	{
		const ax = b.x - a.x;
		const az = b.z - a.z;
		const bx = d.x - c.x;
		const bz = d.z - c.z;
		const denominator = ax * bz - az * bx;
		if (denominator)
		{
			const cx = c.x - a.x;
			const cz = c.z - a.z;
			const t = (cx * bz - cz * bx) / denominator;
			const u = (cx * az - cz * ax) / denominator;
			if (t >= 0 && t <= 1 && u >= 0 && u <= 1)
				return 0;
		}
		return Math.min(this.segmentDistance(a.x, a.z, c, d), this.segmentDistance(b.x, b.z, c, d),
			this.segmentDistance(c.x, c.z, a, b), this.segmentDistance(d.x, d.z, a, b));
	},
	"preference": function(component, groupId, entities, now)
	{
		if (component.localExplorerSettings?.coordination === false)
			return undefined;
		const player = component.GetPlayerID();
		const domain = LocalAutoScout.domain(entities[0], player);
		const claims = [];
		for (const [key, group] of Object.entries(component.localAutoScoutGroups || {}))
		{
			if (+key === groupId || !LocalAutoScout.claimsFrontier(group))
				continue;
			const members = LocalAutoScout.members(component, +key).filter(entity => this.activeDomain(component, entity) === domain);
			if (!members.length)
				continue;
			const points = members.map(entity => Engine.QueryInterface(entity, IID_Position).GetPosition2D());
			const start = { "x": points.reduce((sum, point) => sum + point.x, 0) / points.length,
				"z": points.reduce((sum, point) => sum + point.y, 0) / points.length };
			claims.push({ "start": this.trimmedStart(start, group.target), "end": group.target });
		}
		const history = Object.values(component.localScoutCoverage || {}).filter(cell =>
			cell.domain === domain && cell.groupId !== groupId && cell.expires > now);
		if (!claims.length && !history.length)
			return undefined;
		const origins = entities.map(entity => Engine.QueryInterface(entity, IID_Position).GetPosition2D());
		const origin = { "x": origins.reduce((sum, point) => sum + point.x, 0) / origins.length,
			"z": origins.reduce((sum, point) => sum + point.y, 0) / origins.length };
		const separation = component.localExplorerSettings?.squadSeparation || 96;
		return (x, z) => {
			let pressure = 0;
			const end = { x, z };
			const start = this.trimmedStart(origin, end);
			for (const claim of claims)
			{
				const distance = Math.hypot(x - claim.end.x, z - claim.end.z);
				if (distance < separation)
					pressure = Math.max(pressure, 1 + (1 - distance / separation));
				// Ignore the first 32 meters of both routes so squads can leave a shared base.
				if (start && claim.start)
				{
					const corridor = this.routeDistance(start, end, claim.start, claim.end);
					if (corridor < separation / 2)
						pressure = Math.max(pressure, 1 + (1 - corridor / (separation / 2)));
				}
			}
			for (const cell of history)
			{
				const distance = Math.hypot(x - cell.x, z - cell.z);
				if (distance < separation / 2)
					pressure = Math.max(pressure, 0.25 + 0.25 * (1 - distance / (separation / 2)));
			}
			return pressure;
		};
	}
};
Engine.RegisterGlobal("LocalScoutCoordination", LocalScoutCoordination);
