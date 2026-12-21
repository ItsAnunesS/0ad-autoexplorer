const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { createWorld } = require('./helpers/world.cjs');

function recoveryWorld()
{
	const w = createWorld();
	const world = w.world;
	for (const name of ['Health', 'Heal', 'Vision', 'PlayerManager', 'GuiInterface', 'ResourceSupply'])
		world['IID_' + name] = name;
	world.Health = function() {};
	world.Health.prototype.RegisterHealthChanged = function() { ++this.events; };
	w.components.get(0).RangeManager.GetEntitiesByPlayer = player => [...w.components].filter(([id, unit]) =>
		id && unit.owner === player).map(([id]) => id);
	world.g_Commands.stop = (player, cmd, data) => data.entities.forEach(entity => w.components.get(entity).UnitAI.Stop());
	const add = w.addUnit;
	w.addUnit = (id, owner = 1, classes = ['Infantry']) => {
		const unit = add(id, owner, classes);
		unit.hp = 100;
		unit.Health = Object.assign(new world.Health(), { entity: id, events: 0,
			GetHitpoints: () => unit.hp, GetMaxHitpoints: () => 100, IsUnhealable: () => unit.unhealable || unit.hp >= 100 });
		Object.assign(unit.UnitAI, {
			GetOrders: () => unit.orders, AddOrders: orders => { unit.orders.push(...orders); unit.idle = !unit.orders.length; },
			AddOrder: (type, data) => { unit.orders = [{ type, data }]; unit.idle = false; },
			GetRunMultiplier: () => 1.5, SetSpeedMultiplier: speed => { unit.speed = speed; }
		});
		return unit;
	};
	w.healer = (id, x = 70, owner = 1) => {
		const unit = w.addUnit(id, owner, ['Healer']);
		unit.position.x = x;
		unit.Heal = { CanHeal: entity => !w.components.get(entity).unhealable &&
			w.components.get(entity).hp < 100 && w.components.get(entity).owner === owner,
			GetRange: () => ({ max: 10 }) };
		return unit;
	};
	vm.runInContext(fs.readFileSync(path.join(__dirname, '../mod/simulation/components/zz_local_recovery.js'), 'utf8'), world);
	w.settings = settings => world.g_Commands['local-auto-scout-settings'](1, { settings: {
		recovery: true, discovery: false, trigger: 30, resume: 85, mode: 'balanced', ...settings }, scan: true },
		{ cmpPlayer: world.player });
	w.damage = (unit, hp) => { const old = unit.hp; unit.hp = hp; unit.Health.RegisterHealthChanged(old); };
	w.tick = () => world.player.LocalRecoveryTick();
	return w;
}

test('injured villagers run to the closest own healer and restore an independent order snapshot', () => {
	const w = recoveryWorld(); const unit = w.addUnit(1, 1, ['Worker', 'Organic']);
	w.healer(2, 100); w.healer(3, 60); w.settings();
	unit.orders = [{ type: 'Gather', data: { target: 200, queued: false } }, { type: 'Walk', data: { x: 5, z: 8 } }];
	const expected = JSON.parse(JSON.stringify(unit.orders));
	w.damage(unit, 25); w.tick();
	assert.equal(unit.orders[0].data.target, 3); assert.equal(unit.speed, 1.5);
	assert.equal(w.world.player.localRecoveries[1].status, 'retreating');
	unit.position.x = 60; w.tick();
	assert.equal(w.world.player.localRecoveries[1].status, 'healing');
	assert.equal(unit.speed, 1); unit.hp = 86; w.tick();
	assert.deepEqual(JSON.parse(JSON.stringify(unit.orders)), expected);
	assert.equal(unit.stance, 'defensive'); assert.equal(w.world.player.localRecoveryTimer, undefined);
	assert.equal(unit.Health.events, 1);
});

