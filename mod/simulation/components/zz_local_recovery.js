/** Player automation settings are synchronized commands, never local simulation configuration. */
var LocalRecovery = {
	"interval": 500,
	"validUnit": function(entity, player)
	{
		const health = Engine.QueryInterface(entity, IID_Health);
		return Engine.QueryInterface(entity, IID_Ownership)?.GetOwner() === player &&
			Engine.QueryInterface(entity, IID_Position)?.IsInWorld() &&
			Engine.QueryInterface(entity, IID_UnitAI) && Engine.QueryInterface(entity, IID_UnitMotion) &&
			health && health.GetHitpoints() > 0 &&
			(!health.IsUnhealable() || health.GetHitpoints() >= health.GetMaxHitpoints());
	},
	"queue": function(component, entity)
	{
		if (!component?.localExplorerSettings?.recovery || component.GetState() !== "active" ||
			!this.validUnit(entity, component.GetPlayerID()))
			return;
		const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
		if ((component.localRecoveryManualUntil?.[entity] || 0) > timer.GetTime())
			return;
		const health = Engine.QueryInterface(entity, IID_Health);
		if (health.GetHitpoints() / health.GetMaxHitpoints() * 100 > component.localExplorerSettings.trigger)
			return;
		component.localRecoveryPending ||= {};
		component.localRecoveryPending[entity] = true;
		if (!component.localRecoveryTimer)
			component.localRecoveryTimer = timer.SetInterval(component.entity, IID_Player,
				"LocalRecoveryTick", this.interval, this.interval, null);
	},
	"finish": function(component, entity, resume)
	{
		const state = component.localRecoveries?.[entity];
		if (component.localRecoveryPending)
			delete component.localRecoveryPending[entity];
		if (!state)
			return;
		delete component.localRecoveries[entity];
		const scout = component.localAutoScouts?.[entity];
		if (scout)
		{
			delete scout.recovering;
			const group = component.localAutoScoutGroups?.[scout.groupId];
			if (group)
				group.needsRefresh = true;
		}
		if (Engine.QueryInterface(+entity, IID_Ownership)?.GetOwner() !== component.GetPlayerID() ||
			!(Engine.QueryInterface(+entity, IID_Health)?.GetHitpoints() > 0))
			return;
		const ai = Engine.QueryInterface(+entity, IID_UnitAI);
		if (!ai)
			return;
		ai.SetSpeedMultiplier(1);
		ai.SwitchToStance(state.stance);
		// Restore non-movement state while garrisoned, but never issue a world order there.
		if (!Engine.QueryInterface(+entity, IID_Position)?.IsInWorld())
			return;
		ai.Stop(false);
		if (resume && !state.exploring)
			ai.AddOrders(state.orders);
	},
	"nearestHealer": function(entity, healers)
	{
		const position = Engine.QueryInterface(entity, IID_Position).GetPosition2D();
		let result;
		let distance = Infinity;
		for (const healer of healers)
		{
			if (healer === entity || !Engine.QueryInterface(healer, IID_Heal).CanHeal(entity))
				continue;
			const point = Engine.QueryInterface(healer, IID_Position).GetPosition2D();
			const squared = (point.x - position.x) ** 2 + (point.y - position.y) ** 2;
			if (squared < distance)
			{
				result = healer;
				distance = squared;
			}
		}
		return result;
	}
};
Engine.RegisterGlobal("LocalRecovery", LocalRecovery);

const localOriginalHealthChanged = Health.prototype.RegisterHealthChanged;
Health.prototype.RegisterHealthChanged = function(from)
{
	localOriginalHealthChanged.call(this, from);
	if (this.GetHitpoints() >= from)
		return;
	const owner = Engine.QueryInterface(this.entity, IID_Ownership)?.GetOwner();
	if (owner > 0)
		LocalRecovery.queue(QueryPlayerIDInterface(owner), this.entity);
};

