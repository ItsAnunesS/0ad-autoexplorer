<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/header.svg?v=3a125a69ab33" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/download.svg?v=b570aa88400f" width="180" alt="下载"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/guide.svg?v=9c57c622bbbb" width="180" alt="阅读指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/issues.svg?v=e34010fa4be4" width="180" alt="报告问题"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/contribute.svg?v=ef4c4bac21c0" width="180" alt="贡献"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cn.svg" width="34" height="26" alt="简体中文" title="简体中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="语言">🌐</a></p>

<!-- presentation:end -->

# 用法

## 一名侦察兵

选择一支拥有的骑兵部队或侦察船，然后单击 **自动**。工具提示为 **自动探索**。骑兵探索陆地；侦察船探索水域。其他船舶类别不包括在内。侦察兵使用被动姿态，当探索停止时，他们之前的姿态会恢复。

## 一个小队

选择几个符合条件的单位并单击一次**自动**。工具提示为 **编队自动探索**。当选择两种类型时，一次激活会创建一个骑兵小队和一个单独的海军小队。每个小队都有自己的目的地，在分散时重新集结，并等待其成员。

骑兵采用游戏中的封闭纵队阵型。船只无法使用陆地编队，因此海军小队使用本土舰船群向共同目的地移动。单独的激活会创建独立的小队。步兵、平民、骑兵商人、渔船、贸易船、其他军舰和外国部队保留其现有任务。

## 停止或重定向

当所选的符合条件的单位已经在探索时，再次单击 **自动**。工具提示变为 **停止自动探索**。普通的手动命令也会取消接收者的探索。指挥一名成员将使该小队的其余成员和其他小队保持活跃。

## 限制

该模组永远不会揭示隐藏的地形或读取隐藏的水深或敌人的所有权。海军目的地需要至少一米的水深以及与船舶移动间隙相匹配的已探明的边缘。海洋、可通达的河流和湖泊符合条件；这是水过滤器，而不是盐水探测器。船只从不探索陆地，骑兵从不探索水域。

本机寻路处理海岸线、障碍物和连接的路线。无法到达的目的地将被暂时阻止，并尝试另一个目标。该模组不会自动登船、卸货、捕鱼或交易，保证完全覆盖，或保证侦察兵的生存。侦察船可能已经载有乘客；探索不会改变他们。

如果侦察器意外停止，请参阅[故障排除](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh)。

## 自动恢复

打开本机游戏选项并选择 AutoExplorer 类别。默认情况下，为拥有的可治愈部队和村民（包括不进行探索的单位）启用恢复。生命值或低于 30% 时，单位会跑向最近的兼容治疗者并在治疗范围内等待。治疗者保持其正常行为；该模组永远不会偷走友方治疗师或取代治疗师的手动命令。

当生命值达到 85% 时，该单位将恢复其保存的命令队列，例如聚集、建筑、移动或战斗。一名探险家重新加入了原来的小队。更改这两个百分比或禁用选项中的恢复。恢复限制必须超过撤退限制；无效组合使用30%和85%。

当伤害发生时，如果没有治疗者，该单位将保持当前的命令。如果它的治疗者在撤退开始后消失了，它就会寻找另一个治疗者；如果没有剩余，它会等待，直到有可用的或您手动下订单。手动命令会取消恢复并优先执行十秒。恢复对损坏事件做出反应并启用该功能；它不会持续扫描闲置的军队。本机寻路仍然决定是否可以到达治疗者。康复并不能保证生存。

## 探索模式和状态

模式按钮使整个选定的活跃小队循环通过这些模式。选择一名小队成员会改变该小队；单独的陆地和海军小队仍然分开。选项类别设置新小队的默认值。

| 模式 | 路由偏好 |
| --- | --- |
| 平衡 | 附近的边界受到周围未探索空间的影响。 |
| 附近 | 最接近的已知边界首先覆盖周围区域。 |
| 长途 | 更远的已知边界可以更快地扩大侦察范围。 |

模式会改变目的地偏好，而不是移动速度、能见度或地形资格。骑兵仍然留在陆地上，而侦察船则留在水上。 自动 工具提示报告探索、重组、躲避危险、等待另一条路线或没有可到达的边界。治疗图标报告所选恢复单位的撤退、恢复健康或等待治疗者的情况。

