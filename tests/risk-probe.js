/** Native observed-risk fixture. Never ship this probe. */
const originalRiskProbeInit = Player.prototype.Init;
Player.prototype.Init = function()
{
	originalRiskProbeInit.call(this);
	Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).SetTimeout(this.entity, IID_Player, "LocalRiskProbe", 3000, "spawn");
};
Player.prototype.LocalRiskProbe = function(stage)
{
	if (this.GetPlayerID() !== 1)
		return;
	const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	if (stage === "spawn")
	{
		const scout = range.GetEntitiesByPlayer(1).find(entity => LocalAutoScout.isCavalry(entity, 1));
		if (!scout)
			throw new Error("RISK_PROBE: no cavalry");
		const point = Engine.QueryInterface(scout, IID_Position).GetPosition2D();
		const template = Engine.QueryInterface(SYSTEM_ENTITY, IID_TemplateManager).GetCurrentTemplateName(scout);
		const companion = Engine.AddEntity(template);
		Engine.QueryInterface(companion, IID_Ownership).SetOwner(1);
		Engine.QueryInterface(companion, IID_Position).JumpTo(point.x + 3, point.y + 3);
		const enemy = Engine.AddEntity("structures/athen/defense_tower");
		Engine.QueryInterface(enemy, IID_Ownership).SetOwner(2);
		Engine.QueryInterface(enemy, IID_Position).JumpTo(point.x + 20, point.y);
		Engine.QueryInterface(enemy, IID_UnitAI)?.SwitchToStance("standground");
		Engine.QueryInterface(enemy, IID_Resistance).SetInvulnerability(true);
		ProcessCommand(1, { "type": "local-auto-scout-settings", "settings": { "recovery": false,
			"discovery": false, "treasures": false, "trigger": 30, "resume": 85, "mode": "balanced",
			"dangerSeconds": 15, "dangerRadius": 32, "riskMargin": 24, "riskAvoidance": true, "dangerMemory": true } });
		ProcessCommand(1, { "type": "local-auto-scout", "entities": [scout, companion] });
		this.riskProbe = { scout, companion, enemy, "checks": 0 };
		timer.SetTimeout(this.entity, IID_Player, "LocalRiskProbe", 500, "check");
		return;
	}
	const probe = this.riskProbe;
	if (stage === "check")
	{
		if (!this.localScoutVisibleRisk?.land.length && ++probe.checks < 10)
		{
			timer.SetTimeout(this.entity, IID_Player, "LocalRiskProbe", 250, "check");
			return;
		}
		if (!this.localScoutVisibleRisk?.land.length)
			throw new Error("RISK_PROBE: visible native ranged threat was not detected " + JSON.stringify({
				"enemy": QueryPlayerIDInterface(1, IID_Diplomacy).IsEnemy(2),
				"visible": range.GetLosVisibility(probe.enemy, 1),
				"types": Engine.QueryInterface(probe.enemy, IID_Attack)?.GetAttackTypes(),
				"can": Engine.QueryInterface(probe.enemy, IID_Attack)?.CanAttack(probe.scout, ["Ranged"]),
				"health": Engine.QueryInterface(probe.enemy, IID_Health)?.GetHitpoints(),
				"settings": this.localExplorerSettings,
				"scout": Engine.QueryInterface(probe.scout, IID_Position)?.GetPosition2D(),
				"position": Engine.QueryInterface(probe.enemy, IID_Position)?.GetPosition2D()
			}));
		const group = this.localAutoScoutGroups[this.localAutoScouts[probe.scout].groupId];
		const context = LocalScoutRisk.context(this, [probe.scout, probe.companion], timer.GetTime());
		if (group.target && !LocalScoutRisk.routeSafe(context, group.target.x, group.target.z))
			throw new Error("RISK_PROBE: unsafe native squad destination");
		Engine.QueryInterface(probe.scout, IID_Health).Reduce(1);
		if (!Object.keys(this.localScoutDangerMemory || {}).length)
			throw new Error("RISK_PROBE: native damage did not create memory");
		ProcessCommand(1, { "type": "walk", "entities": [probe.scout], "x": 40, "z": 40, "queued": false });
		if (this.localAutoScouts[probe.scout] || !this.localAutoScouts[probe.companion])
			throw new Error("RISK_PROBE: manual priority or partial cancellation failed");
		Engine.QueryInterface(probe.enemy, IID_Ownership).SetOwner(1);
		timer.SetTimeout(this.entity, IID_Player, "LocalRiskProbe", 17000, "expiry");
		return;
	}
	LocalScoutRisk.scan(this, timer.GetTime());
	if (Object.keys(this.localScoutDangerMemory || {}).length || this.localScoutVisibleRisk?.land.length)
		throw new Error("RISK_PROBE: expired memory or former enemy remained dangerous");
	warn("AUTOEXPLORER_RISK_OK " + JSON.stringify({ "damageMemory": true, "nativeThreat": true,
		"safeSquadTarget": true, "manualPriority": true, "expired": true }));
};
