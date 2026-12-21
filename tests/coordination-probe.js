/** Native multi-squad coordination fixture. Never ship this probe. */
const originalCoordinationProbeInit = Player.prototype.Init;
Player.prototype.Init = function()
{
	originalCoordinationProbeInit.call(this);
	Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).SetTimeout(this.entity, IID_Player,
		"LocalCoordinationProbe", 2000, "spawn");
};
Player.prototype.LocalCoordinationProbe = function(stage)
{
	if (this.GetPlayerID() !== 1)
		return;
	const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	if (stage === "spawn")
	{
		const terrain = Engine.QueryInterface(SYSTEM_ENTITY, IID_Terrain);
		const water = Engine.QueryInterface(SYSTEM_ENTITY, IID_WaterManager);
		let origin;
		// Fixture placement may inspect terrain. Runtime coordination reads only own movement and plans.
		for (let x = 120; !origin && x < terrain.GetMapSize() - 120; x += 60)
			for (let z = 120; !origin && z < terrain.GetMapSize() - 120; z += 60)
				if ((!range.GetLosCircular() || Math.hypot(x - terrain.GetMapSize() / 2,
					z - terrain.GetMapSize() / 2) < terrain.GetMapSize() / 2 - 100) &&
					[[-40, -40], [60, -40], [-40, 60], [60, 60], [0, 0]].every(([dx, dz]) =>
					water.GetWaterLevel(x + dx, z + dz) - terrain.GetGroundLevel(x + dx, z + dz) > 5))
					origin = { x, z };
		if (!origin)
			throw new Error("COORDINATION_PROBE: no water fixture");
		const spawn = (template, x, z) => {
			const entity = Engine.AddEntity(template);
			Engine.QueryInterface(entity, IID_Ownership).SetOwner(1);
			Engine.QueryInterface(entity, IID_Position).JumpTo(x, z);
			return entity;
		};
		const first = range.GetEntitiesByPlayer(1).find(entity => LocalAutoScout.isCavalry(entity, 1));
		const point = Engine.QueryInterface(first, IID_Position).GetPosition2D();
		const template = Engine.QueryInterface(SYSTEM_ENTITY, IID_TemplateManager).GetCurrentTemplateName(first);
		const cavalry = [first, spawn(template, point.x + 3, point.y + 3),
			spawn(template, point.x + 10, point.y), spawn(template, point.x + 13, point.y + 3)];
		const ships = [[0, 0], [24, 0], [0, 30], [24, 30]].map(([dx, dz]) =>
			spawn("units/athen/ship_scout", origin.x + dx, origin.z + dz));
		this.coordinationProbe = { "squads": [cavalry.slice(0, 2), cavalry.slice(2), ships.slice(0, 2), ships.slice(2)],
			"samples": 0, "landGap": 0, "waterGap": 0, "explored": range.GetPercentMapExplored(1) };
		timer.SetTimeout(this.entity, IID_Player, "LocalCoordinationProbe", 1000, "activate");
		return;
	}
	const probe = this.coordinationProbe;
	if (stage === "activate")
	{
		ProcessCommand(1, { "type": "local-auto-scout-settings", "settings": { "recovery": false,
			"discovery": false, "treasures": false, "dangerMemory": false, "riskAvoidance": false,
			"trigger": 30, "resume": 85, "mode": "balanced", "coordination": true,
			"squadSeparation": 96, "coverageSeconds": 90 } });
		for (const entities of probe.squads)
			ProcessCommand(1, { "type": "local-auto-scout", "entities": entities });
		probe.groups = probe.squads.map(entities => this.localAutoScouts[entities[0]].groupId);
		if (new Set(probe.groups).size !== 4)
			throw new Error("COORDINATION_PROBE: squads merged");
	}
	for (const [a, b, field] of [[0, 1, "landGap"], [2, 3, "waterGap"]])
	{
		const first = this.localAutoScoutGroups[probe.groups[a]]?.target;
		const second = this.localAutoScoutGroups[probe.groups[b]]?.target;
		if (first && second)
			probe[field] = Math.max(probe[field], Math.hypot(first.x - second.x, first.z - second.z));
	}
	if (++probe.samples < 60)
	{
		timer.SetTimeout(this.entity, IID_Player, "LocalCoordinationProbe", 500, "sample");
		return;
	}
	if (probe.landGap < 96 || probe.waterGap < 96 || range.GetPercentMapExplored(1) <= probe.explored ||
		!Object.keys(this.localScoutCoverage || {}).length)
		throw new Error("COORDINATION_PROBE: complementary exploration failed " + JSON.stringify(probe));
	const old = this.localAutoScoutGroups[probe.groups[0]]?.target;
	ProcessCommand(1, { "type": "walk", "entities": probe.squads[0], "x": 40, "z": 40, "queued": false });
	if (probe.squads[0].some(entity => this.localAutoScouts[entity]) ||
		probe.squads[1].some(entity => !this.localAutoScouts[entity]))
		throw new Error("COORDINATION_PROBE: manual cancellation affected another squad");
	const preference = LocalScoutCoordination.preference(this, probe.groups[1], probe.squads[1], timer.GetTime());
	if (old && preference && preference(old.x, old.z) >= 1)
		throw new Error("COORDINATION_PROBE: cancelled squad retained a live claim");
	warn("AUTOEXPLORER_COORDINATION_OK " + JSON.stringify({ "squads": 4, "landGap": probe.landGap,
		"waterGap": probe.waterGap, "before": probe.explored, "explored": range.GetPercentMapExplored(1),
		"coverageCells": Object.keys(this.localScoutCoverage).length, "manualPriority": true }));
};
