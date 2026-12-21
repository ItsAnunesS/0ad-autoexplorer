const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function createWorld()
{
	const components = new Map();
	let now = 0;
	let nextTimer = 0;
	const cancelled = [];
	const movements = [];
	const timerUpdates = [];
	const timer = { GetTime: () => now, SetInterval: () => ++nextTimer,
		CancelTimer: id => cancelled.push(id), GetLatestTurnLength: () => 200,
		UpdateRepeatTime: (id, interval) => timerUpdates.push({ id, interval }) };
	const world = {
		Player: function() {}, GuiInterface: function() {}, SYSTEM_ENTITY: 0,
		g_Commands: { walk: (player, cmd, data) => {
			movements.push({ entities: Array.from(data.entities), x: cmd.x, z: cmd.z, formation: data.formation });
			for (const entity of data.entities)
				components.get(entity).UnitAI.Walk(cmd.x, cmd.z);
		} },
		Engine: {
			QueryInterface: (entity, iid) => components.get(entity)?.[iid],
			RegisterGlobal: () => {}
		},
		QueryPlayerIDInterface: (player, iid) => iid === 'Diplomacy' ?
			{ IsEnemy: owner => owner !== player } : world.player
	};
	for (const name of ['Ownership', 'Identity', 'Position', 'UnitAI', 'Timer', 'RangeManager',
		'Terrain', 'WaterManager', 'TerritoryManager', 'Diplomacy', 'Player', 'UnitMotion', 'Pathfinder', 'Health'])
		world['IID_' + name] = name;
	world.GuiInterface.prototype.exposedFunctions = {};
	world.player = new world.Player();
	Object.assign(world.player, { entity: 100, GetPlayerID: () => 1, GetState: () => 'active' });
	components.set(0, {
		Timer: timer,
		Pathfinder: { GetPassabilityClass: name => name, GetClearance: () => 10 },
		RangeManager: { GetLosCircular: () => false,
			GetLosVisibilityPosition: (x, z) => x < 90 ? 'visible' : 'hidden' },
		Terrain: { GetMapSize: () => 192, GetGroundLevel: () => 10 },
		WaterManager: { GetWaterLevel: () => 0 },
		TerritoryManager: { GetOwner: () => 0 }
	});
	function addUnit(entity, owner = 1, classes = ['Cavalry'])
	{
		const unit = { position: { x: 30, y: 60 }, stance: 'defensive', orders: [], idle: true,
			owner, classes, inWorld: true };
		unit.Ownership = { GetOwner: () => unit.owner };
		unit.Identity = { GetClassesList: () => unit.classes };
		unit.Position = { IsInWorld: () => unit.inWorld, GetPosition2D: () => unit.position };
		unit.walkSpeed = 14;
		unit.UnitMotion = { GetWalkSpeed: () => unit.walkSpeed,
			GetPassabilityClassName: () => unit.classes.includes('Ship') ? 'ship' : 'default' };
		unit.UnitAI = {
			GetStanceName: () => unit.stance, SwitchToStance: value => { unit.stance = value; },
			LeaveFormation: () => {}, Stop: () => { unit.orders = []; unit.idle = true; },
			Walk: (x, z) => { unit.orders = [{ x, z }]; unit.idle = false; },
			GetCurrentState: () => 'INDIVIDUAL.WALKING', IsIdle: () => unit.idle,
			GetFormationController: () => 0
		};
		components.set(entity, unit);
		return unit;
	}
	vm.createContext(world);
	vm.runInContext(fs.readFileSync(path.join(__dirname,
		'../../mod/simulation/components/zz_local_autoscout.js'), 'utf8'), world);
	return { world, components, addUnit, cancelled, movements, timerUpdates, advance: ms => { now += ms; },
		group: entity => world.player.localAutoScoutGroups[world.player.localAutoScouts[entity].groupId],
		toggle: entities => world.g_Commands['local-auto-scout'](1, {},
			{ cmpPlayer: world.player, entities }) };
}

module.exports = { createWorld };
