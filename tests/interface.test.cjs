const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = name => fs.readFileSync(path.join(__dirname, '../mod/gui/' + name), 'utf8');

test('native options keep existing categories, add controls with defaults and restore the translation hook', () => {
	const defaults = {};
	const world = { Engine: { ConfigDB_CreateValue: (namespace, key, value) => {
		assert.equal(namespace, 'default'); defaults[key] = value; } },
		g_Options: undefined, g_OptionType: { number: {}, dropdown: {} },
		translateWithContext: (context, text) => text, translateObjectKeys: () => {},
		init: function() { world.g_Options = [{ label: 'General' }]; world.translateObjectKeys(world.g_Options, []);
			Object.freeze(world.g_Options); return Promise.resolve('native result'); } };
	const original = world.translateObjectKeys;
	vm.createContext(world); vm.runInContext(source('options/zz_local_autoexplorer_options.js'), world);
	world.init();
	assert.equal(world.g_Options[0].label, 'General'); assert.equal(world.g_Options[1].options.length, 14);
	assert.equal(defaults['autoexplorer.trigger'], '30');
	assert.equal(defaults['autoexplorer.resume'], '85');
	assert.equal(defaults['autoexplorer.mode'], 'balanced');
	assert.equal(world.translateObjectKeys, original);
});

function session()
{
	const commands = [], messages = [], handlers = [], config = {};
	const world = { g_IsReplay: false, g_NotificationsTypes: {},
		g_EntityCommands: { 'local-auto-scout': { getInfo: () => ({ tooltip: 'AUTO' }) } },
		getLocalScouts: states => states.filter(state => state.player === 1 && state.cavalry),
		translateWithContext: (context, text) => text, registerSimulationUpdateHandler: handler => handlers.push(handler),
		findGuidForPlayerID: () => undefined, addChatMessage: message => messages.push(message),
		sprintf: (text, args) => text.replace(/%\((\w+)\)s/g, (_, key) => args[key]),
		Engine: { GetPlayerID: () => 1, ConfigDB_GetValue: (namespace, key) => config[key] || '',
			PostNetworkCommand: command => commands.push(command), GuiInterfaceCall: (name, entities) =>
				name === 'GetLocalAutoScoutState' ? entities : entities.map(entity => ({ entity, status: 'healing', mode: 'nearby' })) } };
	vm.createContext(world); vm.runInContext(source('session/zz_local_recovery.js'), world);
	return { world, commands, messages, config, update: () => handlers[0]() };
}

test('preferences sync once, validate health limits and never issue settings during replay', () => {
	const w = session(); w.update(); w.update(); assert.equal(w.commands.length, 1);
	assert.equal(w.commands[0].settings.trigger, 30); assert.equal(w.commands[0].settings.resume, 85);
	w.config['autoexplorer.disableRecovery'] = 'true'; w.config['autoexplorer.disableTreasures'] = 'true'; w.config['autoexplorer.trigger'] = '90';
	w.config['autoexplorer.resume'] = '10'; w.update();
	assert.equal(w.commands[1].settings.recovery, false); assert.equal(w.commands[1].settings.treasures, false); assert.equal(w.commands[1].settings.trigger, 30);
	w.world.g_IsReplay = true; w.config['autoexplorer.mode'] = 'nearby'; w.update(); assert.equal(w.commands.length, 2);
});

test('mode commands use eligible selection and recovery status covers non-exploring villagers', () => {
	const w = session();
	const states = [{ id: 1, player: 1, cavalry: true }, { id: 2, player: 1 }, { id: 3, player: 2 }];
	w.world.g_EntityCommands['local-auto-scout-mode'].execute(states);
	assert.deepEqual(Array.from(w.commands[0].entities), [1]); assert.equal(w.commands[0].mode, 'distant');
	assert.ok(w.world.g_EntityCommands['local-recovery-status'].getInfo([states[1]]).tooltip.includes('Recovering health'));
	assert.ok(w.world.g_EntityCommands['local-auto-scout'].getInfo(states).tooltip.includes('Recovering health'));
});

test('discovery notices remain local and interpolate named coordinate arguments', () => {
	const w = session(); const notify = w.world.g_NotificationsTypes['local-autoexplorer-discovery'];
	notify({ kind: 'fish', x: 100, z: 42 }, 2); assert.equal(w.messages.length, 0);
	notify({ kind: 'fish', x: 100, z: 42 }, 1);
	assert.equal(w.messages[0].text, 'Explorers found fish near (100, 42).');
	notify({ kind: '__proto__', x: 0, z: 0 }, 1);
	assert.equal(w.messages.length, 1);
});

test('risk preferences validate numeric bounds, support independent toggles and show waiting status', () => {
	const w = session(); w.config['autoexplorer.disableDangerMemory'] = 'true';
	w.config['autoexplorer.riskMargin'] = '999'; w.config['autoexplorer.dangerSeconds'] = '60';
	w.config['autoexplorer.dangerRadius'] = '32'; w.update();
	assert.equal(w.commands[0].settings.dangerMemory, false); assert.equal(w.commands[0].settings.riskAvoidance, true);
	assert.equal(w.commands[0].settings.riskMargin, 24); assert.equal(w.commands[0].settings.dangerSeconds, 60);
	assert.equal(w.commands[0].settings.dangerRadius, 32);
	assert.equal(w.world.localExplorerStatus('risk-blocked'), 'Waiting for a safer route');
});

test('complementary route controls synchronize independently with bounded numeric values', () => {
	const w = session(); w.config['autoexplorer.disableCoordination'] = 'true';
	w.config['autoexplorer.squadSeparation'] = '999'; w.config['autoexplorer.coverageSeconds'] = '30'; w.update();
	assert.equal(w.commands[0].settings.coordination, false);
	assert.equal(w.commands[0].settings.squadSeparation, 96);
	assert.equal(w.commands[0].settings.coverageSeconds, 30);
});
