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
	for (const [index, value] of [[7, "120"], [8, "48"], [10, "24"]])
		if (Engine.GetGUIObjectByName("option_control_number[" + index + "]").caption !== value)
			throw new Error("OPTIONS_PROBE: risk defaults unavailable");
	const memory = Engine.GetGUIObjectByName("option_control_boolean[6]");
	if (memory.hidden || memory.checked || Engine.GetGUIObjectByName("option_control_boolean[9]").checked)
		throw new Error("OPTIONS_PROBE: independent risk toggles unavailable");
	memory.checked = true;
	memory.onPress();
	if (Engine.ConfigDB_GetValue("user", "autoexplorer.disableDangerMemory") !== "true")
		throw new Error("OPTIONS_PROBE: memory preference change failed");
	for (const [index, value] of [[12, "96"], [13, "90"]])
		if (Engine.GetGUIObjectByName("option_control_number[" + index + "]").caption !== value)
			throw new Error("OPTIONS_PROBE: complementary route defaults unavailable");
	const coordination = Engine.GetGUIObjectByName("option_control_boolean[11]");
	if (coordination.hidden || coordination.checked)
		throw new Error("OPTIONS_PROBE: complementary route toggle unavailable");
	coordination.checked = true;
	coordination.onPress();
	if (Engine.ConfigDB_GetValue("user", "autoexplorer.disableCoordination") !== "true")
		throw new Error("OPTIONS_PROBE: complementary route preference change failed");
	warn("AUTOEXPLORER_OPTIONS_OK");
	Engine.Exit();
};
