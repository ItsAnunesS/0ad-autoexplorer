<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/header.svg?v=3a125a69ab33" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/download.svg?v=b570aa88400f" width="180" alt="下载"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/guide.svg?v=9c57c622bbbb" width="180" alt="阅读指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/issues.svg?v=e34010fa4be4" width="180" alt="报告问题"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/contribute.svg?v=ef4c4bac21c0" width="180" alt="贡献"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cn.svg" width="34" height="26" alt="简体中文" title="简体中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="语言">🌐</a></p>

<!-- presentation:end -->

# 开发

使用 Node.js 24 和 Python 3。首选 Docker 进行可重复的本地检查。该 mod 没有 npm 运行时依赖项；发布工具是固定的开发依赖项。

## 架构

| 路径 | 责任 |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | 指挥可见性、符合条件的骑兵和侦察舰选择以及本地化工具提示 |
| `mod/simulation/components/zz_local_autoscout.js` | 确定性路由、分组、取消和可信 GUI 状态查询 |
| `mod/l10n/` | 原生 gettext 目录和模板 |
| `updater/` | 可选的外部 Flatpak 启动器更新程序 |
| `tests/` | 单元、打包、更新程序、本地化和 Wiki 检查；一次性发动机探头 |
| `docs/wiki/` | 审查了 Wiki 页面源，包括所有受支持的语言环境版本 |

重用本机运动 API。骑兵使用本土阵型；船舶使用零阵型和本地分布式群体运动。将混合选择划分为独立的陆地和海军组。使用每个船舶移动等级间隙和已知目的地至少一米水的样本；切勿检查隐藏的海岸线样本。本机寻路验证实际路线。保留一个共享玩家计时器并保留已保存的骑兵状态。

 保持路由确定性、状态可序列化和处理有界。不要检查隐藏地形、向外国单位发出命令或引入下载的主机代码执行。

## 必要的检查

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

模拟更改还需要真实的 0 A.D. 0.28.0 测试（如果可用）。 `tests/naval-probe.js`在`scenarios/treasure_islands`上运行三艘实际的侦察船，检查水中目标、凝聚力、探索进度、与骑兵的分离、捕鱼订单不变以及部分手动取消。在一次性测试模块中的运行时组件之后加载它，并使用隔离的 XDG 配置文件；切勿将探针安装到生产模组中。不得运输一次性探头。更改本机本地化集成时运行本地化探测。记录哪些通过，哪些无法运行。

## 每次代码更改

为更改的行为或合同添加有意义的自动化测试，包括修复的回归覆盖率。在同一更改中更新受影响的现有文档和相关英文维基页面。也更新每个受支持的语言环境中的翻译版本。此要求也适用于内部变更：记录相关合同、约束或验证程序。代码审查必须包括测试、现有文档和 Wiki 更新。 Wiki 区域设置清单必须与游戏目录匹配；测试还检查技术示例和语言导航。

