/** Synchronize preferences through validated commands so replay and multiplayer agree. */
var g_LocalExplorerSettings;
registerSimulationUpdateHandler(() => {
	if (Engine.GetPlayerID() <= 0 || g_IsReplay)
		return;
	const get = key => Engine.ConfigDB_GetValue("user", "autoexplorer." + key);
	let trigger = +(get("trigger") || 30);
	let resume = +(get("resume") || 85);
	if (!Number.isInteger(trigger) || !Number.isInteger(resume) || trigger < 5 || trigger > 75 ||
		resume <= trigger || resume > 100)
	{
		trigger = 30;
		resume = 85;
	}
	const bounded = (key, fallback, min, max) => {
		const value = +(get(key) || fallback);
		return Number.isInteger(value) && value >= min && value <= max ? value : fallback;
	};
	const mode = get("mode");
	const settings = { "recovery": get("disableRecovery") !== "true",
		"discovery": get("disableDiscovery") !== "true", "treasures": get("disableTreasures") !== "true", "trigger": trigger, "resume": resume,
		"mode": ["balanced", "nearby", "distant"].includes(mode) ? mode : "balanced",
		"dangerMemory": get("disableDangerMemory") !== "true", "riskAvoidance": get("disableRiskAvoidance") !== "true",
		"dangerSeconds": bounded("dangerSeconds", 120, 15, 600), "dangerRadius": bounded("dangerRadius", 48, 16, 128),
		"riskMargin": bounded("riskMargin", 24, 8, 64), "coordination": get("disableCoordination") !== "true",
		"squadSeparation": bounded("squadSeparation", 96, 48, 240),
		"coverageSeconds": bounded("coverageSeconds", 90, 15, 300) };
	const serialized = JSON.stringify({ "player": Engine.GetPlayerID(), "settings": settings });
	if (serialized !== g_LocalExplorerSettings)
	{
		Engine.PostNetworkCommand({ "type": "local-auto-scout-settings", "settings": settings, "scan": true });
		g_LocalExplorerSettings = serialized;
	}
});

function localExplorerStatus(status)
{
	const labels = {
		"inactive": () => translateWithContext("Auto Explorer", "Inactive"),
		"collecting": () => translateWithContext("Auto Explorer", "Collecting a treasure"),
		"exploring": () => translateWithContext("Auto Explorer", "Exploring"),
		"regrouping": () => translateWithContext("Auto Explorer", "Regrouping"),
		"risk-blocked": () => translateWithContext("Auto Explorer", "Waiting for a safer route"),
		"blocked": () => translateWithContext("Auto Explorer", "Waiting for another route"),
		"evading": () => translateWithContext("Auto Explorer", "Evading danger"),
		"complete": () => translateWithContext("Auto Explorer", "No reachable unexplored frontier"),
		"retreating": () => translateWithContext("Auto Explorer", "Retreating to a healer"),
		"healing": () => translateWithContext("Auto Explorer", "Recovering health"),
		"waiting": () => translateWithContext("Auto Explorer", "Waiting for a compatible healer")
	};
	return (labels[status] || labels.inactive)();
}

function localExplorerMode(mode)
{
	const labels = {
		"balanced": () => translateWithContext("Auto Explorer", "Balanced"),
		"nearby": () => translateWithContext("Auto Explorer", "Nearby"),
		"distant": () => translateWithContext("Auto Explorer", "Long distance")
	};
	return (labels[mode] || labels.balanced)();
}

const localOriginalScoutInfo = g_EntityCommands["local-auto-scout"].getInfo;
g_EntityCommands["local-auto-scout"].getInfo = function(states)
{
	const info = localOriginalScoutInfo(states);
	if (!info)
		return info;
	const details = Engine.GuiInterfaceCall("GetLocalExplorerDetails", getLocalScouts(states).map(state => state.id));
	for (const status of [...new Set(details.map(detail => detail.status))])
		info.tooltip += "\n" + localExplorerStatus(status);
	return info;
};

g_EntityCommands = Object.assign({
	"local-auto-scout-mode": {
		"allowedPlayers": ["Player"],
		"getInfo": function(states)
		{
			const scouts = getLocalScouts(states);
			if (!scouts.length || !Engine.GuiInterfaceCall("GetLocalAutoScoutState", scouts.map(state => state.id)).length)
				return false;
			const details = Engine.GuiInterfaceCall("GetLocalExplorerDetails", scouts.map(state => state.id));
			return { "tooltip": [translateWithContext("Auto Explorer", "Change exploration mode for the entire squad"),
				...[...new Set(details.map(detail => detail.mode))].map(localExplorerMode)].join("\n"),
				"icon": "patrol.png", "count": translateWithContext("Auto Explorer", "MODE"), "enabled": true };
		},
		"execute": function(states)
		{
			const entities = getLocalScouts(states).map(state => state.id);
			const details = Engine.GuiInterfaceCall("GetLocalExplorerDetails", entities);
			const modes = ["balanced", "nearby", "distant"];
			const mode = modes[(modes.indexOf(details[0]?.mode || "balanced") + 1) % modes.length];
			Engine.PostNetworkCommand({ "type": "local-auto-scout-mode", "entities": entities, "mode": mode });
		}
	},
	"local-recovery-status": {
		"allowedPlayers": ["Player"],
		"getInfo": function(states)
		{
			const entities = states.filter(state => state.player === Engine.GetPlayerID()).map(state => state.id);
			const details = Engine.GuiInterfaceCall("GetLocalExplorerDetails", entities).filter(detail =>
				["retreating", "healing", "waiting"].includes(detail.status));
			return details.length ? { "tooltip": [...new Set(details.map(detail => localExplorerStatus(detail.status)))].join("\n"),
				"icon": "heal.png", "enabled": false } : false;
		},
		"execute": function() {}
	}
}, g_EntityCommands);

g_NotificationsTypes["local-autoexplorer-discovery"] = function(notification, player)
{
	if (player !== Engine.GetPlayerID())
		return;
	const messages = {
		"food": () => translateWithContext("Auto Explorer", "Explorers found food near (%(x)s, %(z)s)."),
		"fish": () => translateWithContext("Auto Explorer", "Explorers found fish near (%(x)s, %(z)s)."),
		"wood": () => translateWithContext("Auto Explorer", "Explorers found wood near (%(x)s, %(z)s)."),
		"stone": () => translateWithContext("Auto Explorer", "Explorers found stone near (%(x)s, %(z)s)."),
		"metal": () => translateWithContext("Auto Explorer", "Explorers found metal near (%(x)s, %(z)s)."),
		"base": () => translateWithContext("Auto Explorer", "Explorers spotted an enemy civic center near (%(x)s, %(z)s).")
	};
	if (Object.prototype.hasOwnProperty.call(messages, notification.kind))
		addChatMessage({ "type": "message", "player": player, "guid": findGuidForPlayerID(player) || -1,
			"text": sprintf(messages[notification.kind](), { "x": notification.x, "z": notification.z }) });
};
