function getLocalScoutCavalry(states)
{
	return states.filter(state => state.player === Engine.GetPlayerID() && state.unitAI &&
		state.identity?.classes.includes("Cavalry") && !state.identity.classes.includes("Trader"));
}

function toggleLocalAutoScout(states)
{
	const entities = getLocalScoutCavalry(states).map(state => state.id);
	if (entities.length)
		Engine.PostNetworkCommand({ "type": "local-auto-scout", "entities": entities });
}

// Put exploration first so it remains visible within the standard command panel.
g_EntityCommands = Object.assign({
	"local-auto-scout": {
		"allowedPlayers": ["Player"],
		"getInfo": function(states)
		{
			const cavalry = getLocalScoutCavalry(states);
			if (!cavalry.length)
				return false;
			const active = Engine.GuiInterfaceCall("GetLocalAutoScoutState", cavalry.map(state => state.id));
			const enabled = active.length === cavalry.length;
			return {
				"tooltip": (enabled ? "Stop automatic exploration" :
					"Explore automatically" + (cavalry.length > 1 ? " as a squad" : "")) +
					"\nOnly selected cavalry explores; other units keep their orders." +
					"\nCavalry moves together. Manual orders cancel exploration for the commanded units.",
				"icon": enabled ? "stop.png" : "patrol.png",
				"count": "AUTO",
				"enabled": true
			};
		},
		"execute": toggleLocalAutoScout
	}
}, g_EntityCommands);
