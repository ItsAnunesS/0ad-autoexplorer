/** Test-only native session UI contract. Never package this probe. */
var g_LocalSessionProbeStage = 0;
registerSimulationUpdateHandler(() => {
	if (Engine.GetPlayerID() !== 1 || g_LocalSessionProbeStage > 1)
		return;
	const entities = Engine.GuiInterfaceCall("GetLocalSessionProbeUnits");
	const states = entities.map(GetEntityState).filter(Boolean);
	const scouts = getLocalScouts(states);
	if (!scouts.length)
		return;
	if (!g_LocalSessionProbeStage)
	{
		if (!g_EntityCommands["local-auto-scout"].getInfo(states) || !g_LocalExplorerSettings)
			throw new Error("SESSION_PROBE: native command or settings unavailable");
		toggleLocalAutoScout(states);
		g_LocalSessionProbeStage = 1;
		return;
	}
	if (!Engine.GuiInterfaceCall("GetLocalAutoScoutState", scouts.map(state => state.id)).length)
		return;
	if (!g_EntityCommands["local-auto-scout-mode"].getInfo(states))
		throw new Error("SESSION_PROBE: active mode button missing");
	g_EntityCommands["local-auto-scout-mode"].execute(states);
	g_NotificationsTypes["local-autoexplorer-discovery"]({ "kind": "wood", "x": 42, "z": 24 }, 1);
	g_LocalSessionProbeStage = 2;
	warn("AUTOEXPLORER_SESSION_OK");
	Engine.Exit();
});