## 发现通知

活跃的探险家可以在本地聊天中报告食物、鱼类、木材、石头、金属和可见的敌人市政中心以及地图坐标。在 AutoExplorer 选项中禁用这些通知。只有当前在探索者视野内可见的实体才有资格；不检查雾化和隐藏的实体。通知是玩家本地的，而不是发送给对手的消息。

第一次扫描建立基线。随后的扫描每两模拟秒运行一次，合并 128 米网格单元内的同类资源，优先考虑敌方中心，每 15 秒最多发出一个通知。冷却期间的发现会合并，不会出现延迟的洪水。该记录上限为每位玩家 1,024 个区域。通知意味着活跃探索者的第一次观察，不一定是玩家以前从未见过的资源。

## 宝藏收集

活跃的探险家会自动收集附近可见的宝藏，包括资源箱、漂浮货物和可收藏的沉船。默认情况下启用此功能，可以在 AutoExplorer 选项中禁用它。物品必须具有原生宝藏成分；装饰性残骸、矿山、森林和普通可采集资源不符合条件。

一名符合条件的成员收集，而小队的其他成员则等待。最近可到达的宝藏和收藏家被一起选择，并具有确定性的实体 ID 关系。骑兵和海军小队保持不同的目标并储备宝藏，以避免派遣多个自己的小队获得相同的奖励。收集使用游戏的原生能力、时间和奖励。模组不直接创建任何资源。

只有当前在探险家视野内（最多 64 米）可见的中立或自己的宝藏才有资格。敌方领土不包括在内。本地移动可达性使骑兵可以在陆地上行驶，而船只可以在通航水域上行驶，包括在可达时从大型沉船边缘收集。在目标元数据之前检查可见性。 AUTO 工具提示显示收集状态。

在收集、捕获或消失目标或取消目标后，小队将恢复侦察并在需要时重新集结。手动命令、治疗者恢复和原生躲避优先。禁用收集可以结束主动绕行。使用现有的探索计时器，每个活跃小队每模拟每秒运行一次搜索。停滞的绕行在十秒后没有进展或总共三十秒后被放弃；失败的目标在重试之前等待 60 秒，每个小队最多有 128 次重试条目。

## 危险记忆和可见威胁

打开 AutoExplorer 选项来配置两个独立的防护措施。两者均默认启用。损坏记忆记录了活跃探险者受伤的位置，即使攻击者处于隐藏状态；它永远找不到那个攻击者。陆地和水的记忆是分开的。新的伤害会刷新该区域。禁用内存会清除其记录。

| 设置 | 默认 | 允许值 |
| --- | --- | --- |
| 伤害记忆持续时间 | 120 秒 | 15 至 600 秒 |
| 损伤区域半径 | 48 米 | 16 至 128 米 |
| 额外的敌人攻击范围余量 | 24米 | 8 至 64 米 |

可见风险评估考虑了可能损害该探险家的敌方单位和武装结构，包括单个士兵、团体、塔楼和堡垒。仅捕获和仅屠杀的能力不算在内。回避半径包括武器射程、单位和结构尺寸以及配置的余量。每模拟一秒就会重新评估移动或新隐藏的威胁；隐藏的敌人阵地永远不会被跟踪。

探险家拒绝跨越危险圈的目的地和直线航点段。如果已经暴露，小队首先寻找通往探索地形的向外路线。如果没有可用的安全已知路线，AUTO 工具提示会报告它正在等待更安全的路线。探索保持启用状态，并在威胁移动或记忆过期时每秒重试一次。宝藏绕行和重组使用相同的风险检查。

手动命令和治疗者恢复保留优先级及其原生移动行为。这些保障措施适用于探索，而不是您手动发出的命令或治疗者撤退路线。如果狭窄的通道仍然被堵塞，请更改阈值或禁用任一防护措施。改变记忆时长会影响新的损坏记录；半径也适用于现有记录。

风险检查使用活动探索者 192 米内当前可见的敌人，每个移动域最多 64 个威胁区域，以及每个玩家最多 64 个记住的伤害区域。损坏位置合并在 32 米的单元格中。这些检查是针对航路点选择的保守启发式方法。本机寻路仍然可以处理地形和障碍物，并且可能会弯曲路线；这些检查不能保证生存或预测看不见的增援。
