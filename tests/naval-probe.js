/** Test-only naval integration fixture. Never ship this component. */
var originalNavalProbeInit = Player.prototype.Init;
Player.prototype.Init = function()
{
	originalNavalProbeInit.call(this);
	Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).SetTimeout(this.entity, IID_Player, "LocalNavalProbe", 2000, "spawn");
};

Player.prototype.LocalNavalProbe = function(stage)
{
	if (this.GetPlayerID() !== 1)
		return;
	const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	const terrain = Engine.QueryInterface(SYSTEM_ENTITY, IID_Terrain);
	const water = Engine.QueryInterface(SYSTEM_ENTITY, IID_WaterManager);
	if (stage === "spawn")
	{
		// Fixture setup may inspect the map to place units. Production code must not.
		let origin;
		for (let x = 120; !origin && x < terrain.GetMapSize() - 120; x += 60)
			for (let z = 120; !origin && z < terrain.GetMapSize() - 120; z += 60)
				if ((!range.GetLosCircular() || (x - terrain.GetMapSize() / 2) ** 2 +
					(z - terrain.GetMapSize() / 2) ** 2 < (terrain.GetMapSize() / 2 - 100) ** 2) &&
					[[-40, -40], [60, -40], [-40, 60], [60, 60], [0, 0]].every(([dx, dz]) =>
					water.GetWaterLevel(x + dx, z + dz) - terrain.GetGroundLevel(x + dx, z + dz) > 5))
					origin = { x, z };
		if (!origin)
			throw new Error("NAVAL PROBE: no deep-water fixture position");
		warn("NAVAL PROBE FIXTURE " + JSON.stringify(origin));
		const ships = [];
		for (const [dx, dz] of [[0, 0], [26, 0], [13, 24]])
		{
			const entity = Engine.AddEntity("units/athen/ship_scout");
			Engine.QueryInterface(entity, IID_Ownership).SetOwner(1);
			Engine.QueryInterface(entity, IID_Position).JumpTo(origin.x + dx, origin.z + dz);
			ships.push(entity);
		}
		const fishing = Engine.AddEntity("units/athen/ship_fishing");
		Engine.QueryInterface(fishing, IID_Ownership).SetOwner(1);
		Engine.QueryInterface(fishing, IID_Position).JumpTo(origin.x - 26, origin.z);
		const cavalry = range.GetEntitiesByPlayer(1).find(entity => LocalAutoScout.isCavalry(entity, 1));
		if (!cavalry)
			throw new Error("NAVAL PROBE: no cavalry fixture");
		this.navalProbe = { ships, fishing, cavalry, origin, samples: 0, maximumSpread: 0 };
		timer.SetTimeout(this.entity, IID_Player, "LocalNavalProbe", 1000, "activate");
		return;
	}
	const probe = this.navalProbe;
	if (stage === "activate")
	{
		probe.explored = range.GetPercentMapExplored(1);
		probe.fishingOrders = JSON.stringify(Engine.QueryInterface(probe.fishing, IID_UnitAI).GetOrders());
		ProcessCommand(1, { "type": "local-auto-scout", "entities": [probe.cavalry, ...probe.ships, probe.fishing] });
		if (this.localAutoScouts[probe.cavalry].groupId === this.localAutoScouts[probe.ships[0]].groupId ||
			this.localAutoScouts[probe.fishing])
			throw new Error("NAVAL PROBE: domains or eligibility incorrect");
		warn("NAVAL PROBE SEPARATION PASS");
	}
	const positions = probe.ships.map(entity => Engine.QueryInterface(entity, IID_Position).GetPosition2D());
	const navalGroup = this.localAutoScoutGroups[this.localAutoScouts[probe.ships[0]]?.groupId];
	if (!navalGroup)
		throw new Error("NAVAL PROBE: ships lost exploration state");
	if (navalGroup.target && water.GetWaterLevel(navalGroup.target.x, navalGroup.target.z) -
		terrain.GetGroundLevel(navalGroup.target.x, navalGroup.target.z) < 1)
		throw new Error("NAVAL PROBE: target is not water");
	for (const point of positions)
		probe.maximumSpread = Math.max(probe.maximumSpread, Math.hypot(point.x - positions[0].x, point.y - positions[0].y));
	if (++probe.samples < 60)
	{
		timer.SetTimeout(this.entity, IID_Player, "LocalNavalProbe", 1000, "sample");
		return;
	}
	const moved = Math.min(...positions.map(point => Math.hypot(point.x - probe.origin.x, point.y - probe.origin.z)));
	const explored = range.GetPercentMapExplored(1);
	if (moved < 60 || explored <= probe.explored || probe.maximumSpread > 100 ||
		JSON.stringify(Engine.QueryInterface(probe.fishing, IID_UnitAI).GetOrders()) !== probe.fishingOrders)
		throw new Error("NAVAL PROBE: movement or filtering failed " + JSON.stringify({ moved, explored, probe }));
	ProcessCommand(1, { "type": "walk", "entities": [probe.ships[0]], "x": positions[0].x + 8, "z": positions[0].y, "queued": false });
	if (this.localAutoScouts[probe.ships[0]] || probe.ships.slice(1).some(entity => !this.localAutoScouts[entity]))
		throw new Error("NAVAL PROBE: partial cancellation failed");
	warn("AUTOEXPLORER_NAVAL_OK " + JSON.stringify({ moved, explored, before: probe.explored, maximumSpread: probe.maximumSpread }));
};
