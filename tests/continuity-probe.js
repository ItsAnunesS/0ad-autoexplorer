/** Test-only five-minute continuity probe. Never include it in a release package. */
var originalContinuityPlayerInit = Player.prototype.Init;
Player.prototype.Init = function()
{
	originalContinuityPlayerInit.call(this);
	Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).SetTimeout(
		this.entity, IID_Player, "LocalAutoScoutContinuityProbe", 5000, "start");
};

Player.prototype.LocalAutoScoutContinuityProbe = function(stage)
{
	if (this.GetPlayerID() !== 1)
		return;
	const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	if (stage === "start")
	{
		const entity = range.GetEntitiesByPlayer(1).find(unit => LocalAutoScout.isCavalry(unit, 1));
		if (entity === undefined)
		{
			error("AUTOSCOUT CONTINUITY: no cavalry available");
			return;
		}
		ProcessCommand(1, { "type": "local-auto-scout", "entities": [entity] });
		this.localContinuityProbe = {
			"entity": entity, "samples": 0, "stationary": 0, "maximumStationary": 0,
			"idleSamples": 0, "inactiveSamples": 0
		};
	}
	const probe = this.localContinuityProbe;
	const unitAI = Engine.QueryInterface(probe.entity, IID_UnitAI);
	const position = Engine.QueryInterface(probe.entity, IID_Position);
	if (!unitAI || !position?.IsInWorld())
	{
		error("AUTOSCOUT CONTINUITY: scout is no longer available");
		return;
	}
	const point = position.GetPosition2D();
	if (probe.lastPosition && timer.GetTime() > 7000 &&
		Math.hypot(point.x - probe.lastPosition.x, point.y - probe.lastPosition.y) < 0.05)
		probe.stationary += 200;
	else
		probe.stationary = 0;
	probe.maximumStationary = Math.max(probe.maximumStationary, probe.stationary);
	if (unitAI.IsIdle())
		++probe.idleSamples;
	if (!this.localAutoScouts?.[probe.entity])
		++probe.inactiveSamples;
	probe.lastPosition = { "x": point.x, "y": point.y };
	if (++probe.samples < 1500)
	{
		timer.SetTimeout(this.entity, IID_Player, "LocalAutoScoutContinuityProbe", 200, "sample");
		return;
	}
	warn("AUTOSCOUT CONTINUITY RESULT " + JSON.stringify({
		"seconds": timer.GetTime() / 1000, "explored": range.GetPercentMapExplored(1),
		"maximumStationary": probe.maximumStationary, "idleSamples": probe.idleSamples,
		"inactiveSamples": probe.inactiveSamples
	}));
};
