/** Opportunistic treasure detours use native collection and the existing scout timer. */
var LocalTreasures = {
	"cancel": function(component, group, now, blocked = false)
	{
		const state = group.treasure;
		if (!state)
			return;
		const scout = component.localAutoScouts?.[state.collector];
		if (scout && !scout.recovering && LocalAutoScout.domain(state.collector, component.GetPlayerID()))
		{
			const ai = Engine.QueryInterface(state.collector, IID_UnitAI);
			if (!/FLEE|COMBAT/.test(ai.GetCurrentState()))
				ai.Stop(false);
		}
		if (blocked)
		{
			group.treasureBlocked ||= {};
			// Bound retry state even on maps with many unreachable treasures.
			if (Object.keys(group.treasureBlocked).length < 128)
				group.treasureBlocked[state.target] = now + 60000;
		}
		delete group.treasure;
		group.needsRefresh = true;
		group.lastProgress = now;
	},
	"choose": function(component, group, entities, now)
	{
		if (Object.keys(group.treasureBlocked || {}).length >= 128)
			return undefined;
		const player = component.GetPlayerID();
		const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
		const territory = Engine.QueryInterface(SYSTEM_ENTITY, IID_TerritoryManager);
		const diplomacy = QueryPlayerIDInterface(player, IID_Diplomacy);
		const reserved = new Set(Object.values(component.localAutoScoutGroups || {}).filter(other => other !== group)
			.map(other => other.treasure?.target));
		const risk = typeof LocalScoutRisk !== "undefined" ? LocalScoutRisk.context(component, entities, now) : undefined;
		let best;
		for (const entity of entities)
		{
			const collector = Engine.QueryInterface(entity, IID_TreasureCollector);
			if (!collector)
				continue;
			const position = Engine.QueryInterface(entity, IID_Position).GetPosition2D();
			const vision = Engine.QueryInterface(entity, IID_Vision)?.GetRange() || 0;
			const nearby = range.ExecuteQueryAroundPos(position, 0, Math.min(vision, 64), [0, player], IID_Treasure, false);
			for (const target of nearby)
			{
				// Visibility precedes all treasure metadata, position, and ownership reads.
				if (reserved.has(target) || group.treasureBlocked?.[target] > now ||
					range.GetLosVisibility(target, player) !== "visible")
					continue;
				const owner = Engine.QueryInterface(target, IID_Ownership)?.GetOwner();
				const point = Engine.QueryInterface(target, IID_Position);
				if (owner !== 0 && owner !== player || !point?.IsInWorld() || !collector.CanCollect(target))
					continue;
				const destination = point.GetPosition2D();
				if (risk && !LocalScoutRisk.routeSafe(risk, destination.x, destination.y))
					continue;
				const territoryOwner = territory.GetOwner(destination.x, destination.y);
				if (territoryOwner > 0 && diplomacy.IsEnemy(territoryOwner))
					continue;
				const reach = collector.GetRange();
				// Native movement classes keep cavalry on land and ships on navigable water.
				if (!Engine.QueryInterface(entity, IID_UnitMotion).IsTargetRangeReachable(target, reach.min, reach.max))
					continue;
				const distance = (position.x - destination.x) ** 2 + (position.y - destination.y) ** 2;
				if (!best || distance < best.distance || distance === best.distance &&
					(target < best.target || target === best.target && entity < best.collector))
					best = { "target": target, "collector": entity, "distance": distance };
			}
		}
		return best;
	},
	"update": function(component, group, entities, now)
	{
		for (const key of Object.keys(group.treasureBlocked || {}))
			if (group.treasureBlocked[key] <= now)
				delete group.treasureBlocked[key];
		const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
		if (component.localExplorerSettings?.treasures === false)
		{
			this.cancel(component, group, now);
			return false;
		}
		if (group.treasure)
		{
			const state = group.treasure;
			if (!entities.includes(state.collector) ||
				range.GetLosVisibility(state.target, component.GetPlayerID()) !== "visible")
			{
				this.cancel(component, group, now);
				return false;
			}
			const owner = Engine.QueryInterface(state.target, IID_Ownership)?.GetOwner();
			if (owner !== 0 && owner !== component.GetPlayerID() ||
				!Engine.QueryInterface(state.target, IID_Treasure)?.IsAvailable())
			{
				this.cancel(component, group, now);
				return false;
			}
			if (typeof LocalScoutRisk !== "undefined")
			{
				const risk = LocalScoutRisk.context(component, entities, now);
				const point = Engine.QueryInterface(state.target, IID_Position)?.GetPosition2D();
				if (!point || !LocalScoutRisk.routeSafe(risk, point.x, point.y))
				{
					this.cancel(component, group, now);
					return false;
				}
			}
			const ai = Engine.QueryInterface(state.collector, IID_UnitAI);
			const position = Engine.QueryInterface(state.collector, IID_Position).GetPosition2D();
			if ((position.x - state.position.x) ** 2 + (position.y - state.position.y) ** 2 > 4)
			{
				state.position = position;
				state.lastProgress = now;
			}
			if (ai.IsIdle() || now - state.lastProgress > 10000 || now - state.started > 30000)
			{
				this.cancel(component, group, now, true);
				return false;
			}
			group.status = "collecting";
			return true;
		}
		if (now < (group.treasureNextScan || 0))
			return false;
		group.treasureNextScan = now + 1000;
		const choice = this.choose(component, group, entities, now);
		if (!choice)
			return false;
		for (const entity of entities)
		{
			const ai = Engine.QueryInterface(entity, IID_UnitAI);
			ai.LeaveFormation(false);
			ai.Stop(false);
		}
		const ai = Engine.QueryInterface(choice.collector, IID_UnitAI);
		const position = Engine.QueryInterface(choice.collector, IID_Position).GetPosition2D();
		group.treasure = { "target": choice.target, "collector": choice.collector,
			"position": position, "started": now, "lastProgress": now };
		group.status = "collecting";
		ai.CollectTreasure(choice.target, false);
		// A queued native Stop prevents automatic chaining to an unvalidated treasure.
		ai.Stop(true);
		return true;
	}
};
Engine.RegisterGlobal("LocalTreasures", LocalTreasures);
