/** Automatic exploration for 0 A.D. 0.28. All decisions run in the simulation. */
var LocalAutoScout = {
	"interval": 250,
	"gridStep": 24,
	"walkCommand": g_Commands.walk,
	"domain": function(entity, player)
	{
		const ownership = Engine.QueryInterface(entity, IID_Ownership);
		const identity = Engine.QueryInterface(entity, IID_Identity);
		const position = Engine.QueryInterface(entity, IID_Position);
		if (!ownership || ownership.GetOwner() !== player || !identity || !position?.IsInWorld() ||
			!Engine.QueryInterface(entity, IID_UnitAI))
			return undefined;
		const classes = identity.GetClassesList();
		if (classes.includes("Trader"))
			return undefined;
		if (classes.includes("Cavalry") && !classes.includes("Ship"))
			return "land";
		if (classes.includes("Ship") && classes.includes("ScoutShip") && !classes.includes("Cavalry"))
		{
			const passability = Engine.QueryInterface(entity, IID_UnitMotion)?.GetPassabilityClassName();
			if (passability === "ship" || passability === "ship-small")
				return "water";
		}
		return undefined;
	},
	"isCavalry": function(entity, player)
	{
		return this.domain(entity, player) === "land";
	},
	"safeWater": function(x, z, clearance, visibility, terrain, water)
	{
		// Check visibility before every depth sample, including the shoreline margin.
		// UnitMotion still owns route validation, obstructions, and disconnected water.
		for (const [dx, dz] of [[0, 0], [clearance, 0], [-clearance, 0], [0, clearance],
			[0, -clearance], [clearance, clearance], [-clearance, clearance],
			[clearance, -clearance], [-clearance, -clearance]])
			if (visibility(x + dx, z + dz) === "hidden" ||
				water.GetWaterLevel(x + dx, z + dz) - terrain.GetGroundLevel(x + dx, z + dz) < 1)
				return false;
		return true;
	},
	"chooseTarget": function(origin, size, circular, visibility, isSuitable, blocked, reserved, minimumDistance = 10, frontierMargin = 0, mode = "balanced", frontierRequired = true, preference)
	{
		const step = this.gridStep;
		const inside = (x, z) => x >= 12 && z >= 12 && x <= size - 12 && z <= size - 12 &&
			(!circular || (x - size / 2) ** 2 + (z - size / 2) ** 2 < (size / 2 - 12) ** 2);
		let best;
		let bestScore = Infinity;
		for (let x = 12; x < size - 12; x += step)
			for (let z = 12; z < size - 12; z += step)
			{
				const key = x + ":" + z;
				const distance = (x - origin.x) ** 2 + (z - origin.y) ** 2;
				// Only inspect terrain and ownership after confirming that it is explored.
				if (!inside(x, z) || blocked[key] || distance < minimumDistance ** 2 ||
					visibility(x, z) === "hidden")
					continue;
				let unknown = 0;
				// Clearance moves naval targets back from the visibility edge.
				const frontier = step + frontierMargin;
				for (const [dx, dz] of [[frontier, 0], [-frontier, 0], [0, frontier], [0, -frontier],
					[frontier, frontier], [-frontier, frontier], [frontier, -frontier], [-frontier, -frontier]])
					if (inside(x + dx, z + dz) && visibility(x + dx, z + dz) === "hidden")
						++unknown;
				if (frontierRequired && !unknown || !isSuitable(x, z))
					continue;
				const travel = mode === "distant" ? 2 * size * size - distance : distance;
				const score = travel / (1 + unknown * (mode === "nearby" ? 0 : 0.12)) +
					(reserved[key] ? size * size * 2 : 0) + (preference ? preference(x, z) * size * size * 4 : 0);
				if (score < bestScore)
				{
					best = { "x": x, "z": z, "key": key };
					bestScore = score;
				}
			}
		return best;
	},
	"claimsFrontier": function(group)
	{
		return !!group.target && !group.target.key?.startsWith("rally:") && !group.riskEscape && !group.treasure &&
			(!group.status || group.status === "exploring");
	},
	"createGroup": function(component, state = {})
	{
		component.localAutoScoutGroups ||= {};
		const id = (component.localAutoScoutGroupSequence || 0) + 1;
		component.localAutoScoutGroupSequence = id;
		component.localAutoScoutGroups[id] = Object.assign({ "blocked": {}, "lastProgress": 0 }, state);
		return id;
	},
	"members": function(component, groupId, includeRecovering = false)
	{
		return Object.keys(component.localAutoScouts || {}).map(Number).filter(entity =>
			component.localAutoScouts[entity].groupId === groupId &&
			(includeRecovering || !component.localAutoScouts[entity].recovering));
	},
	"moveGroup": function(component, entities, target)
	{
		// Ships share destinations through native group movement without land formations.
		const naval = this.domain(entities[0], component.GetPlayerID()) === "water";
		const formation = naval ? "special/formations/null" :
			entities.length > 1 ? "special/formations/column_closed" : undefined;
		this.walkCommand(component.GetPlayerID(), {
			"entities": entities, "x": target.x, "z": target.z, "queued": false, "formation": formation
		}, { "entities": entities, "cmpPlayer": component, "controlAllUnits": false, "formation": formation });
		for (const entity of entities)
		{
			const controller = Engine.QueryInterface(entity, IID_UnitAI).GetFormationController();
			if (controller)
				Engine.QueryInterface(controller, IID_UnitAI)?.SwitchToStance("passive");
		}
	},
	"stop": function(playerComponent, entity, stopMovement)
	{
		if (playerComponent.localAutoScoutCompleted)
			delete playerComponent.localAutoScoutCompleted[entity];
		const scout = playerComponent.localAutoScouts?.[entity];
		if (!scout)
			return;
		delete playerComponent.localAutoScouts[entity];
		// Ownership may have changed since activation. Do not command another player's unit.
		const owner = Engine.QueryInterface(+entity, IID_Ownership);
		const unitAI = Engine.QueryInterface(+entity, IID_UnitAI);
		if (unitAI && owner?.GetOwner() === playerComponent.GetPlayerID())
		{
			unitAI.LeaveFormation(false);
			if (stopMovement)
				unitAI.Stop(false);
			if (unitAI.GetStanceName() === "passive")
				unitAI.SwitchToStance(scout.previousStance);
		}
		const group = playerComponent.localAutoScoutGroups?.[scout.groupId];
		if (group)
		{
			if (!this.members(playerComponent, scout.groupId, true).length)
				delete playerComponent.localAutoScoutGroups[scout.groupId];
			else
				group.needsRefresh = true;
		}
		if (!Object.keys(playerComponent.localAutoScouts).length && playerComponent.localAutoScoutTimer)
		{
			Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).CancelTimer(playerComponent.localAutoScoutTimer);
			delete playerComponent.localAutoScoutTimer;
			delete playerComponent.localAutoScoutInterval;
		}
	}
};

