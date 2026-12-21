<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/header.svg?v=1040daba9849" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg?v=a70bcad88c73" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg?v=c2343e769f66" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg?v=047cacf92f56" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg?v=dc07b450666a" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="語言">🌐</a></p>

<!-- presentation:end -->

# 用法

## 一名偵察兵

选择一支拥有的骑兵部队或侦察船，然后单击 **自動**。工具提示為 **自動探索**。騎兵探索陸地；偵察船探索水域。其他船舶類別不包括在內。侦察兵使用被动姿态，当探索停止时，他们之前的姿态会恢复。

## 一個小隊

选择几个符合条件的单位并单击一次**自動**。工具提示為 **編隊自動探索**。当选择两种类型时，一次激活会创建一个骑兵小队和一个单独的海军小队。每个小队都有自己的目的地，在分散时重新集结，并等待其成员。

騎兵採用遊戲中的封閉縱隊陣型。船隻無法使用陸地編隊，因此海軍小隊使用本土船艦群向共同目的地移動。單獨的啟動會創建獨立的小隊。步兵、平民、骑兵商人、渔船、贸易船、其他军舰和外国部队保留其现有任务。

## 停止或重定向

當所選的符合條件的單位已經在探索時，再次點擊 **自動**。工具提示變成 **停止自動探索**。普通的手动命令也会取消接收者的探索。指挥一名成员将使该小队的其余成员和其他小队保持活跃。

## 限制

该模组永远不会揭示隐藏的地形或读取隐藏的水深或敌人的所有权。海军目的地需要至少一米的水深以及与船舶移动间隙相匹配的已探明的边缘。海洋、可通達的河流和湖泊符合條件；這是水過濾器，而不是鹽水探測器。船只从不探索陆地，骑兵从不探索水域。

本機尋路處理海岸線、障礙物和連接的路線。無法到達的目的地將被暫時阻止，並嘗試另一個目標。此模組不會自動登船、卸貨、捕魚或交易，保證完全覆蓋，或保證偵察兵的生存。偵察船可能已經載有乘客；探索不會改變他們。

如果偵察器意外停止，請參閱[故障排除](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh-TW)。
