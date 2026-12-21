/** Extend the native options page before it freezes its data, without replacing upstream files. */
function localExplorerOptions()
{
	for (const [key, value] of [["trigger", "30"], ["resume", "85"], ["mode", "balanced"],
		["dangerSeconds", "120"], ["dangerRadius", "48"], ["riskMargin", "24"], ["squadSeparation", "96"], ["coverageSeconds", "90"]])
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
				"tooltip": translateWithContext("Auto Explorer", "Explorers collect nearby visible treasures, then resume scouting. One squad member collects while the others wait. Manual orders and healer recovery take priority.") },
			{ "type": "boolean", "config": "autoexplorer.disableDangerMemory",
				"label": translateWithContext("Auto Explorer", "Disable danger memory"),
				"tooltip": translateWithContext("Auto Explorer", "Remember where active explorers take damage and temporarily avoid those areas. Disabling clears remembered danger.") },
			{ "type": "number", "config": "autoexplorer.dangerSeconds", "min": 15, "max": 600,
				"label": translateWithContext("Auto Explorer", "Danger memory duration in seconds"),
				"tooltip": translateWithContext("Auto Explorer", "Default: 120 seconds. New damage refreshes the remembered area without locating hidden attackers.") },
			{ "type": "number", "config": "autoexplorer.dangerRadius", "min": 16, "max": 128,
				"label": translateWithContext("Auto Explorer", "Remembered danger radius in meters"),
				"tooltip": translateWithContext("Auto Explorer", "Default: 48 meters around the explorer's observed damage location.") },
			{ "type": "boolean", "config": "autoexplorer.disableRiskAvoidance",
				"label": translateWithContext("Auto Explorer", "Disable visible enemy risk avoidance"),
				"tooltip": translateWithContext("Auto Explorer", "Avoid visible enemies able to damage the selected explorer, including armed buildings. Hidden enemy positions are never tracked.") },
			{ "type": "number", "config": "autoexplorer.riskMargin", "min": 8, "max": 64,
				"label": translateWithContext("Auto Explorer", "Enemy attack range safety margin in meters"),
				"tooltip": translateWithContext("Auto Explorer", "Default: 24 meters beyond observed attack range. If no safe known route exists, exploration waits and retries.") },
			{ "type": "boolean", "config": "autoexplorer.disableCoordination",
				"label": translateWithContext("Auto Explorer", "Disable complementary squad routes"),
				"tooltip": translateWithContext("Auto Explorer", "Different squads prefer separate exploration areas. Land and water squads coordinate independently; safety and manual orders take priority.") },
			{ "type": "number", "config": "autoexplorer.squadSeparation", "min": 48, "max": 240,
				"label": translateWithContext("Auto Explorer", "Squad exploration separation in meters"),
				"tooltip": translateWithContext("Auto Explorer", "Default: 96 meters. Prefer destinations away from other squads' goals and route corridors; shared passages remain possible.") },
			{ "type": "number", "config": "autoexplorer.coverageSeconds", "min": 15, "max": 300,
				"label": translateWithContext("Auto Explorer", "Recent coverage memory in seconds"),
				"tooltip": translateWithContext("Auto Explorer", "Default: 90 seconds. Avoid recently explored areas visited by other squads. Records expire automatically and are cleared when coordination is disabled.") }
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