test('no healer, disabled settings, healthy units and unhealable units preserve orders', () => {
	const w = recoveryWorld(); const unit = w.addUnit(1);
	unit.orders = [{ type: 'Build', data: { target: 8 } }];
	w.damage(unit, 20); assert.equal(w.world.player.localRecoveryTimer, undefined);
	w.settings(); w.tick(); assert.equal(unit.orders[0].type, 'Build');
	w.healer(2); w.settings({ recovery: false }); w.damage(unit, 10);
	w.settings(); unit.unhealable = true; w.tick();
	assert.equal(unit.orders[0].type, 'Build');
});

test('manual orders cancel recovery, discard saved work and suppress immediate retreat', () => {
	const w = recoveryWorld(); const unit = w.addUnit(1); w.healer(2); w.settings();
	unit.orders = [{ type: 'Gather', data: { target: 50 } }]; w.damage(unit, 20); w.tick();
	w.world.g_Commands.walk(1, { x: 5, z: 7 }, { cmpPlayer: w.world.player, entities: [1] });
	assert.deepEqual(unit.orders, [{ x: 5, z: 7 }]); assert.equal(unit.speed, 1);
	w.damage(unit, 15); w.tick(); assert.equal(w.world.player.localRecoveries[1], undefined);
	w.advance(11000); w.damage(unit, 10); w.tick();
	assert.equal(w.world.player.localRecoveries[1].status, 'retreating');
});

test('ownership loss, death and garrisoning never command invalid units', () => {
	for (const invalidate of [unit => { unit.owner = 2; }, unit => { unit.hp = 0; }, unit => { unit.inWorld = false; }])
	{
		const w = recoveryWorld(); const unit = w.addUnit(1); w.healer(2); w.settings();
		w.damage(unit, 20); w.tick(); const before = JSON.stringify(unit.orders);
		invalidate(unit); w.tick(); assert.equal(w.world.player.localRecoveries[1], undefined);
		assert.equal(JSON.stringify(unit.orders), before);
		if (!unit.inWorld) { assert.equal(unit.speed, 1); assert.equal(unit.stance, 'defensive'); }
	}
});

test('healer loss retargets deterministically, waits if none remain, and recovers when one returns', () => {
	const w = recoveryWorld(); const unit = w.addUnit(1); const healer = w.healer(2, 50); w.healer(3, 90);
	w.settings(); w.damage(unit, 20); w.tick(); assert.equal(unit.orders[0].data.target, 2);
	healer.hp = 0; w.tick(); assert.equal(unit.orders[0].data.target, 3);
	w.components.get(3).hp = 0; w.tick(); assert.equal(w.world.player.localRecoveries[1].status, 'waiting');
	healer.hp = 100; w.tick(); assert.equal(unit.orders[0].data.target, 2);
});

test('explorers temporarily leave and then rejoin their original squad', () => {
	const w = recoveryWorld(); const unit = w.addUnit(1, 1, ['Cavalry']); w.addUnit(2, 1, ['Cavalry']);
	w.healer(3, 100); w.settings(); w.toggle([1, 2]); w.advance(11000); w.damage(unit, 20); w.tick();
	assert.deepEqual(Array.from(w.world.LocalAutoScout.members(w.world.player, w.world.player.localAutoScouts[1].groupId)), [2]);
	w.world.player.LocalAutoScoutTick(); unit.hp = 90; w.tick();
	assert.equal(w.world.player.localAutoScouts[1].recovering, undefined);
	assert.equal(w.group(1).needsRefresh, true);
	w.world.player.LocalAutoScoutTick(); assert.equal(w.movements.at(-1).entities.length, 2);
});

test('validated settings reject invalid percentages and unknown modes without changing preferences', () => {
	const w = recoveryWorld(); w.settings(); const before = JSON.stringify(w.world.player.localExplorerSettings);
	for (const settings of [{ trigger: NaN }, { trigger: 76 }, { resume: 20 }, { mode: '__proto__' }, { recovery: 'true' }, { treasures: 'true' }, { dangerMemory: 'true' }, { riskAvoidance: 0 }, { dangerSeconds: 0 },
		{ dangerSeconds: NaN }, { dangerRadius: 129 }, { riskMargin: 7 }, { coordination: "true" }, { squadSeparation: 47 }, { coverageSeconds: 301 }])
	{
		w.settings(settings); assert.equal(JSON.stringify(w.world.player.localExplorerSettings), before);
	}
});

