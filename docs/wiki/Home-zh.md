<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/hero.svg?v=439ebcf64690" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/download.svg?v=b570aa88400f" width="180" alt="下载"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/guide.svg?v=9c57c622bbbb" width="180" alt="阅读指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/issues.svg?v=e34010fa4be4" width="180" alt="报告问题"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/contribute.svg?v=ef4c4bac21c0" width="180" alt="贡献"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cn.svg" width="34" height="26" alt="简体中文" title="简体中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="语言">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/scout.svg?v=0758d019f30e" width="270" alt="独自探索"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/squad.svg?v=c2aafec6166b" width="270" alt="结伴前进"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/control.svg?v=5fa6db42c39e" width="270" alt="由你掌控"></a>
</p>

<!-- presentation:end -->

# Auto Explorer 维基

Auto Explorer 在 **0 A.D. 0.28.0** 中添加了对所属骑兵和侦察舰的自动探索。派遣一名侦察兵或选择几名侦察兵一起探索。这个独立的社区模组已获得麻省理工学院的许可。

## 从这里开始

| 文档 | 用途 |
| --- | --- |
| [安装](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-zh) | 安装 mod 并启用其依赖项。 |
| [使用方法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh) | 单独探索，使用小队，并恢复手动控制。 |
| [自动更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh) | 可选的 Linux Flatpak 启动器集成。 |
| [疑难解答](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh) | 缺少命令、不兼容的模组以及中断的探索。 |
| [本地化](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-zh) | 游戏翻译和翻译的维基页面。 |
| [开发](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh) | 架构、测试、贡献和发布。 |

## 支持的行为

只有拥有 `Ship` 和 `ScoutShip` 级别的骑兵和舰船才能探索。贸易商船、渔船、贸易船、其他军舰和外国单位不包括在内。混合选择会创建单独的陆地和海军小队，并让不合格的单位继续执行现有任务。手动命令只会取消其接收者的探索。

陆地小队使用游戏中的封闭纵队阵型。海军小队通过本地船只移动共享目的地，并等待或重新集结以保持在一起。侦察兵沿着已经探索过的地形边界前进，而不会透露隐藏的信息。船舶的目标水域至少为一米深，且已探索过海岸线边缘，包括可进入的海洋、河流和湖泊。原生寻路处理路线和障碍物；将重试被阻止的目的地。拥有可治愈的部队和村民可以在生命值 30% 时自动撤退到最近的兼容自身治疗师，并在生命值 85% 时恢复之前的任务。限制和功能都是可配置的。探索者在恢复期间暂停探索，然后重新加入他们的小队。三种路由模式、选择状态和可见的发现通知有助于管理侦察。多人游戏尚未验证，需要匹配的模组。

为活跃的探索者启用自动宝藏收集。一名小队成员收集附近可见的箱子、货物和本地运动可以到达的沉船宝藏，然后重新加入探索。在 AutoExplorer 选项中禁用收集。装饰性残骸和普通资源矿藏都不是宝藏。

伤害记忆和可见的敌人风险评估帮助探险者避开危险区域和宝藏弯路。两者都可以在 AutoExplorer 选项中进行配置。如果不存在安全的已知目的地，小队将等待并重试，而不是结束探索。

互补的路线有助于不同的小队覆盖不同的区域。陆地和水上小队利用当前目的地、路线走廊和最近观察到的活动进行独立协调。默认启用协调，具有可配置的分离和覆盖内存；狭窄的通道和有限的安全边界仍然可以共享。

## 文档语言

英语是默认且规范的文档。语言选择器提供了相同的 7 个美式英语文档主题以及该 mod 支持的所有 27 种翻译语言环境，包括英式英语。 Wiki 版本使用 `docs/wiki-locales.json` 中的区域设置列表，并根据实际的 mod 目录进行检查。页面不会根据您的 GitHub 或游戏语言自动切换。

新的翻译版本是通过自动翻译生成的，需要由流利的演讲者进行审阅。覆盖范围和导航检查并不能证明语言的准确性。

[发布](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [源代码](https://github.com/ItsAnunesS/0ad-autoexplorer) | [报告问题](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
