const { test } = require('node:test');
const assert = require('node:assert/strict');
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
		'Terrain', 'WaterManager', 'TerritoryManager', 'Diplomacy', 'Player', 'UnitMotion'])
		world['IID_' + name] = name;
	world.GuiInterface.prototype.exposedFunctions = {};
	world.player = new world.Player();
	Object.assign(world.player, { entity: 100, GetPlayerID: () => 1, GetState: () => 'active' });
	components.set(0, {
		Timer: timer,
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
		unit.UnitMotion = { GetWalkSpeed: () => unit.walkSpeed };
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
		'../mod/simulation/components/zz_local_autoscout.js'), 'utf8'), world);
	return { world, components, addUnit, cancelled, movements, timerUpdates, advance: ms => { now += ms; },
		group: entity => world.player.localAutoScoutGroups[world.player.localAutoScouts[entity].groupId],
		toggle: entities => world.g_Commands['local-auto-scout'](1, {},
			{ cmpPlayer: world.player, entities }) };
}

test('only owned cavalry can activate; infantry, traders and enemy cavalry are rejected', () => {
	const w = createWorld();
	w.addUnit(1); w.addUnit(2, 2); w.addUnit(3, 1, ['Infantry']);
	w.addUnit(4, 1, ['Cavalry', 'Trader']);
	w.toggle([1, 2, 3, 4]);
	assert.deepEqual(Object.keys(w.world.player.localAutoScouts), ['1']);
});

test('cavalry moves to an explored frontier, including neutral territory', () => {
	const w = createWorld(); const unit = w.addUnit(1); w.toggle([1]);
	w.world.player.LocalAutoScoutTick();
	assert.equal(unit.orders.length, 1);
	assert.ok(unit.orders[0].x < 90);
	assert.equal(unit.stance, 'passive');
});

test('planner never inspects terrain or ownership of unexplored cells', () => {
	const w = createWorld();
	const visibility = x => x < 90 ? 'fogged' : 'hidden';
	const target = w.world.LocalAutoScout.chooseTarget({ x: 30, y: 60 }, 192, false,
		visibility, (x, z) => { assert.notEqual(visibility(x, z), 'hidden'); return true; }, {}, {});
	assert.ok(target);
	assert.ok(target.x < 90);
});

test('manual movement cancels automation and restores the previous stance', () => {
	const w = createWorld(); const unit = w.addUnit(1); w.toggle([1]);
	w.world.player.LocalAutoScoutTick();
	w.world.g_Commands.walk(1, { x: 15, z: 25 }, { cmpPlayer: w.world.player, entities: [1] });
	assert.equal(w.world.player.localAutoScouts[1], undefined);
	assert.equal(unit.stance, 'defensive');
	assert.deepEqual(unit.orders, [{ x: 15, z: 25 }]);
	assert.equal(w.cancelled.length, 1);
});

test('toggle off stops movement and releases the timer', () => {
	const w = createWorld(); const unit = w.addUnit(1); w.toggle([1]);
	w.world.player.LocalAutoScoutTick(); w.toggle([1]);
	assert.equal(unit.orders.length, 0);
	assert.equal(w.world.player.localAutoScoutTimer, undefined);
});

test('ownership changes remove automation without commanding the new owner', () => {
	const w = createWorld(); const unit = w.addUnit(1); w.toggle([1]);
	unit.owner = 2; unit.stance = 'aggressive';
	w.world.player.LocalAutoScoutTick();
	assert.equal(w.world.player.localAutoScouts[1], undefined);
	assert.equal(unit.stance, 'aggressive');
});

test('blocked paths are abandoned and another destination is selected', () => {
	const w = createWorld(); w.addUnit(1); w.toggle([1]); w.world.player.LocalAutoScoutTick();
	const first = w.group(1).target.key;
	w.advance(11000); w.world.player.LocalAutoScoutTick();
	assert.ok(w.group(1).blocked[first]);
	assert.notEqual(w.group(1).target.key, first);
});

test('fully explored map stops automation without revealing anything', () => {
	const w = createWorld(); w.addUnit(1); w.toggle([1]);
	w.components.get(0).RangeManager.GetLosVisibilityPosition = () => 'fogged';
	w.world.player.LocalAutoScoutTick();
	assert.equal(w.world.player.localAutoScouts[1], undefined);
});

test('GUI state query cannot expose enemy automation', () => {
	const w = createWorld(); w.addUnit(1); w.addUnit(2, 2); w.toggle([1]);
	w.world.player.localAutoScouts[2] = {};
	const gui = new w.world.GuiInterface();
	assert.deepEqual(Array.from(gui.GetLocalAutoScoutState(1, [1, 2])), [1]);
});

