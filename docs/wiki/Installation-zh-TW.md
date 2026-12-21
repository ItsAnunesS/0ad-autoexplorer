<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/header.svg?v=1040daba9849" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg?v=a70bcad88c73" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg?v=c2343e769f66" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg?v=047cacf92f56" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg?v=dc07b450666a" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="語言">🌐</a></p>

<!-- presentation:end -->

# 安裝

使用**0 A.D. 0.28.0**。發布固定這個確切的遊戲依賴項；不要編輯依賴項來繞過相容性檢查。

1. 從[最新版本](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest)下載`.pyromod`軟體套件。
2.用0 A.D.開啟安裝包。
3. 在模組管理器中，啟用 **0 A.D. Empires Ascendant**，然後啟用 **Auto Explorer**。
4.儲存配置並重新啟動遊戲。
5. 開始單人比賽，選擇擁有的騎兵或偵察船，然後尋找**自動**命令。標籤和工具提示遵循遊戲語言。

偵察船可在村莊階段的碼頭使用；它們的具體名稱取決於文明。其他艦艇類別不接受自動探索。

## 手動安裝

將套件解壓縮到您的使用者 mods 目錄下的 `local-autoscout` 中。此資料夾必須直接包含 `mod.json`，而不包含其他巢狀資料夾。

| 平台 | 典型目錄 |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| 窗 | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

自訂 XDG 路徑和便攜式安裝可能有所不同。請勿將檔案複製到遊戲的系統安裝中。在更換已安裝的模組之前儲存您的比賽並關閉遊戲。

若要停用該模組，請在模組管理員中取消選取 Auto Explorer 並儲存並重新啟動。使用此模組建立的儲存和重播應在啟用相容版本的情況下開啟。

下一頁：[使用方法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW) 或[自動更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh-TW)。
