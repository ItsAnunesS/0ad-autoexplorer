const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createWorld } = require('./helpers/world.cjs');

function treasureWorld()
{
	const w = createWorld();
	for (const name of ['Treasure', 'TreasureCollector', 'Vision']) w.world['IID_' + name] = name;
	const system = w.components.get(0);
	w.visible = new Set();
	system.RangeManager.GetLosVisibility = target => w.visible.has(target) ? 'visible' : 'hidden';
	system.RangeManager.ExecuteQueryAroundPos = (position, min, max) => [...w.components].filter(([id, unit]) =>
		unit.Treasure && (unit.position.x - position.x) ** 2 + (unit.position.y - position.y) ** 2 <= max ** 2).map(([id]) => id);
	const add = w.addUnit;
	w.addUnit = (...args) => {
		const unit = add(...args);
		unit.UnitMotion.IsTargetRangeReachable = target => !unit.unreachable?.includes(target);
		unit.Vision = { GetRange: () => 60 };
		unit.TreasureCollector = { CanCollect: target => w.components.get(target)?.available === true,
			GetRange: () => ({ min: 0, max: unit.classes.includes('Ship') ? 12 : 2 }) };
		unit.UnitAI.CollectTreasure = target => { unit.orders = [{ type: 'CollectTreasure', target }]; unit.idle = false; };
		unit.UnitAI.Stop = queued => { if (queued) unit.orders.push({ type: 'Stop' }); else { unit.orders = []; unit.idle = true; } };
		return unit;
	};
	w.treasure = (id, x = 45, y = 60) => {
		const unit = { position: { x, y }, available: true, owner: 0 };
		unit.Position = { IsInWorld: () => true, GetPosition2D: () => unit.position };
		unit.Ownership = { GetOwner: () => unit.owner };
		unit.Treasure = { IsAvailable: () => unit.available };
		w.components.set(id, unit); w.visible.add(id); return unit;
	};
	vm.runInContext(fs.readFileSync(path.join(__dirname, '../mod/simulation/components/zz_local_treasures.js'), 'utf8'), w.world);
	return w;
}

test('nearest eligible cavalry collects once, the squad waits, and exploration resumes', () => {
	const w = treasureWorld(); const first = w.addUnit(1); const second = w.addUnit(2); second.position.x = 40;
	const treasure = w.treasure(9); w.toggle([1, 2]); w.world.player.LocalAutoScoutTick();
	assert.equal(w.group(1).treasure.collector, 2); assert.equal(w.group(1).status, 'collecting');
	assert.deepEqual(second.orders, [{ type: 'CollectTreasure', target: 9 }, { type: 'Stop' }]);
	assert.equal(first.orders.length, 0); assert.equal(w.movements.length, 0);
	w.advance(500); w.world.player.LocalAutoScoutTick(); assert.equal(w.movements.length, 0);
	treasure.available = false; second.idle = true; w.advance(500); w.world.player.LocalAutoScoutTick();
	assert.equal(w.group(1).treasure, undefined); assert.equal(w.movements.at(-1).entities.length, 2);
});

test('treasure metadata is never read for hidden or fogged entities', () => {
	for (const visibility of ['hidden', 'fogged'])
	{
		const w = treasureWorld(); w.addUnit(1); w.treasure(9); w.toggle([1]);
		w.components.get(0).RangeManager.GetLosVisibility = () => visibility;
		const original = w.world.Engine.QueryInterface;
		w.world.Engine.QueryInterface = (entity, iid) => {
			assert.notEqual(entity, 9); return original(entity, iid);
		};
		w.world.player.LocalAutoScoutTick(); assert.equal(w.group(1).treasure, undefined);
	}
});

test('foreign-owned treasure, enemy territory, unreachable targets and missing collectors are excluded', () => {
	for (const reason of ['owner', 'territory', 'unreachable', 'collector'])
	{
		const w = treasureWorld(); const unit = w.addUnit(1); const treasure = w.treasure(9); w.toggle([1]);
		if (reason === 'owner') treasure.owner = 2;
		if (reason === 'territory') w.components.get(0).TerritoryManager.GetOwner = () => 2;
		if (reason === 'unreachable') unit.unreachable = [9];
		if (reason === 'collector') delete unit.TreasureCollector;
		const group = w.group(1); w.world.player.LocalAutoScoutTick(); assert.equal(group.treasure, undefined, reason);
	}
});

test('inaccessible treasure never sends a naval explorer onto land or cavalry across water', () => {
	for (const classes of [['Cavalry'], ['Ship', 'ScoutShip']])
	{
		const w = treasureWorld(); const unit = w.addUnit(1, 1, classes); w.treasure(9);
		unit.unreachable = [9]; w.toggle([1]);
		assert.equal(w.world.LocalTreasures.update(w.world.player, w.group(1), [1], 0), false);
		assert.equal(unit.orders.length, 0);
	}
});

