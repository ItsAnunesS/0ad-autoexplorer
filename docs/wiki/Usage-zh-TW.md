<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="語言">🌐</a></p>

<!-- presentation:end -->

> 初始自動翻譯。仍需要流利的演講者進行審查。

# 用法

## 一名偵察兵

選擇一支擁有的騎兵單位並點擊**自動**。工具提示為 **自動探索**。部隊沿著已知地形的邊界探索可進入的土地，並採取被動姿態。當探索停止時，它會恢復先前的姿態。

## 一個小隊

選擇幾個擁有的騎兵單位並點擊一次**自動**。工具提示為 **編隊自動探索**。他們共享目的地並使用遊戲的封閉縱隊陣型。分散的成員在繼續之前聚集在一起，小隊等待其成員。

單獨的啟動會創建單獨的小隊。混合選擇僅影響符合條件的騎兵。步兵、平民、商人和外國部隊不會被派去探索。

## 停止或重定向

當所選騎兵已經在探索時，再次點擊**自動**。工具提示變成 **停止自動探索**。普通的手動命令也會取消接到命令的單位的自動探索。指揮一名成員並不會取消小隊的其他成員。

## 限制

此模組不會揭示未探索的地形、檢查隱藏的敵人或保證偵察兵的生存。它會避開已知的敵對領土，在臨時路線失敗後嘗試另一個目的地，並在沒有合適的探索目標時停止。它不搭載單位或穿越水域。

如果偵察器意外停止，請參閱[故障排除](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh-TW)。
