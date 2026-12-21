const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createWorld } = require('./helpers/world.cjs');
function coordinationWorld()
{
	const w = createWorld();
	vm.runInContext(fs.readFileSync(path.join(__dirname, '../mod/simulation/components/zz_local_scout_coordination.js'), 'utf8'), w.world);
	w.preference = (entity, now = 0) => w.world.LocalScoutCoordination.preference(w.world.player,
		w.world.player.localAutoScouts[entity].groupId, [entity], now);
	return w;
}

test('independently activated squads choose separated frontier areas from the same origin', () => {
	const w = coordinationWorld(); w.addUnit(1); w.addUnit(2); w.toggle([1]); w.toggle([2]);
	w.world.player.LocalAutoScoutTick();
	const a = w.group(1).target; const b = w.group(2).target;
	assert.ok(Math.hypot(a.x - b.x, a.z - b.z) >= 96);
	assert.notEqual(w.world.player.localAutoScouts[1].groupId, w.world.player.localAutoScouts[2].groupId);
});

test('land and water squads never claim each others frontier areas', () => {
	const w = coordinationWorld(); w.addUnit(1); w.addUnit(2, 1, ['Ship', 'ScoutShip']); w.toggle([1, 2]);
	w.group(2).target = { x: 84, z: 60, key: '84:60' };
	assert.equal(w.preference(1), undefined);
});

test('own goals and own coverage do not penalize the same squad', () => {
	const w = coordinationWorld(); w.addUnit(1); w.toggle([1]); w.world.player.LocalAutoScoutTick();
	w.advance(1000); w.world.LocalScoutCoordination.updateCoverage(w.world.player, 1000);
	assert.ok(Object.keys(w.world.player.localScoutCoverage).length);
	assert.equal(w.preference(1, 1000), undefined);
});

test('recent observed movement from other squads expires and survives serialization', () => {
	const w = coordinationWorld(); w.addUnit(1); w.addUnit(2); w.toggle([1]); w.toggle([2]);
	w.world.player.LocalAutoScoutTick(); w.advance(1000);
	w.world.LocalScoutCoordination.updateCoverage(w.world.player, 1000);
	w.group(1).status = 'collecting'; w.group(1).treasure = {};
	w.world.player.localScoutCoverage = JSON.parse(JSON.stringify(w.world.player.localScoutCoverage));
	const preference = w.preference(2, 1000);
	assert.ok(preference(30, 60) > 0 && preference(30, 60) < 1);
	w.world.LocalScoutCoordination.updateCoverage(w.world.player, 92000);
	assert.equal(w.preference(2, 92000), undefined);
});

test('manual cancellation releases live route claims without changing player orders', () => {
	const w = coordinationWorld(); const unit = w.addUnit(1); w.addUnit(2); w.toggle([1]); w.toggle([2]);
	w.world.player.LocalAutoScoutTick(); assert.ok(w.preference(2));
	w.world.g_Commands.walk(1, { x: 7, z: 9 }, { cmpPlayer: w.world.player, entities: [1] });
	assert.equal(w.preference(2), undefined); assert.deepEqual(unit.orders, [{ x: 7, z: 9 }]);
});

test('healing, evading, regrouping and treasure pauses release frontier claims', () => {
	for (const status of ['collecting', 'evading', 'regrouping', 'risk-blocked'])
	{
		const w = coordinationWorld(); w.addUnit(1); w.addUnit(2); w.toggle([1]); w.toggle([2]);
		w.world.player.LocalAutoScoutTick(); w.group(1).status = status;
		assert.equal(w.preference(2), undefined, status);
	}
	const w = coordinationWorld(); w.addUnit(1); w.addUnit(2); w.toggle([1]); w.toggle([2]);
	w.world.player.LocalAutoScoutTick(); w.world.player.localAutoScouts[1].recovering = true;
	assert.equal(w.preference(2), undefined);
});

test('foreign, dead, destroyed or garrisoned members cannot reserve destinations or add coverage', () => {
	for (const invalidate of [(w, unit) => { unit.owner = 2; },
		(w, unit) => { unit.inWorld = false; }, (w, unit) => { unit.Health = { GetHitpoints: () => 0 }; },
		w => { w.components.delete(1); }])
	{
		const w = coordinationWorld(); const unit = w.addUnit(1); w.addUnit(2); w.toggle([1]); w.toggle([2]);
		w.world.player.LocalAutoScoutTick(); const groupId = w.world.player.localAutoScouts[1].groupId;
		invalidate(w, unit); assert.equal(w.preference(2), undefined);
		w.world.LocalScoutCoordination.updateCoverage(w.world.player, 1000);
		assert.ok(Object.values(w.world.player.localScoutCoverage).every(cell => cell.groupId !== groupId));
	}
});

