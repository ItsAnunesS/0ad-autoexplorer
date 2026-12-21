<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/header.svg?v=3a125a69ab33" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/download.svg?v=b570aa88400f" width="180" alt="下载"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/guide.svg?v=9c57c622bbbb" width="180" alt="阅读指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/issues.svg?v=e34010fa4be4" width="180" alt="报告问题"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/contribute.svg?v=ef4c4bac21c0" width="180" alt="贡献"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cn.svg" width="34" height="26" alt="简体中文" title="简体中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="语言">🌐</a></p>

<!-- presentation:end -->

> 初始自动翻译。仍然需要流利的演讲者进行审阅。

# 自动更新

可选的外部更新程序支持 **Linux Flatpak** (`com.play0ad.zeroad`) 和 Python 3。其他安装可以手动使用 `.pyromod` 包。首先使用[安装](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-zh)安装模组。

## 启用启动器集成

从[最新版本](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest)下载`autoexplorer-updater.py`并运行：

```sh
python3 autoexplorer-updater.py --install-launcher
```

常规 0 A.D. 桌面条目在开始游戏之前检查稳定版本。直接 `flatpak run` 命令绕过此启动器。未安装任何服务或计划任务。

## 检查和恢复

更新程序检查已安装的游戏版本、发布校验和、存档路径和元数据。它会在激活前备份旧模组，并在激活失败时恢复旧模组。它会在游戏实例运行时推迟更新，包括游戏在下载过程中启动时。离线启动会保留已安装的模组并仍然启动游戏。

它不会安装预发行版、降级版本、替换开发签出或自动更新主机更新程序代码。 HTTPS 和存储库所有权提供了信任边界；校验和检测损坏的下载。

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

备份：`~/.local/share/0ad-autoexplorer/backups/`。

## 升级旧的更新程序

v0.2.0 更新程序拒绝包含 `l10n/` 的软件包并保留当前 mod。下载当前更新程序资产并再次运行 `--install-launcher`。更新程序有意从不执行下载的主机代码来替换自身。

## 恢复原来的启动器

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

这将恢复之前的桌面条目并且不会卸载该模组。有关更新失败的信息，请参阅[疑难解答](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh)。
