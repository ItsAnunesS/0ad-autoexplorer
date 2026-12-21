const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createWorld } = require('./helpers/world.cjs');
function riskWorld()
{
	const w = createWorld();
	for (const name of ['Attack', 'Health', 'PlayerManager', 'Footprint']) w.world['IID_' + name] = name;
	w.world.Health = function() {};
	w.world.Health.prototype.RegisterHealthChanged = function() { ++this.events; };
	const system = w.components.get(0);
	w.visibility = new Map();
	system.PlayerManager = { GetAllPlayers: () => [0, 1, 2] };
	system.RangeManager.GetLosVisibility = entity => w.visibility.get(entity) || 'visible';
	system.RangeManager.ExecuteQueryAroundPos = (point, min, max, players) => [...w.components].filter(([id, unit]) =>
		unit.Attack && players.includes(unit.owner) && Math.hypot(unit.position.x - point.x, unit.position.y - point.y) <= max)
		.map(([id]) => id);
	const add = w.addUnit;
	w.addUnit = (...args) => {
		const unit = add(...args); unit.hp = 100;
		unit.Health = Object.assign(new w.world.Health(), { entity: args[0], events: 0, GetHitpoints: () => unit.hp });
		return unit;
	};
	w.enemy = (id, x, y = 60, options = {}) => {
		const unit = w.addUnit(id, options.owner ?? 2, ['Infantry']); unit.position = { x, y };
		unit.Attack = { GetAttackTypes: () => options.types || ['Ranged'],
			CanAttack: entity => !options.onlyShips || w.components.get(entity).classes.includes('Ship'),
			GetRange: () => ({ max: options.range ?? 20 }) };
		return unit;
	};
	vm.runInContext(fs.readFileSync(path.join(__dirname, '../mod/simulation/components/zz_local_scout_risk.js'), 'utf8'), w.world);
	w.damage = unit => { const from = unit.hp; --unit.hp; unit.Health.RegisterHealthChanged(from); };
	w.context = entities => w.world.LocalScoutRisk.context(w.world.player, entities, 0);
	return w;
}

test('damage records only an active owned explorers position, without inspecting its attacker', () => {
	const w = riskWorld(); const scout = w.addUnit(1); const idle = w.addUnit(2); w.toggle([1]);
	w.damage(idle); assert.equal(w.world.player.localScoutDangerMemory, undefined);
	w.damage(scout); const zones = Object.values(w.world.player.localScoutDangerMemory);
	assert.equal(zones.length, 1); assert.equal(zones[0].x, scout.position.x);
	assert.equal(zones[0].expires, 120000); assert.equal(scout.Health.events, 1);
	assert.equal(w.world.LocalScoutRisk.routeSafe(w.context([1]), 35, 60), false);
});

test('damage memory expires, refreshes and remains bounded across a save round trip', () => {
	const w = riskWorld(); const scout = w.addUnit(1); w.toggle([1]);
	w.world.player.localExplorerSettings = { dangerSeconds: 15 };
	w.damage(scout); w.advance(10000); w.damage(scout);
	w.world.player.localScoutDangerMemory = JSON.parse(JSON.stringify(w.world.player.localScoutDangerMemory));
	w.advance(6000); w.world.LocalScoutRisk.scan(w.world.player, 16000);
	assert.equal(Object.keys(w.world.player.localScoutDangerMemory).length, 1);
	w.advance(10000); w.world.LocalScoutRisk.scan(w.world.player, 26000);
	assert.equal(Object.keys(w.world.player.localScoutDangerMemory).length, 0);
	for (let i = 0; i < 80; ++i) { scout.position.x = i * 40; w.damage(scout); }
	assert.equal(Object.keys(w.world.player.localScoutDangerMemory).length, 64);
});

test('hidden and fogged attackers are excluded before all target metadata reads', () => {
	for (const visibility of ['hidden', 'fogged'])
	{
		const w = riskWorld(); w.addUnit(1); w.enemy(9, 60); w.toggle([1]); w.visibility.set(9, visibility);
		const original = w.world.Engine.QueryInterface;
		w.world.Engine.QueryInterface = (entity, iid) => { assert.notEqual(entity, 9); return original(entity, iid); };
		w.world.LocalScoutRisk.scan(w.world.player, 0);
		assert.equal(w.context([1]).zones.length, 0);
	}
});