主存储库存储 Wiki 资源以供审阅。在稳定的更改达到 `master` 后，维护人员将这些页面发布到 Wiki 的单独 Git 存储库并验证实时页面。不要将纯源代码编辑视为完整的 Wiki 出版物。发布流程见[CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## 发布

`master` 稳定，`dev` 集成。留在当前的分支机构，除非分支机构变更获得授权。使用 Conventional Commits。 `master` 上成功的 CI 使用release-it 来确定版本、更新元数据和变更日志、创建标签并发布资产。不要手动更改发布版本或标签。仅文档提交不需要游戏发布。

请参阅[存储库说明](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) 和[贡献指南](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## 恢复和发现合约

`mod/simulation/components/zz_local_recovery.js` 包装本机运行状况通知并验证同步设置命令。 AI 玩家在他们自己的设置命令启用恢复之前不会受到影响。当存在未决或正在恢复的单位时，恢复使用单独的共享 500 毫秒玩家计时器，每回合最多有 32 个新候选者。兼容的自身治疗师按实体 ID 排序，以确定距离关系。保存的本机订单队列是深拷贝；所有权、死亡、驻守、手动取消和编队离开必须保持控制边界。完全治愈的单位仍然有资格完成恢复，即使本地健康状况报告它们无法治愈。

`mod/gui/options/zz_local_autoexplorer_options.js` 在本机选项被冻结之前附加一个类别。 `mod/gui/session/zz_local_recovery.js` 通过网络命令同步首选项，添加模式和恢复状态 UI，并翻译完整消息。模拟代码绝不能直接读取本地首选项。重放回放不会发布首选项命令。

`mod/simulation/components/zz_local_scout_notifications.js` 查询附近的身份，但在检查实体元数据之前检查实际可见性。资源单元和通知限制是可序列化的玩家状态。发现是提供信息的，不能驱动隐藏状态路由。 `tests/recovery.test.cjs` 涵盖恢复、恢复、手动优先级、验证、序列化、模式和发现隐私。 `tests/recovery-probe.js` 在隔离的配置文件中检查 `random/mainland` 上的真实治疗者撤退、本地治疗和自动订单恢复。让探针远离发布档案。

## 宝藏绕路

`mod/simulation/components/zz_local_treasures.js` 重复使用共享侦察计时器和本地宝藏集合。空间查询返回附近的宝藏ID；当前可见性必须先于所有目标组件读取。本地收集器兼容性、移动可达性、中立或自有所有权以及已知领土限制了候选者。实体 ID 确定性地打破了距离联系。每组预留可防止重复分配自己的任务，而无需合并陆地和水上小队。

宝藏状态和有界重试期限是普通的可序列化组字段。收集后对本地停止进行排队，以防止游戏默认的附近宝藏链接绕过经过验证的选择。取消绝不能阻止手动控制的、外来的、愈合的或逃跑的收集器。匹配的 GUI 设置是同步命令和旧设置，没有宝藏标志，保持收集启用。

`tests/treasures.test.cjs` 涵盖选择、隐私、可达性、小队协调、保留、中断、重试和保存状态。 `tests/treasure-probe.js` 在 `scenarios/treasure_islands` 上以隔离配置文件运行，检查两艘骑兵和两艘侦察船，收集金属、漂浮货物和沉船，验证本地奖励，并确认恢复探索。切勿运送探针。

## 观察到的危险和路线评估

`mod/simulation/components/zz_local_scout_risk.js` 包装本机运行状况更改，而无需读取攻击者实体。只有活跃的探险家才会记录他们自己的伤害位置。普通玩家记录使用特定于域的 32 米单元、模拟到期时间、64 条记录限制和确定性驱逐。设置是经过验证的同步命令；没有风险字段的旧设置会收到记录的默认值。

共享探索计时器每秒刷新一次可见威胁快照。原生空间查询覆盖活跃探索者周围 192 米；实际可见性必须先于所有敌方组件读取。敌人所有权、生命值、支持的破坏性攻击、本机攻击兼容性、范围和足迹定义每个域最多 64 个圆圈。不要查询隐藏的攻击者位置或跟踪迷雾的敌人。风险快照和内存必须能够在序列化后幸存下来。

纯圆形和线段测试验证了每个小队成员提出的直线走廊。已在圈内时允许向外逃逸；不安全的目的地仍然被排除在外。暴露的小队可以选择一个已探索的中间逃生点，而不需要边界。被阻止的小队保留自动化并每秒重试一次。宝藏选择、主动收集和重组必须使用相同的路线检查，同时保留手动、治疗和本地躲避优先级。本机寻路可能会绕过障碍物；这是航路点过滤而不是替代探路者。

`tests/risk.test.cjs` 涵盖可见性边界、所有权、攻击兼容性、足迹、路线交叉、逃逸、等待、到期、状态限制、序列化和宝藏中断。 `tests/risk-probe.js` 在 `random/mainland` 上以隔离的 0 A.D. 0.28.0 配置文件运行。它使用两个骑兵和一个实际的敌方防御塔，检查本地检测、安全小队目的地或等待、损坏记忆、过期和部分手动取消。切勿运送探针。

## 补充航线合同

`mod/simulation/components/zz_local_scout_coordination.js` 从其他所属小队的活跃边境目的地和当前位置构建瞬态每个域的路线偏好。治疗、躲避、重整、宝藏、封锁、无效、外籍成员不得持有实时边境主张。土地和水域的确切目的地预订是独立计算的。当一支小队重新计划时，重复的预订不得丢失。

共享探索计时器每秒将实际侦察位置采样一次，放入特定组的 48 米单元格中。玩家状态最多包含 256 个普通覆盖记录、确定性到期和驱逐以及下一个采样时间。保留保存的状态；没有协调字段的旧设置使用记录的默认值。禁用协调会清除覆盖范围及其样本截止日期。

边境规划人员仅在可见性、地形、所有权、阻塞路径和风险检查后进行协调。实时进球和路线压力比最近的覆盖压力更大。直线走廊在修剪前 32 米后进行比较。偏好永远不会使唯一安全的候选人失去资格。逃生路线绕过协调。仅重新计算新目的地的偏好，无需引入额外的计时器或覆盖主动运动。

`tests/coordination.test.cjs` 涵盖分离、穿越走廊、所有权、域隔离、观察覆盖、到期、序列化、有界状态、暂停声明、手动取消、有限替代方案和禁用设置。 `tests/coordination-probe.js` 在 `scenarios/treasure_islands` 上以隔离的 0 A.D. 0.28.0 配置文件运行。它启动两个陆地和两个海军小队，检查不同的组状态、单独的目的地区域、勘探进度、覆盖范围和手动索赔发布。切勿运送探针。

<!-- documentation-tooling:start -->

## 文档设计

文档视觉效果和翻译后的 READMEs 是根据区域设置清单、本地化副本和 Wiki 内容生成的。编辑这些源后运行文档生成器；验证拒绝过时的输出。更改卡片文本或导航时查看每种语言。

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
