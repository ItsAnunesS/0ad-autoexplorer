/** Test-only native recovery contract. Never package this probe. */
const originalRecoveryProbeNotification = GuiInterface.prototype.PushNotification;
GuiInterface.prototype.PushNotification = function(notification)
{
	if (notification.type === "local-autoexplorer-discovery")
		this.localRecoveryProbeNotice = notification;
	return originalRecoveryProbeNotification.call(this, notification);
};
const originalRecoveryProbeInit = Player.prototype.Init;
Player.prototype.Init = function()
{
	originalRecoveryProbeInit.call(this);
	Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).SetTimeout(this.entity, IID_Player,
		"LocalRecoveryProbe", 5000, "start");
};
Player.prototype.LocalRecoveryProbe = function(stage)
{
	if (this.GetPlayerID() !== 1)
		return;
	const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	if (stage === "start")
	{
		const unit = range.GetEntitiesByPlayer(1).find(entity => LocalRecovery.validUnit(entity, 1) &&
			Engine.QueryInterface(entity, IID_Identity).GetClassesList().includes("Infantry"));
		if (!unit)
			throw new Error("RECOVERY_PROBE: missing infantry");
		const origin = Engine.QueryInterface(unit, IID_Position).GetPosition2D();
		const healer = Engine.AddEntity("units/athen/support_healer_b");
		Engine.QueryInterface(healer, IID_Ownership).SetOwner(1);
		Engine.QueryInterface(healer, IID_Position).JumpTo(origin.x + 25, origin.y);
		ProcessCommand(1, { "type": "local-auto-scout-settings", "settings": {
			"recovery": true, "discovery": true, "trigger": 30, "resume": 85, "mode": "balanced"
		} });
		ProcessCommand(1, { "type": "walk", "entities": [unit], "x": origin.x + 8, "z": origin.y + 20, "queued": false });
		// Simulate elapsed manual priority without waiting ten seconds in this probe.
		this.localRecoveryManualUntil[unit] = 0;
		const orders = JSON.stringify(Engine.QueryInterface(unit, IID_UnitAI).GetOrders());
		const health = Engine.QueryInterface(unit, IID_Health);
		health.Reduce(health.GetHitpoints() - health.GetMaxHitpoints() * 0.2);
		const cavalry = range.GetEntitiesByPlayer(1).filter(entity => LocalAutoScout.isCavalry(entity, 1));
		ProcessCommand(1, { "type": "local-auto-scout", "entities": cavalry });
		this.localRecoveryProbeData = { "unit": unit, "healer": healer, "orders": orders, "stage": 0 };
		timer.SetTimeout(this.entity, IID_Player, "LocalRecoveryProbe", 1000, "check");
		return;
	}
	const probe = this.localRecoveryProbeData;
	if (stage === "check")
	{
		if (!this.localRecoveries?.[probe.unit] || this.localRecoveries[probe.unit].healer !== probe.healer)
			throw new Error("RECOVERY_PROBE: native retreat did not start");
		if (JSON.stringify(this.localRecoveries[probe.unit].orders) !== probe.orders)
			throw new Error("RECOVERY_PROBE: order snapshot changed");
		probe.checks = 0;
		this.localDiscoveryInitialized = true;
		this.localDiscoveries = {};
		this.localDiscoveryNextScan = 0;
		LocalDiscoveries.scan(this, timer.GetTime());
		const notice = Engine.QueryInterface(SYSTEM_ENTITY, IID_GuiInterface).localRecoveryProbeNotice;
		if (!notice || !notice.players.includes(1))
			throw new Error("RECOVERY_PROBE: native visible discovery query failed");
		timer.SetTimeout(this.entity, IID_Player, "LocalRecoveryProbe", 500, "resume");
		return;
	}
	if (stage === "resume")
	{
		if (this.localRecoveries[probe.unit] && ++probe.checks < 120)
		{
			timer.SetTimeout(this.entity, IID_Player, "LocalRecoveryProbe", 500, "resume");
			return;
		}
		if (this.localRecoveries[probe.unit] ||
			Engine.QueryInterface(probe.unit, IID_Health).GetHitpoints() <
			Engine.QueryInterface(probe.unit, IID_Health).GetMaxHitpoints() * 0.85 ||
			JSON.stringify(Engine.QueryInterface(probe.unit, IID_UnitAI).GetOrders()) !== probe.orders)
			throw new Error("RECOVERY_PROBE: native orders did not resume");
		warn("AUTOEXPLORER_RECOVERY_OK " + JSON.stringify({ "unit": probe.unit, "healer": probe.healer }));
	}
};