Engine.RegisterGlobal("LocalAutoScout", LocalAutoScout);

Player.prototype.LocalAutoScoutTick = function()
{
	const player = this.GetPlayerID();
	const timer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer);
	const now = timer.GetTime();
	if (this.localAutoScoutTimer && this.localAutoScoutInterval !== LocalAutoScout.interval)
	{
		// Existing saved timers must adopt the shorter interval as well.
		timer.UpdateRepeatTime(this.localAutoScoutTimer, LocalAutoScout.interval);
		this.localAutoScoutInterval = LocalAutoScout.interval;
	}
	const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
	const terrain = Engine.QueryInterface(SYSTEM_ENTITY, IID_Terrain);
	const water = Engine.QueryInterface(SYSTEM_ENTITY, IID_WaterManager);
	const territory = Engine.QueryInterface(SYSTEM_ENTITY, IID_TerritoryManager);
	const diplomacy = QueryPlayerIDInterface(player, IID_Diplomacy);
	// Older saves may contain individual scouts without group state.
	for (const entity of Object.keys(this.localAutoScouts || {}))
	{
		if (!LocalAutoScout.domain(+entity, player) || this.GetState() !== "active")
		{
			LocalAutoScout.stop(this, entity, false);
			continue;
		}
		const scout = this.localAutoScouts[entity];
		if (!this.localAutoScoutGroups?.[scout.groupId])
		{
			const groupId = LocalAutoScout.createGroup(this, {
				"blocked": scout.blocked || {}, "target": scout.target,
				"lastProgress": scout.lastProgress || now, "lastPosition": scout.lastPosition
			});
			this.localAutoScouts[entity] = { "previousStance": scout.previousStance, "groupId": groupId };
		}
	}
	if (typeof LocalScoutRisk !== "undefined")
		LocalScoutRisk.scan(this, now);
	if (typeof LocalScoutCoordination !== "undefined")
		LocalScoutCoordination.updateCoverage(this, now);
	const reserved = { "land": {}, "water": {} };
	const reservations = {};
	const releaseReservation = groupKey => {
		const claim = reservations[groupKey];
		if (!claim)
			return;
		if (reserved[claim.domain][claim.key] > 1)
			--reserved[claim.domain][claim.key];
		else
			delete reserved[claim.domain][claim.key];
		delete reservations[groupKey];
	};
	for (const [key, group] of Object.entries(this.localAutoScoutGroups || {}))
	{
		const member = LocalAutoScout.members(this, +key)[0];
		const domain = member === undefined ? undefined : LocalAutoScout.domain(member, player);
		if (domain && LocalAutoScout.claimsFrontier(group))
		{
			reserved[domain][group.target.key] = (reserved[domain][group.target.key] || 0) + 1;
			reservations[key] = { "domain": domain, "key": group.target.key };
		}
	}

	for (const groupKey of Object.keys(this.localAutoScoutGroups || {}))
	{
		const entities = LocalAutoScout.members(this, +groupKey);
		if (!entities.length)
			continue;
		const group = this.localAutoScoutGroups[groupKey];
		const naval = LocalAutoScout.domain(entities[0], player) === "water";
		const clearance = naval ? Math.max(...entities.map(entity => {
			const motion = Engine.QueryInterface(entity, IID_UnitMotion);
			const pathfinder = Engine.QueryInterface(SYSTEM_ENTITY, IID_Pathfinder);
			return pathfinder.GetClearance(pathfinder.GetPassabilityClass(motion.GetPassabilityClassName()));
		})) : 0;
		const destinations = reserved[naval ? "water" : "land"];
		const positions = entities.map(entity => Engine.QueryInterface(entity, IID_Position).GetPosition2D());
		const position = {
			"x": positions.reduce((sum, point) => sum + point.x, 0) / positions.length,
			"y": positions.reduce((sum, point) => sum + point.y, 0) / positions.length
		};
		const unitAIs = entities.map(entity => Engine.QueryInterface(entity, IID_UnitAI));
		// Let the existing passive stance handle fleeing instead of repeatedly overriding it.
		if (unitAIs.some(unitAI => /FLEE|COMBAT/.test(unitAI.GetCurrentState())))
		{
			group.lastProgress = now;
			if (typeof LocalTreasures !== "undefined")
				LocalTreasures.cancel(this, group, now);
			group.status = "evading";
			releaseReservation(groupKey);
			continue;
		}
		if (group.riskRetryAt > now)
			continue;
		const risk = typeof LocalScoutRisk !== "undefined" ? LocalScoutRisk.context(this, entities, now) : undefined;
		const exposed = risk && LocalScoutRisk.exposed(risk);
		if (risk && (group.target && !LocalScoutRisk.routeSafe(risk, group.target.x, group.target.z) ||
			exposed && !group.riskEscape))
		{
			if (typeof LocalTreasures !== "undefined")
				LocalTreasures.cancel(this, group, now);
			for (const ai of unitAIs)
			{
				ai.LeaveFormation(false);
				ai.Stop(false);
			}
			delete group.target;
			group.needsRefresh = false;
		}
		if (!exposed && typeof LocalTreasures !== "undefined" && LocalTreasures.update(this, group, entities, now))
		{
			releaseReservation(groupKey);
			continue;
		}
		group.status = group.riskEscape ? "evading" : group.target?.key.startsWith("rally:") ? "regrouping" : "exploring";
		if (group.lastPosition &&
			(position.x - group.lastPosition.x) ** 2 + (position.y - group.lastPosition.y) ** 2 > 4)
		{
			group.lastPosition = position;
			group.lastProgress = now;
		}
		// Plan before arrival, including timer rounding to the next simulation turn.
		// Otherwise fast cavalry can finish a walk and idle before the next timer fires.
		const lookahead = (LocalAutoScout.interval + timer.GetLatestTurnLength()) / 1000;
		const fastestSpeed = Math.max(...entities.map(entity =>
			Engine.QueryInterface(entity, IID_UnitMotion)?.GetWalkSpeed() || 0));
		const radius = Math.max(10, fastestSpeed * lookahead + 2,
			entities.length > 1 ? 12 + Math.sqrt(entities.length) * 3 : 0,
			naval ? clearance * (1 + Math.sqrt(entities.length)) : 0);
		const arrived = group.target && positions.every(point =>
			(point.x - group.target.x) ** 2 + (point.y - group.target.z) ** 2 < radius ** 2);
		if (group.target && group.needsRefresh)
		{
			LocalAutoScout.moveGroup(this, entities, group.target);
			group.needsRefresh = false;
			group.lastProgress = now;
		}
		if (group.target && !arrived && !unitAIs.every(unitAI => unitAI.IsIdle()) &&
			now - group.lastProgress < 10000)
			continue;
		if (group.target)
		{
			group.blocked[group.target.key] = now + 60000;
		}
		releaseReservation(groupKey);
		for (const key of Object.keys(group.blocked))
			if (group.blocked[key] <= now)
				delete group.blocked[key];
		// Regroup widely separated selections before choosing an exploration destination.
		const anchor = positions[0];
		if (!exposed && (!risk || LocalScoutRisk.routeSafe(risk, anchor.x, anchor.y)) &&
			positions.some(point => (point.x - anchor.x) ** 2 + (point.y - anchor.y) ** 2 > 45 ** 2))
		{
			group.status = "regrouping";
			group.target = { "x": anchor.x, "z": anchor.y, "key": "rally:" + groupKey };
			group.lastProgress = now;
			group.lastPosition = position;
			LocalAutoScout.moveGroup(this, entities, group.target);
			continue;
		}
		const visibility = (x, z) => range.GetLosVisibilityPosition(x, z, player);
		const preference = !exposed && typeof LocalScoutCoordination !== "undefined" ?
			LocalScoutCoordination.preference(this, +groupKey, entities, now) : undefined;
		const target = LocalAutoScout.chooseTarget(position, terrain.GetMapSize(), range.GetLosCircular(),
			visibility, (x, z) =>
				(naval ? LocalAutoScout.safeWater(x, z, clearance, visibility, terrain, water) :
					terrain.GetGroundLevel(x, z) > water.GetWaterLevel(x, z)) &&
				(territory.GetOwner(x, z) === 0 || !diplomacy.IsEnemy(territory.GetOwner(x, z))) &&
				(!risk || LocalScoutRisk.routeSafe(risk, x, z)),
			group.blocked, exposed ? {} : destinations, naval ? radius + 4 : 10, clearance, exposed ? "nearby" : group.mode || "balanced", !exposed, preference);
		if (!target)
		{
			// Danger may expire or move. Retain automation while no safe route is known.
			if (risk?.zones.length)
			{
				group.status = "risk-blocked";
				group.riskRetryAt = now + 1000;
			}
			else if (!Object.keys(group.blocked).length)
				for (const entity of entities)
					{
						LocalAutoScout.stop(this, entity, true);
						this.localAutoScoutCompleted ||= {};
						this.localAutoScoutCompleted[entity] = true;
					}
			if (group.status !== "risk-blocked")
				group.status = "blocked";
			group.target = undefined;
			continue;
		}
		group.riskEscape = !!exposed;
		group.status = exposed ? "evading" : "exploring";
		group.target = target;
		group.lastPosition = position;
		group.lastProgress = now;
		if (!exposed)
		{
			destinations[target.key] = (destinations[target.key] || 0) + 1;
			reservations[groupKey] = { "domain": naval ? "water" : "land", "key": target.key };
		}
		LocalAutoScout.moveGroup(this, entities, target);
	}
};