test('separate squads reserve targets and use deterministic entity ID ties', () => {
	const w = treasureWorld(); w.addUnit(1); w.addUnit(2); w.treasure(10); w.treasure(9);
	w.toggle([1]); w.toggle([2]); w.world.player.LocalAutoScoutTick();
	assert.equal(w.group(1).treasure.target, 9); assert.equal(w.group(2).treasure.target, 10);
});

test('manual control of the collector is preserved while other squad members continue', () => {
	const w = treasureWorld(); const unit = w.addUnit(1); w.addUnit(2); w.treasure(9);
	w.toggle([1, 2]); w.world.player.LocalAutoScoutTick();
	w.world.g_Commands.walk(1, { x: 7, z: 8 }, { cmpPlayer: w.world.player, entities: [1] });
	w.world.player.LocalAutoScoutTick(); assert.deepEqual(unit.orders, [{ x: 7, z: 8 }]);
	assert.equal(w.group(2).treasure, undefined); assert.ok(w.movements.at(-1).entities.includes(2));
});

test('healer recovery takes priority without receiving stop or collection orders', () => {
	const w = treasureWorld(); const unit = w.addUnit(1); w.addUnit(2); w.treasure(9);
	w.toggle([1, 2]); w.world.player.LocalAutoScoutTick();
	w.world.player.localAutoScouts[1].recovering = true; unit.orders = [{ type: 'WalkToTarget', target: 99 }];
	w.world.player.LocalAutoScoutTick(); assert.deepEqual(unit.orders, [{ type: 'WalkToTarget', target: 99 }]);
	assert.equal(w.group(2).treasure, undefined);
});

test('disabled collection, lost visibility and ownership changes stop detours safely', () => {
	for (const reason of ['disabled', 'hidden', 'owner', 'treasureOwner'])
	{
		const w = treasureWorld(); const unit = w.addUnit(1); w.addUnit(2); const treasure = w.treasure(9);
		w.toggle([1, 2]); w.world.player.LocalAutoScoutTick();
		if (reason === 'disabled') w.world.player.localExplorerSettings = { treasures: false };
		if (reason === 'hidden') w.visible.clear();
		if (reason === 'owner') { unit.owner = 2; unit.orders = [{ foreign: true }]; }
		if (reason === 'treasureOwner') treasure.owner = 2;
		w.world.player.LocalAutoScoutTick(); assert.equal(w.group(2).treasure, undefined, reason);
		if (reason === 'owner') assert.deepEqual(unit.orders, [{ foreign: true }]);
	}
});

test('failed paths have a bounded retry delay, and saved detours remain serializable', () => {
	const w = treasureWorld(); w.addUnit(1); w.treasure(9); w.toggle([1]); w.world.player.LocalAutoScoutTick();
	w.world.player.localAutoScoutGroups = JSON.parse(JSON.stringify(w.world.player.localAutoScoutGroups));
	w.advance(11000); w.world.player.LocalAutoScoutTick();
	assert.equal(w.group(1).treasure, undefined); assert.ok(w.group(1).treasureBlocked[9] > 11000);
	w.advance(1000); w.world.player.LocalAutoScoutTick(); assert.equal(w.group(1).treasure, undefined);
	w.advance(61000); w.world.player.LocalAutoScoutTick(); assert.equal(w.group(1).treasure.target, 9);
});

test('native evasion abandons treasure without cancelling the fleeing order', () => {
	const w = treasureWorld(); const unit = w.addUnit(1); w.treasure(9); w.toggle([1]);
	w.world.player.LocalAutoScoutTick(); unit.UnitAI.GetCurrentState = () => 'INDIVIDUAL.FLEEING';
	unit.orders = [{ type: 'Flee', target: 22 }]; w.world.player.LocalAutoScoutTick();
	assert.equal(w.group(1).treasure, undefined); assert.equal(w.group(1).status, 'evading');
	assert.deepEqual(unit.orders, [{ type: 'Flee', target: 22 }]);
});

test('full retry state keeps new failures bounded and releases capacity after expiry', () => {
	const w = treasureWorld(); w.addUnit(1); w.treasure(9); w.toggle([1]); const group = w.group(1);
	group.treasureBlocked = Object.fromEntries(Array.from({ length: 128 }, (_, i) => [1000 + i, 60000]));
	w.world.player.LocalAutoScoutTick(); assert.equal(group.treasure, undefined);
	assert.equal(Object.keys(group.treasureBlocked).length, 128);
	w.advance(61000); w.world.player.LocalAutoScoutTick(); assert.equal(group.treasure.target, 9);
	assert.equal(Object.keys(group.treasureBlocked).length, 0);
});
