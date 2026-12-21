<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/header.svg?v=1040daba9849" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg?v=a70bcad88c73" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg?v=c2343e769f66" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg?v=047cacf92f56" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg?v=dc07b450666a" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="語言">🌐</a></p>

<!-- presentation:end -->

> 初始自動翻譯。仍需要流利的演講者進行審查。

# 自動更新

可選的外部更新程式支援 **Linux Flatpak** (`com.play0ad.zeroad`) 和 Python 3。其他安裝可以手動使用 `.pyromod` 套件。首先使用[安裝](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-zh-TW)安裝模組。

## 啟用啟動器集成

從[最新版本](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest)下載`autoexplorer-updater.py`並運行：

```sh
python3 autoexplorer-updater.py --install-launcher
```

常規 0 A.D. 桌面條目在開始遊戲之前檢查穩定版本。直接 `flatpak run` 指令繞過此啟動器。未安裝任何服務或排程任務。

## 檢查和恢復

更新程式檢查已安裝的遊戲版本、發布校驗和、存檔路徑和元資料。它會在啟動前備份舊模組，並在啟動失敗時還原舊模組。它會在遊戲實例運行時延遲更新，包括遊戲在下載過程中啟動時。離線啟動會保留已安裝的模組並且仍然啟動遊戲。

它不會安裝預發行版、降級版本、取代開發簽出或自動更新主機更新程式程式碼。 HTTPS 和儲存庫所有權提供了信任邊界；校驗和偵測損壞的下載。

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

備份：`~/.local/share/0ad-autoexplorer/backups/`。

## 升級舊的更新程序

v0.2.0 更新程式拒絕包含 `l10n/` 的軟體包並保留目前 mod。下載目前更新程式資產並再次執行 `--install-launcher`。更新程式有意從不執行下載的主機程式碼來取代自身。

## 恢復原來的啟動器

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

這將恢復先前的桌面條目並且不會卸載該模組。有關更新失敗的信息，請參閱[疑難排解](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh-TW)。
