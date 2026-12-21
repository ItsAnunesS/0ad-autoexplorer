<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="語言">🌐</a></p>

<!-- presentation:end -->

> 初始自動翻譯。仍需要流利的演講者進行審查。

# 故障排除

## 缺少 自動 按鈕

在基礎遊戲後檢查 Auto Explorer 是否已啟用，重新啟動並選擇擁有的騎兵。騎馬商人和非騎兵被排除在外。當符合條件的騎兵出現時，混合選擇會顯示命令。徽章可能會被翻譯成您的遊戲語言。

## 不相容或缺少模組

使用 0 A.D. 0.28.0。同時啟用基礎遊戲和 Auto Explorer。對於手動安裝，請確認 `local-autoscout/mod.json` 直接存在於您的使用者 mods 目錄下。下載符合的版本，而不是更改其依賴項元資料。

## 偵察兵暫停或停止

小隊可以等待重新組合、阻塞的成員或路線。手動命令會取消其接收者的探索。全面探索或缺乏可到達的目的地可能會阻止它。不穿越水域和孤立區域。有關預期行為，請參閱[用法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW)。

如果儘管可進入的未探索土地且沒有手動命令，但探索反覆停止，請報告地圖、遊戲和模組版本、選定的單位、複製步驟和相關日誌。不要假設每次停止都有相同的原因。

## 更新程式跳過版本

儲存後關閉遊戲，然後執行`--check`或`--update`。檢查連線和遊戲相容性。 v0.2.0 主機更新程式需要手動重新安裝才能接受翻譯目錄。失敗的更新會保留已安裝的模組。請參閱[自動更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh-TW)。

## 滑鼠位置或圖形問題

此 mod 不配置顯示縮放、視窗模式、驅動程式或 GPU 選擇。這些問題需要單獨的遊戲和桌面診斷。報告您的平台、遊戲版本、顯示模式、解析度、縮放比例，以及停用 Auto Explorer 時是否也會出現此問題。不要將替換圖形設定作為模組故障排除的快捷方式。

## 日誌和支援

在標準 Linux Flatpak 設定檔上，日誌通常位於 `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` 下。自訂路徑可能有所不同。在共享日誌之前查看日誌並刪除個人資料。使用[問題範本](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) 取得可重現的報告。
