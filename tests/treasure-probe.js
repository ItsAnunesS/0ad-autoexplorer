/** Native land and naval treasure collection fixture. Never ship this probe. */
const originalTreasureProbeInit = Player.prototype.Init;
Player.prototype.Init = function()
{
	originalTreasureProbeInit.call(this);
	Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).SetTimeout(this.entity, IID_Player,
		"LocalTreasureProbe", 2000, "spawn");
};
Player.prototype.LocalTreasureProbe = function(stage)
{
	if (this.GetPlayerID() !== 1)
		return;
	const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	const terrain = Engine.QueryInterface(SYSTEM_ENTITY, IID_Terrain);
	const water = Engine.QueryInterface(SYSTEM_ENTITY, IID_WaterManager);
	if (stage === "spawn")
	{
		// Test placement may inspect terrain; runtime target selection never inspects hidden terrain.
		let origin;
		for (let x = 120; !origin && x < terrain.GetMapSize() - 120; x += 60)
			for (let z = 120; !origin && z < terrain.GetMapSize() - 120; z += 60)
				if ((!range.GetLosCircular() || Math.hypot(x - terrain.GetMapSize() / 2,
					z - terrain.GetMapSize() / 2) < terrain.GetMapSize() / 2 - 100) &&
					[[-40, -40], [60, -40], [-40, 60], [60, 60], [0, 0]].every(([dx, dz]) =>
					water.GetWaterLevel(x + dx, z + dz) - terrain.GetGroundLevel(x + dx, z + dz) > 5))
					origin = { x, z };
		if (!origin)
			throw new Error("TREASURE_PROBE: no water fixture");
		const spawn = (template, owner, x, z) => {
			const entity = Engine.AddEntity(template);
			Engine.QueryInterface(entity, IID_Ownership).SetOwner(owner);
			Engine.QueryInterface(entity, IID_Position).JumpTo(x, z);
			return entity;
		};
		const ships = [spawn("units/athen/ship_scout", 1, origin.x, origin.z),
			spawn("units/athen/ship_scout", 1, origin.x + 26, origin.z)];
		const cavalry = range.GetEntitiesByPlayer(1).filter(entity => LocalAutoScout.isCavalry(entity, 1));
		if (!cavalry.length)
			throw new Error("TREASURE_PROBE: no cavalry fixture");
		const point = Engine.QueryInterface(cavalry[0], IID_Position).GetPosition2D();
		const template = Engine.QueryInterface(SYSTEM_ENTITY, IID_TemplateManager).GetCurrentTemplateName(cavalry[0]);
		cavalry.push(spawn(template, 1, point.x + 3, point.y + 3));
		const treasures = [spawn("gaia/treasure/metal", 0, point.x + 8, point.y + 8),
			spawn("gaia/treasure/shipwreck_debris", 0, origin.x + 15, origin.z + 15),
			spawn("gaia/treasure/shipwreck", 0, origin.x + 15, origin.z - 20)];
		this.treasureProbe = { ships, cavalry, treasures, "checks": 0,
			"resources": JSON.parse(JSON.stringify(this.GetResourceCounts())), "land": false, "water": false, "resumed": false };
		timer.SetTimeout(this.entity, IID_Player, "LocalTreasureProbe", 1000, "activate");
		return;
	}
	const probe = this.treasureProbe;
	if (stage === "activate")
		ProcessCommand(1, { "type": "local-auto-scout", "entities": [...probe.cavalry, ...probe.ships] });
	for (const group of Object.values(this.localAutoScoutGroups || {}))
	{
		if (group.treasure)
			probe[LocalAutoScout.domain(group.treasure.collector, 1) === "water" ? "water" : "land"] = true;
		if (group.target && !group.treasure && (probe.land || probe.water))
			probe.resumed = true;
	}
	if (probe.treasures.every(entity => !Engine.QueryInterface(entity, IID_Treasure)?.IsAvailable()))
	{
		const current = this.GetResourceCounts();
		if (!probe.land || !probe.water || !probe.resumed || current.food < probe.resources.food + 200 ||
			current.wood < probe.resources.wood + 500 || current.metal <= probe.resources.metal)
			throw new Error("TREASURE_PROBE: missing native reward or exploration resumption " + JSON.stringify(probe));
		warn("AUTOEXPLORER_TREASURE_OK " + JSON.stringify({ "land": probe.land, "water": probe.water,
			"resumed": probe.resumed, "food": current.food - probe.resources.food,
			"wood": current.wood - probe.resources.wood, "metal": current.metal - probe.resources.metal }));
		return;
	}
	if (++probe.checks >= 180)
		throw new Error("TREASURE_PROBE: timed out " + JSON.stringify({ probe, "groups": this.localAutoScoutGroups }));
	timer.SetTimeout(this.entity, IID_Player, "LocalTreasureProbe", 500, "sample");
};
