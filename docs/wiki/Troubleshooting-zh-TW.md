<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/header.svg?v=1040daba9849" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg?v=a70bcad88c73" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg?v=c2343e769f66" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg?v=047cacf92f56" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg?v=dc07b450666a" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="語言">🌐</a></p>

<!-- presentation:end -->

# 故障排除

## 缺少 自動 按钮

检查基础游戏后 Auto Explorer 是否已启用，重新启动，然后选择拥有的骑兵或侦察船。其他船只、贸易商和非骑兵陆地单位不包括在内。当符合条件的侦察兵出现时，混合选择会显示命令。徽章可能會被翻譯成您的遊戲語言。

## 不相容或缺少模組

使用 0 A.D. 0.28.0。同时启用基础游戏和 Auto Explorer。对于手动安装，请确认 `local-autoscout/mod.json` 直接存在于您的用户 mods 目录下。下載符合的版本，而不是更改其依賴項元資料。

## 偵察兵暫停或停止

小隊可以等待重新組合、阻塞的成員或路線。手動訂單會取消其接收者的探索。全面探索或缺乏可到達的目的地可能會阻止它。騎兵不能渡水。侦察船需要足够深的水，并在目标附近有探索的边缘，并且不能穿越不相连的海洋或湖泊之间的陆地。海军小队也可能会等待速度较慢的成员。有关预期行为，请参阅[用法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW)。

如果儘管可進入的未探索土地且沒有手動命令，但探索反覆停止，請報告地圖、遊戲和模組版本、選定的單位、複製步驟和相關日誌。不要假設每次停止都有相同的原因。

## 更新程式跳過版本

保存后关闭游戏，然后运行`--check`或`--update`。檢查連線和遊戲相容性。 v0.2.0 主機更新程式需要手動重新安裝才能接受翻譯目錄。失敗的更新會保留已安裝的模組。请参阅[自动更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh-TW)。

## 滑鼠位置或圖形問題

此 mod 不配置顯示縮放、視窗模式、驅動程式或 GPU 選擇。這些問題需要單獨的遊戲和桌面診斷。報告您的平台、遊戲版本、顯示模式、解析度、縮放比例，以及停用 Auto Explorer 時是否也會出現該問題。不要將替換圖形設定作為模組故障排除的快捷方式。

## 日誌和支援

在標準 Linux Flatpak 設定檔上，日誌通常位於 `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` 下。自訂路徑可能有所不同。在共享日誌之前查看日誌並刪除個人資料。使用[問題範本](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) 取得可重現的報告。

## 受傷單位不會撤退或恢復

檢查自動探索器選項、生命值閾值以及自己的治療者是否可以治療該單位。手動命令抑制撤退十秒。如果沒有相容的治療師，復健就不會開始。它使用本機運行和尋路，因此無法到達或忙碌的治療者可能會延遲治療。如果所有治療者在恢復過程中消失，則該單位會等待；下令立即接管。僅在配置的恢復閾值之後才恢復已儲存的工作。停用恢復會恢復已儲存的任務。

## 太多的通知或意想不到的探索路線

停用發現通知或在 AutoExplorer 選項中選擇不同的預設模式。模式命令一起改變一個活躍的小隊；它的工具提示顯示當前的首選項。長距離路由有利於更遠的已知邊界，並且不能跨越禁區或洩露隱藏資訊。

## 不收集箱子或殘骸

在 AutoExplorer 選項中啟用自動寶藏收集並啟動探索。只有真正的本土珍寶才有資格；裝飾性沉船或普通資源礦藏無法以這種方式收集。目標目前必須是可見的、中立的或擁有的、在搜尋半徑內、在敵方領土之外，並且可由該探險家的本地移動類別到達。橫跨水面的箱子需要一個可觸及的海軍收集器；騎兵無法渡海。

恢復健康或躲避危險的單位不會收集。另一個自己的小隊可能已經預訂了目標。停滯的路徑超時並等待六十秒然後重試。競爭的玩家可能會先收集到相同的寶藏；本機獎勵處理可防止重複獎勵。

## 探險家正在等待更安全的路線

檢查附近可見的武裝敵人或最近的探險家損壞。小隊在等待期間保持啟用狀態，並在威脅移動、隱藏或記住的區域過期後重試。寶箱可以到達，但由於其路線穿越危險而被拒絕。本機手動指令始終立即進行控制。

自動探索器選項獨立停用傷害記憶和可見敵人迴避。記憶體預設120秒48公尺；可見敵人的武器射程加上足跡間隙有 24 公尺的距離。如果需要，對於狹窄的通道可以降低這些值。禁用記憶體會清除其記錄。恢復治療者保持優先權，不會因這些探索保障措施而改變路線。

## 小隊仍然共享一條路線或區域

創建單獨的探索激活；每個移動域一起激活的單位屬於同一小隊。陸、水兩隊分別協調。如果您想要更強的區域分離，請增加 AutoExplorer 選項中所需的分離或覆蓋記憶體。

該功能喜歡互補的目的地和走廊，而不保留專屬領土。狹窄的通道、有限的安全邊界、本地尋路和安全逃生仍然可以重疊。移動小隊在選擇下一個目的地時採用更新的偏好。暫停的小隊發布即時聲明，而已觀察到的位置仍保留在覆蓋記憶體中直至過期。停用互補路由會清除該記憶體並恢復先前的路由首選項。
