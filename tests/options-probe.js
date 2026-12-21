/** Test-only native options-page integration, run in a disposable profile. */
const originalOptionsProbeInit = init;
init = function(...args)
{
	originalOptionsProbeInit.apply(this, args);
	g_TabCategorySelected = g_Options.length - 1;
	displayOptions();
	if (g_Options[g_TabCategorySelected].label !== "AutoExplorer" ||
		Engine.GetGUIObjectByName("option_control_number[1]").caption !== "30" ||
		Engine.GetGUIObjectByName("option_control_number[2]").caption !== "85" ||
		Engine.GetGUIObjectByName("option_control_dropdown[3]").selected !== 0)
		throw new Error("OPTIONS_PROBE: native controls or defaults unavailable");
	const trigger = Engine.GetGUIObjectByName("option_control_number[1]");
	trigger.caption = "25";
	trigger.onTextEdit();
	if (Engine.ConfigDB_GetValue("user", "autoexplorer.trigger") !== "25")
		throw new Error("OPTIONS_PROBE: native preference change failed");
	const treasures = Engine.GetGUIObjectByName("option_control_boolean[5]");
	if (treasures.hidden || treasures.checked)
		throw new Error("OPTIONS_PROBE: treasure preference is unavailable or has the wrong default");
	treasures.checked = true;
	treasures.onPress();
	if (Engine.ConfigDB_GetValue("user", "autoexplorer.disableTreasures") !== "true")
		throw new Error("OPTIONS_PROBE: treasure preference change failed");
	warn("AUTOEXPLORER_OPTIONS_OK");
	Engine.Exit();
};