test('risk excludes allies, dead units, capture-only attacks and weapons unable to hit that domain', () => {
	const w = riskWorld(); w.addUnit(1); w.enemy(9, 60, 60, { owner: 1 });
	w.enemy(10, 60).hp = 0; w.enemy(11, 60, 60, { types: ['Capture', 'Slaughter'] });
	w.enemy(12, 60, 60, { onlyShips: true }); w.toggle([1]); w.world.LocalScoutRisk.scan(w.world.player, 0);
	assert.equal(w.context([1]).zones.length, 0);
	w.addUnit(2, 1, ['Ship', 'ScoutShip']); w.toggle([2]); w.world.LocalScoutRisk.scan(w.world.player, 1000);
	assert.equal(w.context([2]).zones.length, 1); assert.equal(w.context([1]).zones.length, 0);
});

test('safe endpoints cannot route through a known danger circle, while outward escape is possible', () => {
	const w = riskWorld(); const risk = w.world.LocalScoutRisk;
	const context = { origins: [{ x: 0, y: 0 }], zones: [{ x: 50, z: 0, radius: 15 }] };
	assert.equal(risk.routeSafe(context, 100, 0), false); assert.equal(risk.routeSafe(context, 0, 50), true);
	context.origins = [{ x: 55, y: 0 }];
	assert.equal(risk.routeSafe(context, 80, 0), true); assert.equal(risk.routeSafe(context, 20, 0), false);
});

test('exposed scouts choose an explored escape point and keep automation instead of completing', () => {
	const w = riskWorld(); w.addUnit(1); w.toggle([1]); w.enemy(9, 60, 60, { range: 10 });
	w.world.player.LocalAutoScoutTick(); const group = w.group(1);
	assert.equal(group.status, 'evading'); assert.ok(group.target);
	assert.equal(w.world.LocalScoutRisk.routeSafe(w.context([1]), group.target.x, group.target.z), true);
});

test('no safe known destination waits, then resumes when the visible threat disappears', () => {
	const w = riskWorld(); w.addUnit(1); w.enemy(9, 30, 60, { range: 300 }); w.toggle([1]);
	w.world.player.LocalAutoScoutTick(); assert.equal(w.group(1).status, 'risk-blocked');
	assert.equal(w.movements.length, 0); w.visibility.set(9, 'hidden'); w.advance(1100);
	w.world.player.LocalAutoScoutTick(); assert.ok(w.movements.length > 0);
	assert.equal(w.context([1]).zones.length, 0);
});

test('manual control and disabled safeguards preserve player orders and stop recording damage', () => {
	const w = riskWorld(); const scout = w.addUnit(1); w.toggle([1]); w.damage(scout);
	w.world.g_Commands.walk(1, { x: 9, z: 11 }, { cmpPlayer: w.world.player, entities: [1] });
	w.world.player.LocalAutoScoutTick(); assert.deepEqual(scout.orders, [{ x: 9, z: 11 }]);
	w.toggle([1]); w.world.player.localExplorerSettings = { dangerMemory: false, riskAvoidance: false };
	w.world.player.localScoutDangerMemory = {}; w.damage(scout); w.enemy(9, 40);
	w.world.player.LocalAutoScoutTick(); assert.equal(w.context([1]).zones.length, 0);
	assert.equal(Object.keys(w.world.player.localScoutDangerMemory).length, 0);
});

test('damage by land squads does not block unrelated naval routes and foreign scouts cannot add memory', () => {
	const w = riskWorld(); const land = w.addUnit(1); w.addUnit(2, 1, ['Ship', 'ScoutShip']);
	w.toggle([1, 2]); w.damage(land); assert.equal(w.context([2]).zones.length, 0);
	land.owner = 2; const before = JSON.stringify(w.world.player.localScoutDangerMemory); w.damage(land);
	assert.equal(JSON.stringify(w.world.player.localScoutDangerMemory), before);
});

test('safe destination checks include every member of a squad', () => {
	const w = riskWorld(); const context = { origins: [{ x: 0, y: 30 }, { x: 0, y: 0 }],
		zones: [{ x: 50, z: 0, radius: 15 }] };
	assert.equal(w.world.LocalScoutRisk.routeSafe(context, 100, 0), false);
});

test('visible threat storage is bounded independently for land and water squads', () => {
	const w = riskWorld(); w.addUnit(1); w.addUnit(2, 1, ['Ship', 'ScoutShip']); w.toggle([1, 2]);
	for (let i = 0; i < 80; ++i) w.enemy(100 + i, 60);
	w.world.LocalScoutRisk.scan(w.world.player, 0);
	assert.equal(w.world.player.localScoutVisibleRisk.land.length, 64);
	assert.equal(w.world.player.localScoutVisibleRisk.water.length, 64);
});

