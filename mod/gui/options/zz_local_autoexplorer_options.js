/** Extend the native options page before it freezes its data, without replacing upstream files. */
function localExplorerOptions()
{
	for (const [key, value] of [["trigger", "30"], ["resume", "85"], ["mode", "balanced"]])
		Engine.ConfigDB_CreateValue("default", "autoexplorer." + key, value);
	return {
		"label": "AutoExplorer",
		"tooltip": translateWithContext("Auto Explorer", "Configure exploration and automatic healer retreat."),
		"options": [
			{ "type": "boolean", "config": "autoexplorer.disableRecovery",
				"label": translateWithContext("Auto Explorer", "Disable automatic healer retreat"),
				"tooltip": translateWithContext("Auto Explorer", "Owned troops and villagers retreat to a compatible healer, then resume their previous orders. Manual orders override recovery for ten seconds.") },
			{ "type": "number", "config": "autoexplorer.trigger", "min": 5, "max": 75,
				"label": translateWithContext("Auto Explorer", "Retreat at health percentage"),
				"tooltip": translateWithContext("Auto Explorer", "Default: 30%. Without a compatible healer, the unit keeps its current orders.") },
			{ "type": "number", "config": "autoexplorer.resume", "min": 6, "max": 100,
				"label": translateWithContext("Auto Explorer", "Resume at health percentage"),
				"tooltip": translateWithContext("Auto Explorer", "Default: 85%. Must exceed the retreat threshold; invalid combinations use the defaults.") },
			{ "type": "dropdown", "config": "autoexplorer.mode",
				"label": translateWithContext("Auto Explorer", "Default exploration mode"),
				"tooltip": translateWithContext("Auto Explorer", "Applies to newly activated squads. Change an active squad with its mode button."),
				"list": [
					{ "value": "balanced", "label": translateWithContext("Auto Explorer", "Balanced") },
					{ "value": "nearby", "label": translateWithContext("Auto Explorer", "Nearby") },
					{ "value": "distant", "label": translateWithContext("Auto Explorer", "Long distance") }
				] },
			{ "type": "boolean", "config": "autoexplorer.disableDiscovery",
				"label": translateWithContext("Auto Explorer", "Disable discovery notifications"),
				"tooltip": translateWithContext("Auto Explorer", "Report visible resource areas and enemy civic centers discovered by active explorers. Notices are grouped to limit chat noise.") },
			{ "type": "boolean", "config": "autoexplorer.disableTreasures",
				"label": translateWithContext("Auto Explorer", "Disable automatic treasure collection"),
				"tooltip": translateWithContext("Auto Explorer", "Explorers collect nearby visible treasures, then resume scouting. One squad member collects while the others wait. Manual orders and healer recovery take priority.") }
		]
	};
}
const localOriginalOptionsInit = init;
init = function(...args)
{
	const originalTranslate = translateObjectKeys;
	translateObjectKeys = function(object, keys)
	{
		originalTranslate(object, keys);
		if (object === g_Options)
			object.push(localExplorerOptions());
	};
	try
	{
		return localOriginalOptionsInit.apply(this, args);
	}
	finally
	{
		translateObjectKeys = originalTranslate;
	}
};
