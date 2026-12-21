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
