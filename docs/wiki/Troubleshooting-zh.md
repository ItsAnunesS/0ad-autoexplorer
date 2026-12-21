<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/header.svg?v=3a125a69ab33" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/download.svg?v=b570aa88400f" width="180" alt="下载"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/guide.svg?v=9c57c622bbbb" width="180" alt="阅读指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/issues.svg?v=e34010fa4be4" width="180" alt="报告问题"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/contribute.svg?v=ef4c4bac21c0" width="180" alt="贡献"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cn.svg" width="34" height="26" alt="简体中文" title="简体中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="语言">🌐</a></p>

<!-- presentation:end -->

# 故障排除

## 缺少 自动 按钮

检查基础游戏后 Auto Explorer 是否已启用，重新启动，然后选择拥有的骑兵或侦察船。其他船只、贸易商和非骑兵陆地单位不包括在内。当符合条件的侦察兵出现时，混合选择会显示命令。徽章可能会被翻译成您的游戏语言。

## 不兼容或缺少模组

使用 0 A.D. 0.28.0。同时启用基础游戏和 Auto Explorer。对于手动安装，请确认 `local-autoscout/mod.json` 直接存在于您的用户 mods 目录下。下载匹配的版本，而不是更改其依赖项元数据。

## 侦察兵暂停或停止

小队可以等待重新组合、阻塞的成员或路线。手动订单会取消其接收者的探索。全面探索或缺乏可到达的目的地可能会阻止它。骑兵不能渡水。侦察船需要足够深的水，并在目标附近有探索的边缘，并且不能穿越不相连的海洋或湖泊之间的陆地。海军小队也可能会等待速度较慢的成员。有关预期行为，请参阅[用法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh)。

如果尽管可进入的未探索土地且没有手动命令，但探索反复停止，请报告地图、游戏和模组版本、选定的单位、复制步骤和相关日志。不要假设每次停止都有相同的原因。

## 更新程序跳过版本

保存后关闭游戏，然后运行`--check`或`--update`。检查连接和游戏兼容性。 v0.2.0 主机更新程序需要手动重新安装才能接受翻译目录。失败的更新会保留已安装的模组。请参阅[自动更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh)。

## 鼠标位置或图形问题

此 mod 不配置显示缩放、窗口模式、驱动程序或 GPU 选择。这些问题需要单独的游戏和桌面诊断。报告您的平台、游戏版本、显示模式、分辨率、缩放比例，以及禁用 Auto Explorer 时是否也会出现该问题。不要将替换图形设置作为模组故障排除的快捷方式。

## 日志和支持

在标准 Linux Flatpak 配置文件上，日志通常位于 `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` 下。自定义路径可能有所不同。在共享日志之前查看日志并删除个人数据。使用[问题模板](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) 获得可重现的报告。

## 受伤单位不会撤退或恢复

检查自动探索器选项、生命值阈值以及自己的治疗者是否可以治疗该单位。手动命令抑制撤退十秒。如果没有兼容的治疗师，康复就不会开始。它使用本机运行和寻路，因此无法到达或忙碌的治疗者可能会延迟治疗。如果所有治疗者在恢复过程中消失，则该单位会等待；下令立即接管。仅在配置的恢复阈值之后才恢复保存的工作。禁用恢复会恢复保存的任务。

## 太多的通知或意想不到的探索路线

禁用发现通知或在 AutoExplorer 选项中选择不同的默认模式。模式命令一起改变一个活跃的小队；它的工具提示显示当前的首选项。长距离路由有利于更远的已知边界，并且不能跨越禁区或泄露隐藏信息。

## 不收集箱子或残骸

在 AutoExplorer 选项中启用自动宝藏收集并激活探索。只有真正的本土珍宝才有资格；装饰性沉船或普通资源矿藏无法通过这种方式收集。目标当前必须是可见的、中立的或拥有的、在搜索半径内、在敌方领土之外，并且可由该探险家的本地移动类别到达。横跨水面的箱子需要一个可触及的海军收集器；骑兵无法渡海。

恢复健康或躲避危险的单位不会收集。另一个自己的小队可能已经预订了目标。停滞的路径超时并等待六十秒然后重试。竞争的玩家可能会先收集到相同的宝藏；本机奖励处理可防止重复奖励。

## 探险家正在等待更安全的路线

检查附近可见的武装敌人或最近的探险家损坏。小队在等待期间保持启用状态，并在威胁移动、隐藏或记住的区域过期后重试。宝箱可以到达，但由于其路线穿越危险而被拒绝。本机手动命令始终立即进行控制。

自动探索器选项独立禁用伤害记忆和可见敌人回避。内存默认120秒48米；可见敌人的武器射程加上足迹间隙有 24 米的距离。如果需要，对于狭窄的通道可以降低这些值。禁用内存会清除其记录。恢复治疗者保持优先权，并且不会因这些探索保障措施而改变路线。

## 小队仍然共享一条路线或区域

创建单独的探索激活；每个移动域一起激活的单位属于同一小队。陆、水两队分别协调。如果您想要更强的区域分离，请增加 AutoExplorer 选项中所需的分离或覆盖内存。

该功能更喜欢互补的目的地和走廊，而不保留专属领土。狭窄的通道、有限的安全边界、本地寻路和安全逃生仍然可以重叠。移动小队在选择下一个目的地时采用更新的偏好。暂停的小队发布实时声明，而已观察到的位置仍保留在覆盖内存中直至过期。禁用互补路由会清除该内存并恢复以前的路由首选项。