test('mode changes affect the selected squad without merging land and water or controlling enemies', () => {
	const w = recoveryWorld(); w.addUnit(1, 1, ['Cavalry']); w.addUnit(2, 1, ['Cavalry']); w.addUnit(3, 2, ['Cavalry']);
	w.settings(); w.toggle([1, 2]);
	w.world.g_Commands['local-auto-scout-mode'](1, { mode: 'distant' }, { cmpPlayer: w.world.player, entities: [1, 3] });
	assert.equal(w.group(2).mode, 'distant'); assert.equal(Object.keys(w.world.player.localAutoScouts).length, 2);
});

test('nearby and distant modes choose different explored frontiers without inspecting hidden terrain', () => {
	const w = recoveryWorld();
	const choose = mode => w.world.LocalAutoScout.chooseTarget({ x: 30, y: 30 }, 192, false,
		x => x < 90 ? 'fogged' : 'hidden', x => { assert.ok(x < 90); return true; }, {}, {}, 10, 0, mode);
	const nearby = choose('nearby'); const distant = choose('distant');
	assert.ok((nearby.x - 30) ** 2 + (nearby.z - 30) ** 2 < (distant.x - 30) ** 2 + (distant.z - 30) ** 2);
});


test('healing to full health resumes work despite native IsUnhealable returning true', () => {
	const w = recoveryWorld(); const unit = w.addUnit(1); w.healer(2); w.settings();
	unit.orders = [{ type: 'Repair', data: { target: 22 } }]; w.damage(unit, 20); w.tick();
	unit.hp = 100; assert.equal(unit.Health.IsUnhealable(), true); w.tick();
	assert.equal(unit.orders[0].type, 'Repair'); assert.equal(w.world.player.localRecoveries[1], undefined);
});

test('discovery ignores hidden entities before inspecting their components and limits repeated notices', () => {
	const w = recoveryWorld(); const scout = w.addUnit(1, 1, ['Cavalry']);
	w.settings({ discovery: true }); w.toggle([1]);
	const notifications = [];
	const system = w.components.get(0);
	system.PlayerManager = { GetAllPlayers: () => [0, 1, 2] };
	system.GuiInterface = { PushNotification: notification => notifications.push(notification) };
	scout.Vision = { GetRange: () => 50 };
	let candidates = [7];
	system.RangeManager.ExecuteQueryAroundPos = () => candidates;
	system.RangeManager.GetLosVisibility = entity => entity === 99 ? 'hidden' : 'visible';
	const resource = (id, x, type = { generic: 'metal', specific: 'ore' }) => {
		w.components.set(id, { Position: { IsInWorld: () => true, GetPosition2D: () => ({ x, y: 30 }) },
			ResourceSupply: { GetType: () => type } });
	};
	resource(7, 30);
	vm.runInContext(fs.readFileSync(path.join(__dirname, '../mod/simulation/components/zz_local_scout_notifications.js'), 'utf8'), w.world);
	w.world.LocalDiscoveries.scan(w.world.player, 0); assert.equal(notifications.length, 0);
	const original = w.world.Engine.QueryInterface;
	w.world.Engine.QueryInterface = (entity, iid) => {
		assert.notEqual(entity, 99, 'hidden discovery metadata must not be queried'); return original(entity, iid);
	};
	resource(8, 160); candidates = [99, 7, 8]; w.world.LocalDiscoveries.scan(w.world.player, 2000);
	assert.equal(notifications.length, 1); assert.equal(notifications[0].kind, 'metal');
	assert.deepEqual(Array.from(notifications[0].players), [1]);
	w.world.LocalDiscoveries.scan(w.world.player, 18000); assert.equal(notifications.length, 1);
	resource(9, 300, { generic: 'food', specific: 'fish' }); candidates = [9];
	w.world.LocalDiscoveries.scan(w.world.player, 20000); assert.equal(notifications[1].kind, 'fish');
	w.settings({ discovery: false }); resource(10, 500); candidates = [10];
	w.world.LocalDiscoveries.scan(w.world.player, 40000); assert.equal(notifications.length, 2);
});

