<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/header.svg?v=3a125a69ab33" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/download.svg?v=b570aa88400f" width="180" alt="下载"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/guide.svg?v=9c57c622bbbb" width="180" alt="阅读指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/issues.svg?v=e34010fa4be4" width="180" alt="报告问题"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/contribute.svg?v=ef4c4bac21c0" width="180" alt="贡献"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cn.svg" width="34" height="26" alt="简体中文" title="简体中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="语言">🌐</a></p>

<!-- presentation:end -->

# 安装

使用**0 A.D. 0.28.0**。发布固定这个确切的游戏依赖项；不要编辑依赖项来绕过兼容性检查。

1. 从[最新版本](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest)下载`.pyromod`软件包。
2、用0 A.D.打开安装包。
3. 在模组管理器中，启用 **0 A.D. Empires Ascendant**，然后启用 **Auto Explorer**。
4.保存配置并重新启动游戏。
5. 开始单人比赛，选择拥有的骑兵或侦察船，然后寻找**自动**命令。标签和工具提示遵循游戏语言。

侦察船可在村庄阶段的码头使用；它们的具体名称取决于文明。其他舰船类别不接受自动探索。

## 手动安装

将包解压到您的用户 mods 目录下的 `local-autoscout` 中。该文件夹必须直接包含 `mod.json`，而不包含其他嵌套文件夹。

| 平台 | 典型目录 |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| 窗户 | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

自定义 XDG 路径和便携式安装可能有所不同。请勿将文件复制到游戏的系统安装中。在更换已安装的模组之前保存您的比赛并关闭游戏。

要禁用该模组，请在模组管理器中取消选择 Auto Explorer 并保存并重新启动。使用该模组创建的保存和重播应在启用兼容版本的情况下打开。

下一页：[使用方法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh) 或[自动更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh)。
