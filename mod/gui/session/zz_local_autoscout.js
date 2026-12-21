function getLocalScouts(states)
{
	return states.filter(state => state.player === Engine.GetPlayerID() && state.unitAI &&
		!state.identity?.classes.includes("Trader") &&
		(state.identity?.classes.includes("Cavalry") && !state.identity.classes.includes("Ship") ||
			state.identity?.classes.includes("Ship") && state.identity.classes.includes("ScoutShip") &&
			!state.identity.classes.includes("Cavalry")));
}

function toggleLocalAutoScout(states)
{
	const entities = getLocalScouts(states).map(state => state.id);
	if (entities.length)
		Engine.PostNetworkCommand({ "type": "local-auto-scout", "entities": entities });
}

// Put exploration first so it remains visible within the standard command panel.
g_EntityCommands = Object.assign({
	"local-auto-scout": {
		"allowedPlayers": ["Player"],
		"getInfo": function(states)
		{
			const scouts = getLocalScouts(states);
			if (!scouts.length)
				return false;
			const active = Engine.GuiInterfaceCall("GetLocalAutoScoutState", scouts.map(state => state.id));
			const enabled = active.length === scouts.length;
			return {
				"tooltip": [
					enabled ? translateWithContext("Auto Explorer", "Stop automatic exploration") :
						scouts.length > 1 ?
							translateWithContext("Auto Explorer", "Explore automatically as a squad") :
							translateWithContext("Auto Explorer", "Explore automatically"),
					translateWithContext("Auto Explorer", "Only selected cavalry and Scout Ships explore; other units keep their orders."),
					translateWithContext("Auto Explorer", "Cavalry explores on land; Scout Ships explore water in separate groups. Manual commands take priority.")
				].join("\n"),
				"icon": enabled ? "stop.png" : "patrol.png",
				// Translation: Short label displayed over the exploration command icon.
				"count": translateWithContext("Auto Explorer", "AUTO"),
				"enabled": true
			};
		},
		"execute": toggleLocalAutoScout
	}
}, g_EntityCommands);
