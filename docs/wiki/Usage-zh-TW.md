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

## 自動恢復

開啟本機遊戲選項並選擇 AutoExplorer 類別。預設情況下，為擁有的可治癒部隊和村民（包括不進行探索的單位）啟用恢復。當生命值或低於 30% 時，單位會跑向最近的兼容治療者並在治療範圍內等待。治療者保持其正常行為；該模組永遠不會偷走友方治療師或取代治療師的手動命令。

當生命值達到 85% 時，該單位將恢復其保存的命令佇列，例如聚集、建築、移動或戰鬥。一名探險家重新加入了原來的小隊。更改這兩個百分比或停用選項中的恢復。恢復限制必須超過撤退限制；無效組合使用30%和85%。

當傷害發生時，如果沒有治療者，單位將保持當前的命令。如果它的治療者在撤退開始後消失了，它就會尋找另一個治療者；如果沒有剩餘，它會等待，直到有可用的或您手動下訂單。手動命令會取消恢復並優先執行十秒。恢復對損壞事件做出反應並啟用該功能；它不會持續掃描閒置的軍隊。本機尋路仍決定是否可以到達治療者。復健並不能保證生存。

## 探索模式與狀態

模式按鈕使整個選定的活躍小隊循環通過這些模式。選擇一名小隊成員會改變該小隊；單獨的陸地和海軍小隊仍然分開。選項類別設定新小隊的預設值。

| 模式 | 路由偏好 |
| --- | --- |
| 平衡 | 附近的邊界受到周圍未探索空間的影響。 |
| 附近 | 最接近的已知邊界首先覆蓋周圍區域。 |
| 長途 | 更遠的已知邊界可以更快地擴大偵察範圍。 |

模式會改變目的地偏好，而不是移動速度、能見度或地形資格。騎兵仍留在陸地上，而偵察船則留在水上。 自動 工具提示報告探索、重組、躲避危險、等待另一條路線或沒有可到達的邊界。治療圖示報告所選恢復單位的撤退、恢復健康或等待治療者的情況。

## 發現通知

活躍的探險家可以在本地聊天中報告食物、魚類、木材、石頭、金屬和可見的敵人市政中心以及地圖座標。在 AutoExplorer 選項中停用這些通知。只有目前在探索者視野內可見的實體才有資格；不檢查霧化和隱藏的實體。通知是玩家本地的，而不是發送給對手的訊息。

第一次掃描建立基線。隨後的掃描每兩模擬秒運行一次，合併 128 公尺網格單元內的同類資源，優先考慮敵方中心，每 15 秒最多發出一個通知。冷卻期間的發現會合併，不會有延遲的洪水。該記錄上限為每位玩家 1,024 個區域。通知意味著活躍探索者的第一次觀察，不一定是玩家以前從未見過的資源。

## 寶藏收集

活躍的探險家會自動收集附近可見的寶藏，包括資源箱、漂浮貨物和可收集的沉船。預設啟用此功能，可以在 AutoExplorer 選項中停用它。物品必須具有原生寶藏成分；裝飾性殘骸、礦山、森林和普通可採集資源不符合條件。

一名符合條件的成員收集，而小隊的其他成員則等待。最近可到達的寶藏和收藏家被一起選擇，並具有確定性的實體 ID 關係。騎兵和海軍小隊保持不同的目標並儲備寶藏，以避免派遣多個自己的小隊獲得相同的獎勵。收集使用遊戲的原生能力、時間和獎勵。模組不直接建立任何資源。

只有当前在探险家视野内（最多 64 米）可见的中立或自己的宝藏才有资格。敵方領土不包括在內。本地移動可及性使騎兵可以在陸地上行駛，而船隻可以在通航水域上行駛，包括在可達時從大型沉船邊緣收集。在目標元資料之前檢查可見性。 AUTO 工具提示顯示收集狀態。

在收集、捕獲或消失目標或取消目標後，小隊將恢復偵察並在需要時重新集結。手動命令、治療者恢復和原生躲避優先。禁用收集可以結束主動繞行。使用現有的探索計時器，每個活躍小隊每模擬每秒執行一次搜尋。停滯的繞行在十秒後沒有進展或總共三十秒後被放棄；失敗的目標在重試之前等待 60 秒，每個小隊最多有 128 次重試條目。

## 危險記憶與可見威脅

開啟 AutoExplorer 選項來配置兩個獨立的防護措施。兩者均預設啟用。損壞記憶記錄了活躍探險者受傷的位置，即使攻擊者處於隱藏狀態；它永遠找不到那個攻擊者。陸地和水的記憶是分開的。新的傷害會刷新該區域。禁用記憶體會清除其記錄。

| 設定 | 預設 | 允許值 |
| --- | --- | --- |
| 傷害記憶持續時間 | 120 秒 | 15 至 600 秒 |
| 損傷區域半徑 | 48 公尺 | 16 至 128 公尺 |
| 額外的敵人攻擊範圍餘裕 | 24公尺 | 8 至 64 公尺 |

可見風險評估考慮了可能損害該探險家的敵方單位和武裝結構，包括單一士兵、團體、塔樓和堡壘。僅捕獲和僅屠殺的能力不算在內。迴避半徑包括武器射程、單位和結構尺寸以及配置的餘裕。每模擬一秒鐘就會重新評估移動或新隱藏的威脅；隱藏的敵人陣地永遠不會被追蹤。

探險家拒絕跨越危險圈的目的地和直線航點段。如果已經暴露，小隊首先尋找通往探索地形的向外路線。如果沒有可用的安全已知路線，AUTO 工具提示會報告它正在等待更安全的路線。探索保持啟用狀態，並在威脅移動或記憶過期時每秒重試一次。寶藏繞行和重組使用相同的風險檢查。

手動命令和治療者恢復保留優先順序及其原生移動行為。這些保障措施適用於探索，而不是您手動發出的命令或治療者撤退路線。如果狹窄的通道仍然被堵塞，請變更閾值或停用任一防護措施。改變記憶時長會影響新的損壞記錄；半徑也適用於現有記錄。

風險檢查使用活動探索者 192 公尺內目前可見的敵人，每個移動域最多 64 個威脅區域，以及每個玩家最多 64 個記住的傷害區域。損壞位置合併在 32 公尺的儲存格中。這些檢查是針對航路點選擇的保守啟發式方法。本機尋路仍然可以處理地形和障礙物，並且可能會彎曲路線；這些檢查不能保證生存或預測看不見的增援。