test('only actual owned movement is sampled without reading hidden terrain or enemies', () => {
	const w = coordinationWorld(); w.addUnit(1); w.toggle([1]); w.world.player.LocalAutoScoutTick();
	const original = w.world.Engine.QueryInterface;
	w.world.Engine.QueryInterface = (entity, iid) => { assert.notEqual(entity, 0); return original(entity, iid); };
	w.world.LocalScoutCoordination.updateCoverage(w.world.player, 1000);
	assert.equal(Object.values(w.world.player.localScoutCoverage)[0].x, 30);
});

test('coverage storage is bounded and ignores paused squads', () => {
	const w = coordinationWorld(); const unit = w.addUnit(1); w.toggle([1]); w.world.player.LocalAutoScoutTick();
	w.world.player.localExplorerSettings = { coverageSeconds: 300 };
	for (let i = 1; i < 280; ++i)
	{
		unit.position.x = i * 50;
		w.world.LocalScoutCoordination.updateCoverage(w.world.player, i * 1000);
	}
	assert.equal(Object.keys(w.world.player.localScoutCoverage).length, 256);
	w.group(1).status = 'evading'; const before = JSON.stringify(w.world.player.localScoutCoverage);
	w.world.LocalScoutCoordination.updateCoverage(w.world.player, 280000);
	assert.equal(JSON.stringify(w.world.player.localScoutCoverage), before);
});

test('crossing route corridors are penalized even when endpoints are far apart', () => {
	const w = coordinationWorld(); const a = w.addUnit(1); const b = w.addUnit(2);
	a.position = { x: 100, y: 0 }; b.position = { x: 0, y: 100 }; w.toggle([1]); w.toggle([2]);
	w.group(1).target = { x: 100, z: 300, key: '100:300' };
	const preference = w.preference(2);
	assert.ok(preference(300, 100) >= 1); assert.equal(preference(-100, 100), 0);
});

test('limited maps keep a safe shared frontier available instead of stopping exploration', () => {
	const w = coordinationWorld();
	const target = w.world.LocalAutoScout.chooseTarget({ x: 30, y: 60 }, 192, false,
		x => x < 90 ? 'fogged' : 'hidden', (x, z) => x === 84 && z === 60, {}, {}, 10, 0, 'balanced', true, () => 2);
	assert.equal(target.key, '84:60');
});

test('coordination scoring never evaluates hidden or unsuitable candidates', () => {
	const w = coordinationWorld();
	w.world.LocalAutoScout.chooseTarget({ x: 30, y: 60 }, 192, false,
		x => x < 90 ? 'fogged' : 'hidden', (x, z) => z < 100, {}, {}, 10, 0, 'balanced', true,
		(x, z) => { assert.ok(x < 90 && z < 100); return 0; });
});

test('disabled coordination restores independent routing and collects no history', () => {
	const w = coordinationWorld(); w.addUnit(1); w.addUnit(2); w.toggle([1]); w.toggle([2]);
	w.world.player.localExplorerSettings = { coordination: false }; w.world.player.LocalAutoScoutTick();
	assert.equal(w.preference(2), undefined); assert.equal(w.world.player.localScoutCoverage, undefined);
});

test('replanning an unclaimed escape target cannot remove another squads exact reservation', () => {
	const w = coordinationWorld(); const first = w.addUnit(1); const second = w.addUnit(2);
	w.toggle([1]); w.toggle([2]); w.world.player.localExplorerSettings = { coordination: false };
	const target = { x: 84, z: 60, key: '84:60' };
	Object.assign(w.group(1), { target, riskEscape: true, status: 'evading' });
	Object.assign(w.group(2), { target, status: 'exploring' }); second.idle = false;
	const choose = w.world.LocalAutoScout.chooseTarget;
	let reserved;
	w.world.LocalAutoScout.chooseTarget = function(...args) {
		reserved = args[6]['84:60']; return choose.apply(this, args);
	};
	w.world.player.LocalAutoScoutTick();
	assert.equal(reserved, 1);
	assert.notEqual(w.group(1).target.key, w.group(2).target.key);
	assert.ok(first.orders.length);
});