g_Commands["local-auto-scout"] = function(player, command, data)
{
	const component = data.cmpPlayer;
	const entities = [...new Set(data.entities || [])].filter(entity => LocalAutoScout.domain(entity, player));
	if (!entities.length)
		return;
	component.localAutoScouts ||= {};
	const disable = entities.every(entity => component.localAutoScouts[entity]);
	// One activation creates independent land and water squads, using the same player timer.
	for (const entity of entities)
		LocalAutoScout.stop(component, entity, true);
	const groups = {};
	for (const entity of entities)
	{
		if (!disable)
		{
			const domain = LocalAutoScout.domain(entity, player);
			const groupId = groups[domain] ||= LocalAutoScout.createGroup(component, {
				"mode": component.localExplorerSettings?.mode || "balanced", "status": "exploring"
			});
			if (component.localAutoScoutCompleted)
				delete component.localAutoScoutCompleted[entity];
			const unitAI = Engine.QueryInterface(entity, IID_UnitAI);
			component.localAutoScouts[entity] = {
				"previousStance": unitAI.GetStanceName(),
				"groupId": groupId
			};
			unitAI.LeaveFormation(false);
			unitAI.Stop(false);
			unitAI.SwitchToStance("passive");
		}
	}
	if (Object.keys(component.localAutoScouts).length && !component.localAutoScoutTimer)
	{
		component.localAutoScoutTimer = Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).SetInterval(
			component.entity, IID_Player, "LocalAutoScoutTick", 250, LocalAutoScout.interval, null);
		component.localAutoScoutInterval = LocalAutoScout.interval;
	}
};

// Every manual entity order takes precedence, including queued orders and the Stop button.
for (const type of Object.keys(g_Commands))
	if (type !== "local-auto-scout")
	{
		const original = g_Commands[type];
		g_Commands[type] = function(player, command, data)
		{
			for (const entity of data.entities || [])
				LocalAutoScout.stop(data.cmpPlayer, entity, false);
			return original(player, command, data);
		};
	}

GuiInterface.prototype.GetLocalAutoScoutState = function(player, entities)
{
	const component = QueryPlayerIDInterface(player);
	if (!component || !Array.isArray(entities))
		return [];
	return entities.slice(0, 256).filter(entity =>
		LocalAutoScout.domain(entity, player) && component.localAutoScouts?.[entity]);
};
GuiInterface.prototype.exposedFunctions.GetLocalAutoScoutState = 1;