test('treasure detours reject dangerous routes and abandon active collection when threats arrive', () => {
	const w = riskWorld(); const scout = w.addUnit(1); w.toggle([1]);
	for (const name of ['Treasure', 'TreasureCollector', 'Vision']) w.world['IID_' + name] = name;
	const target = w.addUnit(99, 0, []); target.position = { x: 65, y: 60 };
	target.Treasure = { IsAvailable: () => true };
	scout.Vision = { GetRange: () => 60 };
	scout.TreasureCollector = { CanCollect: () => true, GetRange: () => ({ min: 0, max: 2 }) };
	scout.UnitMotion.IsTargetRangeReachable = () => true;
	const range = w.components.get(0).RangeManager;
	const original = range.ExecuteQueryAroundPos;
	range.ExecuteQueryAroundPos = (...args) => args[4] === 'Treasure' ? [99] : original(...args);
	vm.runInContext(fs.readFileSync(path.join(__dirname, '../mod/simulation/components/zz_local_treasures.js'), 'utf8'), w.world);
	w.enemy(9, 80); w.world.LocalScoutRisk.scan(w.world.player, 0);
	const group = w.group(1);
	assert.equal(w.world.LocalTreasures.choose(w.world.player, group, [1], 0), undefined);
	group.treasure = { target: 99, collector: 1, started: 0, lastProgress: 0, position: scout.position };
	assert.equal(w.world.LocalTreasures.update(w.world.player, group, [1], 0), false);
	assert.equal(group.treasure, undefined);
});

test('native attacker and squad footprints extend weapon-range clearance', () => {
	const w = riskWorld(); const scout = w.addUnit(1); scout.Footprint = { GetShape: () => ({ type: 'circle', radius: 3 }) };
	const tower = w.enemy(9, 60); tower.Footprint = { GetShape: () => ({ type: 'square', width: 6, depth: 8 }) };
	w.toggle([1]); w.world.LocalScoutRisk.scan(w.world.player, 0);
	assert.equal(w.context([1]).zones[0].radius, 20 + 24 + 5 + 3);
});

test('mixed squads retain the greatest compatible attack range across all members', () => {
	const w = riskWorld(); w.addUnit(1); w.addUnit(2); const enemy = w.enemy(9, 60);
	enemy.Attack.GetAttackTypes = () => ['Melee', 'Ranged'];
	enemy.Attack.CanAttack = (entity, types) => entity === 1 ? types[0] === 'Melee' : true;
	enemy.Attack.GetRange = type => ({ max: type === 'Melee' ? 2 : 60 });
	w.toggle([1, 2]); w.world.LocalScoutRisk.scan(w.world.player, 0);
	assert.equal(w.context([1, 2]).zones[0].radius, 84);
});

test('previously visible threats are dropped without following their new hidden positions', () => {
	const w = riskWorld(); w.addUnit(1); w.enemy(9, 60); w.toggle([1]);
	w.world.LocalScoutRisk.scan(w.world.player, 0);
	w.world.player.localScoutVisibleRisk = JSON.parse(JSON.stringify(w.world.player.localScoutVisibleRisk));
	w.visibility.set(9, 'fogged'); w.components.get(9).position.x = 100;
	const original = w.world.Engine.QueryInterface;
	w.world.Engine.QueryInterface = (entity, iid) => { assert.notEqual(entity, 9); return original(entity, iid); };
	w.world.LocalScoutRisk.scan(w.world.player, 1000);
	assert.equal(w.context([1]).zones.length, 0);
});

test('safety escape bypasses another squads complementary route preference', () => {
	const w = riskWorld(); w.addUnit(1); const other = w.addUnit(2); other.position = { x: 12, y: 120 };
	w.toggle([1]); w.toggle([2]); w.enemy(9, 60, 60, { range: 10 });
	const group = w.group(2); group.target = { x: 12, z: 60, key: '12:60' };
	vm.runInContext(fs.readFileSync(path.join(__dirname, '../mod/simulation/components/zz_local_scout_coordination.js'), 'utf8'), w.world);
	w.world.player.LocalAutoScoutTick();
	assert.equal(w.group(1).status, 'evading');
	assert.ok(w.world.LocalScoutRisk.routeSafe(w.context([1]), w.group(1).target.x, w.group(1).target.z));
	assert.equal(w.group(1).target.key, '12:60');
});