test('planner respects circular boundaries and avoids water or enemy territory', () => {
	const w = createWorld();
	const result = w.world.LocalAutoScout.chooseTarget({ x: 60, y: 60 }, 192, true,
		x => x < 90 ? 'fogged' : 'hidden', (x, z) => z > 80, {}, {});
	assert.ok(result.z > 80);
	assert.ok((result.x - 96) ** 2 + (result.z - 96) ** 2 < 84 ** 2);
});

test('GUI button appears only for owned cavalry and sends the standard simulation command', () => {
	const w = createWorld();
	w.addUnit(1);
	const posted = [];
	w.world.g_EntityCommands = { stop: {} };
	w.world.Engine.GetPlayerID = () => 1;
	w.world.Engine.PostNetworkCommand = command => posted.push(command);
	w.world.Engine.GuiInterfaceCall = () => [];
	w.world.translateWithContext = (context, message) => {
		assert.equal(context, 'Auto Explorer');
		return message;
	};
	vm.runInContext(fs.readFileSync(path.join(__dirname,
		'../mod/gui/session/zz_local_autoscout.js'), 'utf8'), w.world);
	const states = [
		{ id: 1, player: 1, identity: { classes: ['Cavalry'] }, unitAI: {} },
		{ id: 2, player: 2, identity: { classes: ['Cavalry'] }, unitAI: {} },
		{ id: 3, player: 1, identity: { classes: ['Infantry'] }, unitAI: {} }
	];
	const button = w.world.g_EntityCommands['local-auto-scout'];
	assert.match(button.getInfo(states).tooltip, /Explore automatically/);
	assert.equal(button.getInfo(states.slice(1)), false);
	button.execute(states);
	assert.equal(posted[0].type, 'local-auto-scout');
	assert.deepEqual(Array.from(posted[0].entities), [1]);
	w.world.Engine.GuiInterfaceCall = () => [1];
	assert.match(button.getInfo(states).tooltip, /Stop automatic exploration/);
});

test('active scouting state contains serializable data and survives a state round trip', () => {
	const w = createWorld(); const unit = w.addUnit(1); w.toggle([1]);
	w.world.player.LocalAutoScoutTick();
	const saved = JSON.stringify(w.world.player.localAutoScouts);
	const savedGroups = JSON.stringify(w.world.player.localAutoScoutGroups);
	w.world.player.localAutoScouts = JSON.parse(saved);
	w.world.player.localAutoScoutGroups = JSON.parse(savedGroups);
	w.advance(11000); w.world.player.LocalAutoScoutTick();
	assert.equal(unit.orders.length, 1);
	assert.ok(w.group(1).target);
});

test('multiple selected cavalry share one destination and one native formation command', () => {
	const w = createWorld(); const first = w.addUnit(1); const second = w.addUnit(2);
	w.toggle([1, 2]); w.world.player.LocalAutoScoutTick();
	assert.equal(w.group(1), w.group(2));
	assert.deepEqual(first.orders, second.orders);
	assert.equal(w.movements.length, 1);
	assert.deepEqual(w.movements[0].entities, [1, 2]);
	assert.equal(w.movements[0].formation, 'special/formations/column_closed');
});

test('a mixed selection groups cavalry and leaves all other units and their orders untouched', () => {
	const w = createWorld(); w.addUnit(1); w.addUnit(2);
	const infantry = w.addUnit(3, 1, ['Infantry']);
	const civilian = w.addUnit(4, 1, ['Civilian']);
	const trader = w.addUnit(5, 1, ['Cavalry', 'Trader']);
	for (const unit of [infantry, civilian, trader]) unit.orders = [{ action: 'gather' }];
	w.toggle([1, 2, 3, 4, 5]); w.world.player.LocalAutoScoutTick();
	assert.deepEqual(Object.keys(w.world.player.localAutoScouts), ['1', '2']);
	for (const unit of [infantry, civilian, trader])
	{
		assert.deepEqual(unit.orders, [{ action: 'gather' }]);
		assert.equal(unit.stance, 'defensive');
	}
});

test('two separately activated squads keep independent destinations', () => {
	const w = createWorld(); for (const entity of [1, 2, 3, 4]) w.addUnit(entity);
	w.toggle([1, 2]); w.toggle([3, 4]); w.world.player.LocalAutoScoutTick();
	assert.notEqual(w.group(1), w.group(3));
	assert.notEqual(w.group(1).target.key, w.group(3).target.key);
});

test('a manual order removes only commanded cavalry while the remaining squad continues', () => {
	const w = createWorld(); w.addUnit(1); w.addUnit(2); w.addUnit(3);
	w.toggle([1, 2, 3]); w.world.player.LocalAutoScoutTick();
	w.world.g_Commands.walk(1, { x: 15, z: 25 }, { cmpPlayer: w.world.player, entities: [1] });
	w.world.player.LocalAutoScoutTick();
	assert.equal(w.world.player.localAutoScouts[1], undefined);
	assert.equal(w.group(2), w.group(3));
	assert.deepEqual(w.components.get(1).orders, [{ x: 15, z: 25 }]);
	assert.deepEqual(w.movements.at(-1).entities, [2, 3]);
});