Player.prototype.LocalRecoveryTick = function()
{
	const player = this.GetPlayerID();
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	const healers = range.GetEntitiesByPlayer(player).filter(entity =>
		Engine.QueryInterface(entity, IID_Heal) &&
		Engine.QueryInterface(entity, IID_Position)?.IsInWorld() &&
		Engine.QueryInterface(entity, IID_Health)?.GetHitpoints() > 0).sort((a, b) => a - b);
	this.localRecoveries ||= {};
	// Damage events enqueue candidates. No full army scan or per-unit timers are needed.
	const pending = Object.keys(this.localRecoveryPending || {}).map(Number).slice(0, 32);
	for (const entity of pending)
	{
		delete this.localRecoveryPending[entity];
		if (this.localRecoveries[entity] || !LocalRecovery.validUnit(entity, player))
			continue;
		const health = Engine.QueryInterface(entity, IID_Health);
		if (!this.localExplorerSettings?.recovery ||
			health.GetHitpoints() / health.GetMaxHitpoints() * 100 > this.localExplorerSettings.trigger)
			continue;
		const healer = LocalRecovery.nearestHealer(entity, healers);
		if (healer === undefined)
			continue;
		const ai = Engine.QueryInterface(entity, IID_UnitAI);
		const controller = ai.GetFormationController();
		const orders = (controller ? Engine.QueryInterface(controller, IID_UnitAI) : ai)?.GetOrders() || [];
		this.localRecoveries[entity] = {
			"orders": JSON.parse(JSON.stringify(orders.filter(order => order.type !== "FormationWalk"))),
			"stance": ai.GetStanceName(), "exploring": !!this.localAutoScouts?.[entity]
		};
		if (this.localAutoScouts?.[entity])
		{
			const scout = this.localAutoScouts[entity];
			scout.recovering = true;
			const group = this.localAutoScoutGroups?.[scout.groupId];
			if (group?.treasure?.collector === entity && typeof LocalTreasures !== "undefined")
				LocalTreasures.cancel(this, group, Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).GetTime());
		}
		ai.LeaveFormation(false);
		ai.Stop(false);
		ai.SwitchToStance("passive");
	}
	for (const key of Object.keys(this.localRecoveries))
	{
		const entity = +key;
		const state = this.localRecoveries[key];
		if (!LocalRecovery.validUnit(entity, player) || this.GetState() !== "active" ||
			!this.localExplorerSettings?.recovery)
		{
			LocalRecovery.finish(this, entity, this.GetState() === "active");
			continue;
		}
		const health = Engine.QueryInterface(entity, IID_Health);
		if (health.GetHitpoints() / health.GetMaxHitpoints() * 100 >= this.localExplorerSettings.resume)
		{
			LocalRecovery.finish(this, entity, true);
			continue;
		}
		const healer = LocalRecovery.nearestHealer(entity, healers);
		const ai = Engine.QueryInterface(entity, IID_UnitAI);
		if (healer === undefined)
		{
			if (state.status !== "waiting")
				ai.Stop(false);
			state.status = "waiting";
			delete state.healer;
			continue;
		}
		const position = Engine.QueryInterface(entity, IID_Position).GetPosition2D();
		const destination = Engine.QueryInterface(healer, IID_Position).GetPosition2D();
		const radius = Engine.QueryInterface(healer, IID_Heal).GetRange().max * 0.8;
		if ((position.x - destination.x) ** 2 + (position.y - destination.y) ** 2 <= radius ** 2)
		{
			if (state.status !== "healing")
				ai.Stop(false);
			ai.SetSpeedMultiplier(1);
			state.status = "healing";
		}
		else
		{
			if (state.healer !== healer || ai.IsIdle())
				ai.AddOrder("WalkToTarget", { "target": healer, "min": 0, "max": radius, "force": true }, false);
			ai.SetSpeedMultiplier(ai.GetRunMultiplier());
			state.status = "retreating";
		}
		state.healer = healer;
	}
	if (!Object.keys(this.localRecoveries).length && !Object.keys(this.localRecoveryPending || {}).length)
	{
		Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).CancelTimer(this.localRecoveryTimer);
		delete this.localRecoveryTimer;
	}
};

// Snapshot the existing wrappers so ordinary commands cancel both recovery and exploration.
for (const type of Object.keys(g_Commands))
{
	const original = g_Commands[type];
	g_Commands[type] = function(player, command, data)
	{
		const component = data.cmpPlayer;
		if (component.localExplorerSettings?.recovery && data.entities?.length)
		{
			const now = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).GetTime();
			component.localRecoveryManualUntil ||= {};
			for (const key of Object.keys(component.localRecoveryManualUntil))
				if (component.localRecoveryManualUntil[key] <= now)
					delete component.localRecoveryManualUntil[key];
			for (const entity of data.entities)
				if (Engine.QueryInterface(entity, IID_Ownership)?.GetOwner() === player)
				{
					LocalRecovery.finish(component, entity, false);
					component.localRecoveryManualUntil[entity] = now + 10000;
				}
		}
		return original(player, command, data);
	};
}

