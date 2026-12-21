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