test('widely separated cavalry gather before starting exploration', () => {
	const w = createWorld(); const first = w.addUnit(1); const second = w.addUnit(2);
	second.position = { x: 130, y: 60 };
	w.toggle([1, 2]); w.world.player.LocalAutoScoutTick();
	assert.match(w.group(1).target.key, /^rally:/);
	assert.deepEqual(first.orders, second.orders);
	assert.equal(first.orders[0].x, 30);
});

test('a squad waits for all members to reach a destination before choosing another', () => {
	const w = createWorld(); const first = w.addUnit(1); const second = w.addUnit(2);
	w.toggle([1, 2]); w.world.player.LocalAutoScoutTick();
	const target = w.group(1).target;
	first.position = { x: target.x, y: target.z }; first.idle = true;
	w.advance(1000); w.world.player.LocalAutoScoutTick();
	assert.equal(w.group(1).target.key, target.key);
	second.position = { x: target.x, y: target.z }; second.idle = true;
	w.advance(1000); w.world.player.LocalAutoScoutTick();
	assert.notEqual(w.group(1).target.key, target.key);
});

test('older individual scouting state migrates into a squad without losing its original stance', () => {
	const w = createWorld(); const unit = w.addUnit(1); unit.stance = 'passive';
	w.world.player.localAutoScouts = { 1: { previousStance: 'standground', blocked: {}, lastProgress: 0 } };
	w.world.player.LocalAutoScoutTick();
	assert.ok(w.group(1).target);
	w.toggle([1]);
	assert.equal(unit.stance, 'standground');
});

test('a moving scout receives the next destination before reaching the current waypoint', () => {
	const w = createWorld(); const unit = w.addUnit(1);
	w.toggle([1]); w.world.player.LocalAutoScoutTick();
	const previous = w.group(1).target;
	unit.position = { x: previous.x - 9, y: previous.z };
	assert.equal(unit.idle, false);
	w.advance(250); w.world.player.LocalAutoScoutTick();
	assert.notEqual(w.group(1).target.key, previous.key);
	assert.equal(unit.idle, false);
});

test('lookahead accounts for fast cavalry and simulation-turn rounding', () => {
	const w = createWorld(); const unit = w.addUnit(1); unit.walkSpeed = 28;
	w.toggle([1]); w.world.player.LocalAutoScoutTick();
	const previous = w.group(1).target;
	unit.position = { x: previous.x - 12, y: previous.z };
	w.advance(250); w.world.player.LocalAutoScoutTick();
	assert.notEqual(w.group(1).target.key, previous.key);
});

test('saved scouting timers adopt the new interval only once', () => {
	const w = createWorld(); w.addUnit(1); w.toggle([1]);
	w.world.player.localAutoScoutInterval = 1000;
	w.world.player.LocalAutoScoutTick();
	w.advance(250); w.world.player.LocalAutoScoutTick();
	assert.deepEqual(w.timerUpdates, [{ id: 1, interval: 250 }]);
});


test('GUI delegates complete action labels and help to native contextual localization', () => {
	const requests = [];
	const context = vm.createContext({
		g_EntityCommands: {},
		Engine: { GetPlayerID: () => 1, GuiInterfaceCall: () => [] },
		translateWithContext: (domain, message) => {
			assert.equal(domain, 'Auto Explorer');
			requests.push(message);
			return `localized:${message}`;
		}
	});
	vm.runInContext(fs.readFileSync(path.join(__dirname,
		'../mod/gui/session/zz_local_autoscout.js'), 'utf8'), context);
	const cavalry = id => ({ id, player: 1, identity: { classes: ['Cavalry'] }, unitAI: {} });
	const button = context.g_EntityCommands['local-auto-scout'];
	assert.equal(button.getInfo([cavalry(1)]).tooltip.split('\n')[0], 'localized:Explore automatically');
	assert.equal(button.getInfo([cavalry(1), cavalry(2)]).tooltip.split('\n')[0],
		'localized:Explore automatically as a squad');
	context.Engine.GuiInterfaceCall = () => [1, 2];
	const active = button.getInfo([cavalry(1), cavalry(2)]);
	assert.equal(active.tooltip.split('\n')[0], 'localized:Stop automatic exploration');
	assert.equal(active.count, 'localized:AUTO');
	assert.equal(new Set(requests).size, 6);
	assert.ok(active.tooltip.split('\n').every(line => line.startsWith('localized:')));
});