test('saved recovery and scouting data survive a JSON state round trip', () => {
	const w = recoveryWorld(); const unit = w.addUnit(1); w.healer(2); w.settings(); w.damage(unit, 20); w.tick();
	w.world.player.localRecoveries = JSON.parse(JSON.stringify(w.world.player.localRecoveries));
	w.world.player.localExplorerSettings = JSON.parse(JSON.stringify(w.world.player.localExplorerSettings));
	unit.hp = 100; w.tick(); assert.equal(w.world.player.localRecoveryTimer, undefined);
});

test('completed exploration status clears when the player issues a new manual order', () => {
	const w = recoveryWorld(); w.addUnit(1, 1, ['Cavalry']); w.toggle([1]);
	w.components.get(0).RangeManager.GetLosVisibilityPosition = () => 'fogged';
	w.world.player.LocalAutoScoutTick();
	const query = () => new w.world.GuiInterface().GetLocalExplorerDetails(1, [1])[0].status;
	assert.equal(query(), 'complete');
	w.world.g_Commands.walk(1, { x: 10, z: 12 }, { cmpPlayer: w.world.player, entities: [1] });
	assert.equal(query(), 'inactive');
});

test('manual priority records expire and automation does not add state for AI players without settings', () => {
	const w = recoveryWorld(); w.addUnit(1); w.addUnit(2);
	w.world.g_Commands.stop(1, {}, { cmpPlayer: w.world.player, entities: [1] });
	assert.equal(w.world.player.localRecoveryManualUntil, undefined);
	w.settings(); w.world.g_Commands.stop(1, {}, { cmpPlayer: w.world.player, entities: [1] });
	w.advance(11000); w.world.g_Commands.stop(1, {}, { cmpPlayer: w.world.player, entities: [2] });
	assert.deepEqual(Object.keys(w.world.player.localRecoveryManualUntil), ['2']);
});

test('healer recovery immediately releases a solo explorers treasure reservation', () => {
	const w = recoveryWorld(); const unit = w.addUnit(1, 1, ['Cavalry']); w.healer(2); w.settings();
	w.toggle([1]); w.advance(11000); const group = w.group(1);
	group.treasure = { collector: 1, target: 99, started: 0 };
	vm.runInContext(fs.readFileSync(path.join(__dirname, '../mod/simulation/components/zz_local_treasures.js'), 'utf8'), w.world);
	w.damage(unit, 20); w.tick();
	assert.equal(group.treasure, undefined);
	assert.equal(unit.orders[0].type, 'WalkToTarget'); assert.equal(unit.orders[0].data.target, 2);
});

test('disabling danger controls clears remembered and visible risk state', () => {
	const w = recoveryWorld(); w.settings();
	w.world.player.localScoutDangerMemory = { test: { x: 2, z: 3, expires: 10000 } };
	w.world.player.localScoutVisibleRisk = { land: [{ x: 2, z: 3, radius: 4 }] };
	w.settings({ dangerMemory: false, riskAvoidance: false });
	assert.equal(w.world.player.localScoutDangerMemory, undefined);
	assert.equal(w.world.player.localScoutVisibleRisk, undefined);
	assert.equal(w.world.player.localExplorerSettings.dangerSeconds, 120);
});

test('disabling coordination clears coverage and older settings receive coordination defaults', () => {
	const w = recoveryWorld(); w.settings();
	assert.equal(w.world.player.localExplorerSettings.coordination, true);
	assert.equal(w.world.player.localExplorerSettings.squadSeparation, 96);
	assert.equal(w.world.player.localExplorerSettings.coverageSeconds, 90);
	w.world.player.localScoutCoverage = { test: { expires: 10000 } };
	w.world.player.localScoutCoverageNextSample = 1000;
	w.settings({ coordination: false });
	assert.equal(w.world.player.localScoutCoverage, undefined);
	assert.equal(w.world.player.localScoutCoverageNextSample, undefined);
});
