/** Discovery is limited to current line of sight around active explorers. */
var LocalDiscoveries = {
	"scan": function(component, now)
	{
		if (!component.localExplorerSettings?.discovery || now < (component.localDiscoveryNextScan || 0))
			return;
		component.localDiscoveryNextScan = now + 2000;
		component.localDiscoveries ||= {};
		let count = Object.keys(component.localDiscoveries).length;
		if (count >= 1024)
			return;
		const player = component.GetPlayerID();
		const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
		const players = Engine.QueryInterface(SYSTEM_ENTITY, IID_PlayerManager).GetAllPlayers();
		const diplomacy = QueryPlayerIDInterface(player, IID_Diplomacy);
		let notification;
		for (const key of Object.keys(component.localAutoScouts || {}))
		{
			const entity = +key;
			if (!LocalAutoScout.domain(entity, player) || component.localAutoScouts[key].recovering)
				continue;
			const position = Engine.QueryInterface(entity, IID_Position).GetPosition2D();
			const radius = Engine.QueryInterface(entity, IID_Vision)?.GetRange() || 0;
			const nearby = range.ExecuteQueryAroundPos(position, 0, radius, players, IID_Identity, false);
			for (const target of nearby)
			{
				// Do not inspect even identity, resources, or ownership until actually visible.
				if (range.GetLosVisibility(target, player) !== "visible")
					continue;
				const point = Engine.QueryInterface(target, IID_Position);
				if (!point?.IsInWorld())
					continue;
				const location = point.GetPosition2D();
				const resource = Engine.QueryInterface(target, IID_ResourceSupply)?.GetType();
				const owner = Engine.QueryInterface(target, IID_Ownership)?.GetOwner();
				const base = owner > 0 && diplomacy.IsEnemy(owner) &&
					Engine.QueryInterface(target, IID_Identity)?.GetClassesList().includes("CivCentre");
				const kind = base ? "base" : resource?.specific === "fish" ? "fish" : resource?.generic;
				if (!["base", "food", "fish", "wood", "stone", "metal"].includes(kind))
					continue;
				const id = kind === "base" ? "base:" + target :
					kind + ":" + Math.floor(location.x / 128) + ":" + Math.floor(location.y / 128);
				if (component.localDiscoveries[id])
					continue;
				component.localDiscoveries[id] = true;
				++count;
				if (!notification || kind === "base")
					notification = { "type": "local-autoexplorer-discovery", "players": [player],
						"kind": kind, "x": Math.round(location.x), "z": Math.round(location.y) };
				if (count >= 1024)
					break;
			}
			if (count >= 1024)
				break;
		}
		// The first scan establishes a baseline instead of announcing the starting forest.
		if (component.localDiscoveryInitialized && notification && now >= (component.localDiscoveryNextNotice || 0))
		{
			Engine.QueryInterface(SYSTEM_ENTITY, IID_GuiInterface).PushNotification(notification);
			component.localDiscoveryNextNotice = now + 15000;
		}
		component.localDiscoveryInitialized = true;
	}
};
Engine.RegisterGlobal("LocalDiscoveries", LocalDiscoveries);
const localOriginalScoutTick = Player.prototype.LocalAutoScoutTick;
Player.prototype.LocalAutoScoutTick = function()
{
	localOriginalScoutTick.call(this);
	LocalDiscoveries.scan(this, Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).GetTime());
};
