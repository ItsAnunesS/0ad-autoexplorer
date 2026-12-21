/** Test-only component patch. This file must never be shipped in a mod release. */
var originalLocalScoutPlayerInit = Player.prototype.Init;
Player.prototype.Init = function()
{
	originalLocalScoutPlayerInit.call(this);
	Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).SetTimeout(
		this.entity, IID_Player, "LocalAutoScoutProbe", 5000, "start");
};

Player.prototype.LocalAutoScoutProbe = function(stage)
{
	if (this.GetPlayerID() !== 1)
		return;
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
	if (stage === "start")
	{
		const entities = range.GetEntitiesByPlayer(1);
		const cavalry = entities.filter(entity => LocalAutoScout.isCavalry(entity, 1));
		if (!cavalry.length)
		{
			error("AUTOSCOUT TEST: no cavalry available");
			return;
		}
		const first = cavalry[0];
		const origin = Engine.QueryInterface(first, IID_Position).GetPosition2D();
		const template = Engine.QueryInterface(SYSTEM_ENTITY, IID_TemplateManager).GetCurrentTemplateName(first);
		for (let index = 1; index < 4; ++index)
		{
			const entity = Engine.AddEntity(template);
			Engine.QueryInterface(entity, IID_Ownership).SetOwner(1);
			Engine.QueryInterface(entity, IID_Position).JumpTo(origin.x + index * 3, origin.y + index * 2);
			cavalry.push(entity);
		}
		const infantry = entities.find(entity =>
			Engine.QueryInterface(entity, IID_Identity)?.GetClassesList().includes("Infantry"));
		this.localProbe = {
			"cavalry": cavalry, "origin": { "x": origin.x, "y": origin.y },
			"infantryOrders": JSON.stringify(Engine.QueryInterface(infantry, IID_UnitAI).GetOrders()),
			"explored": range.GetPercentMapExplored(1), "samples": 0, "maximumSpread": 0
		};
		ProcessCommand(1, { "type": "local-auto-scout", "entities": [...cavalry, infantry] });
		if (this.localAutoScouts[infantry] || JSON.stringify(
			Engine.QueryInterface(infantry, IID_UnitAI).GetOrders()) !== this.localProbe.infantryOrders)
			error("AUTOSCOUT TEST: mixed selection changed infantry orders");
		else
			warn("AUTOSCOUT TEST MIXED SELECTION PASS");
		warn("AUTOSCOUT TEST START " + JSON.stringify({ "cavalry": cavalry.length,
			"explored": this.localProbe.explored }));
		timer.SetTimeout(this.entity, IID_Player, "LocalAutoScoutProbe", 1000, "sample");
		return;
	}
	const probe = this.localProbe;
	const positions = probe.cavalry.map(entity => Engine.QueryInterface(entity, IID_Position).GetPosition2D());
	const controllers = probe.cavalry.map(entity => Engine.QueryInterface(entity, IID_UnitAI).GetFormationController());
	if (controllers[0] && controllers.every(controller => controller === controllers[0]))
		probe.formationConfirmed = true;
	for (const point of positions)
		probe.maximumSpread = Math.max(probe.maximumSpread,
			Math.sqrt((point.x - positions[0].x) ** 2 + (point.y - positions[0].y) ** 2));
	if (++probe.samples < 40)
	{
		timer.SetTimeout(this.entity, IID_Player, "LocalAutoScoutProbe", 1000, "sample");
		return;
	}
	const minimumDistance = Math.min(...positions.map(point =>
		Math.sqrt((point.x - probe.origin.x) ** 2 + (point.y - probe.origin.y) ** 2)));
	const explored = range.GetPercentMapExplored(1);
	if (minimumDistance < 20 || explored <= probe.explored || !probe.formationConfirmed || probe.maximumSpread > 60)
		error("AUTOSCOUT TEST: squad movement failed " + JSON.stringify({ minimumDistance, explored,
			"formationConfirmed": probe.formationConfirmed, "maximumSpread": probe.maximumSpread }));
	else
		warn("AUTOSCOUT TEST SQUAD MOVEMENT PASS " + JSON.stringify({ minimumDistance,
			explored, "before": probe.explored, "maximumSpread": probe.maximumSpread }));
	ProcessCommand(1, { "type": "walk", "entities": [probe.cavalry[0]],
		"x": positions[0].x + 5, "z": positions[0].y + 5, "queued": false });
	if (this.localAutoScouts[probe.cavalry[0]] || probe.cavalry.slice(1).some(entity => !this.localAutoScouts[entity]))
		error("AUTOSCOUT TEST: partial manual cancellation failed");
	else
		warn("AUTOSCOUT TEST PARTIAL CANCEL PASS");
	delete this.localProbe;
};