g_Commands["local-auto-scout-settings"] = function(player, command, data)
{
	const settings = command.settings;
	if (!settings || ["treasures", "dangerMemory", "riskAvoidance", "coordination"].some(key =>
		settings[key] !== undefined && typeof settings[key] !== "boolean") ||
		[["dangerSeconds", 15, 600], ["dangerRadius", 16, 128], ["riskMargin", 8, 64],
			["squadSeparation", 48, 240], ["coverageSeconds", 15, 300]].some(([key, min, max]) =>
			settings[key] !== undefined && (!Number.isInteger(settings[key]) || settings[key] < min || settings[key] > max)) ||
		typeof settings.recovery !== "boolean" || typeof settings.discovery !== "boolean" ||
		!Number.isInteger(settings.trigger) || !Number.isInteger(settings.resume) ||
		settings.trigger < 5 || settings.trigger > 75 || settings.resume <= settings.trigger || settings.resume > 100 ||
		!["balanced", "nearby", "distant"].includes(settings.mode))
		return;
	const component = data.cmpPlayer;
	const first = !component.localExplorerSettings;
	component.localExplorerSettings = {
		"recovery": settings.recovery, "discovery": settings.discovery, "treasures": settings.treasures !== false,
		"trigger": settings.trigger, "resume": settings.resume, "mode": settings.mode,
		"dangerMemory": settings.dangerMemory !== false, "riskAvoidance": settings.riskAvoidance !== false,
		"dangerSeconds": settings.dangerSeconds ?? 120, "dangerRadius": settings.dangerRadius ?? 48,
		"riskMargin": settings.riskMargin ?? 24, "coordination": settings.coordination !== false,
		"squadSeparation": settings.squadSeparation ?? 96, "coverageSeconds": settings.coverageSeconds ?? 90
	};
	if (!component.localExplorerSettings.coordination)
	{
		delete component.localScoutCoverage;
		delete component.localScoutCoverageNextSample;
	}
	if (!component.localExplorerSettings.dangerMemory)
		delete component.localScoutDangerMemory;
	if (!component.localExplorerSettings.riskAvoidance)
		delete component.localScoutVisibleRisk;
	if (!settings.recovery)
		for (const entity of Object.keys(component.localRecoveries || {}))
			LocalRecovery.finish(component, entity, true);
	// Cover already injured units when enabling the feature or loading an existing game.
	if (settings.recovery && (first || command.scan === true))
		for (const entity of Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager).GetEntitiesByPlayer(player))
			LocalRecovery.queue(component, entity);
};

g_Commands["local-auto-scout-mode"] = function(player, command, data)
{
	if (!["balanced", "nearby", "distant"].includes(command.mode))
		return;
	for (const entity of [...new Set(data.entities || [])])
		if (LocalAutoScout.domain(entity, player))
		{
			const group = data.cmpPlayer.localAutoScoutGroups?.[data.cmpPlayer.localAutoScouts?.[entity]?.groupId];
			if (group)
			{
				group.mode = command.mode;
				group.needsRefresh = false;
				delete group.target;
			}
		}
};

GuiInterface.prototype.GetLocalExplorerDetails = function(player, entities)
{
	const component = QueryPlayerIDInterface(player);
	if (!component || !Array.isArray(entities))
		return [];
	return entities.slice(0, 256).filter(entity =>
		Engine.QueryInterface(entity, IID_Ownership)?.GetOwner() === player).map(entity => {
		const group = component.localAutoScoutGroups?.[component.localAutoScouts?.[entity]?.groupId];
		return {
			"entity": entity, "status": component.localRecoveries?.[entity]?.status || group?.status ||
				(component.localAutoScoutCompleted?.[entity] ? "complete" : "inactive"),
			"mode": group?.mode || component.localExplorerSettings?.mode || "balanced"
		};
	});
};
GuiInterface.prototype.exposedFunctions.GetLocalExplorerDetails = 1;
