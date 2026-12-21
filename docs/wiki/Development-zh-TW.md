<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/header.svg?v=1040daba9849" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg?v=a70bcad88c73" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg?v=c2343e769f66" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg?v=047cacf92f56" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg?v=dc07b450666a" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="語言">🌐</a></p>

<!-- presentation:end -->

# 開發

使用 Node.js 24 和 Python 3。首選 Docker 進行可重複的本機檢查。該 mod 沒有 npm 運行時依賴項；發布工具是固定的開發依賴項。

## 架構

| 路徑 | 責任 |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | 指揮可見性、符合條件的騎兵和偵察艦選擇以及本地化工具提示 |
| `mod/simulation/components/zz_local_autoscout.js` | 確定性路由、分組、取消和可信任 GUI 狀態查詢 |
| `mod/l10n/` | 原生 gettext 目錄與範本 |
| `updater/` | 可選的外部 Flatpak 啟動器更新程式 |
| `tests/` | 單元、包裝、更新程式、本地化和 Wiki 檢查；一次性引擎探頭 |
| `docs/wiki/` | 檢視了 Wiki 頁面來源，包括所有支援的語言環境版本 |

重用本機運動 API。騎兵使用本土陣型；船舶使用零陣型和本地分佈式群體運動。將混合選擇劃分為獨立的陸地和海軍組。使用每個船舶移動等級間隙和已知目的地至少一公尺水的樣本；切勿檢查隱藏的海岸線樣本。本機尋路驗證實際路線。保留一個共享玩家計時器並保留已儲存的騎兵狀態。

 保持路由確定性、狀態可序列化和處理有界。請勿檢查隱藏地形、向外國單位發出指令或引入下載的主機程式碼執行。

## 必要的檢查

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

模擬變更還需要真實的 0 A.D. 0.28.0 測試（如果可用）。 `tests/naval-probe.js`在`scenarios/treasure_islands`上運行三艘實際的偵察船，檢查水中目標、凝聚力、探索進度、與騎兵的分離、捕魚訂單不變以及部分手動取消。在一次性測試模組中的執行時間元件之後載入它，並使用隔離的 XDG 設定檔；切勿將探針安裝到生產模組中。不得運送一次性探頭。更改本機本地化整合時執行本地化探測。記錄哪些通過，哪些無法運作。

## 每次程式碼更改

為更改的行為或合約添加有意義的自動化測試，包括修復的回歸覆蓋率。在同一變更中更新受影響的現有文件和相關英文維基頁面。也更新每個受支援的語言環境中的翻譯版本。此要求也適用於內部變更：記錄相關合約、約束或驗證程序。程式碼審查必須包括測試、現有文件和 Wiki 更新。 Wiki 區域設定清單必須與遊戲目錄相符；測試還檢查技術範例和語言導航。

主儲存庫儲存 Wiki 資源以供審查。在穩定的變更達到 `master` 後，維護人員將這些頁面發佈到 Wiki 的單獨 Git 儲存庫並驗證即時頁面。不要將純原始碼編輯視為完整的 Wiki 出版物。發布流程請見[CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## 發布

`master` 穩定，`dev` 整合。留在目前的分支機構，除非分支機構變更獲得授權。使用 Conventional Commits。 `master` 上成功的 CI 使用release-it 來確定版本、更新元資料和變更日誌、建立標籤並發布資產。不要手動更改發布版本或標籤。僅文檔提交不需要遊戲發布。

請參閱[儲存庫說明](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) 和[貢獻指南](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## 恢復和發現合約

`mod/simulation/components/zz_local_recovery.js` 包裝本機運作狀況通知並驗證同步設定指令。 AI 玩家在他們自己的設定命令啟用恢復之前不會受到影響。當存在未決或正在恢復的單位時，恢復使用單獨的共享 500 毫秒玩家計時器，每回合最多有 32 個新候選人。相容的自身治療師按實體 ID 排序，以確定距離關係。保存的本機訂單隊列是深拷貝；所有權、死亡、駐守、手動取消和編隊離開必須保持控制邊界。完全治癒的單位仍然有資格完成恢復，即使本地健康狀況報告它們無法治愈。

`mod/gui/options/zz_local_autoexplorer_options.js` 在本機選項被凍結之前附加一個類別。 `mod/gui/session/zz_local_recovery.js` 透過網路指令同步首選項，新增模式和復原狀態 UI，並翻譯完整訊息。類比程式碼絕對不能直接讀取本地首選項。重播放不會發布首選項指令。

`mod/simulation/components/zz_local_scout_notifications.js` 查詢附近的身份，但在檢查實體元資料之前檢查實際可見性。資源單元和通知限制是可序列化的玩家狀態。發現是提供資訊的，不能驅動隱藏狀態路由。 `tests/recovery.test.cjs` 涵蓋復原、復原、手動優先權、驗證、序列化、模式和發現隱私。 `tests/recovery-probe.js` 在隔離的配置檔案中檢查 `random/mainland` 上的真實治療者撤退、本地治療和自動訂單恢復。讓探針遠離發布檔案。

## 寶藏繞路

`mod/simulation/components/zz_local_treasures.js` 重複使用共用偵察計時器和本機寶藏集合。空間查詢返回附近的寶藏ID；目前可見性必須先於所有目標組件讀取。本地收集器相容性、行動可及性、中立或自有所有權以及已知領土限制了候選者。實體 ID 確定性地打破了距離聯繫。每組預留可防止重複分配自己的任務，而無需合併陸地和水上小隊。

寶藏狀態和有界重試期限是普通的可序列化群組欄位。收集後對本地停止進行排隊，以防止遊戲預設的附近寶藏連結繞過經過驗證的選擇。取消絕不能阻止手動控制的、外來的、癒合的或逃跑的收集器。匹配的 GUI 設定是同步命令和舊設置，沒有寶藏標誌，保持收集啟用。

`tests/treasures.test.cjs` 涵蓋選擇、隱私、可及性、小隊協調、保留、中斷、重試和保存狀態。 `tests/treasure-probe.js` 在 `scenarios/treasure_islands` 上以隔離配置檔案運行，檢查兩艘騎兵和兩艘偵察船，收集金屬、漂浮貨物和沈船，驗證本地獎勵，並確認恢復探索。切勿運送探針。

## 觀察到的危險和路線評估

`mod/simulation/components/zz_local_scout_risk.js` 包裝本機運作狀況更改，而無需讀取攻擊者實體。只有活躍的探險家才會記錄他們自己的傷害位置。普通玩家記錄使用特定於網域的 32 公尺單元、模擬到期時間、64 筆記錄限制和確定性驅逐。設定是經過驗證的同步命令；沒有風險欄位的舊設定會收到記錄的預設值。

共用探索計時器每秒刷新一次可見威脅快照。原生空間查詢涵蓋活躍探索者周圍 192 公尺；實際可見性必須先於所有敵方元件讀取。敵人所有權、生命值、支援的破壞性攻擊、本機攻擊相容性、範圍和足跡定義每個域最多 64 個圓圈。不要查詢隱藏的攻擊者位置或追蹤迷霧的敵人。風險快照和記憶體必須能夠在序列化後倖存下來。

純圓形和線段測試驗證了每個小隊成員提出的直線走廊。已在圈內時允許向外逃逸；不安全的目的地仍被排除在外。暴露的小隊可以選擇一個已探索的中間逃生點，而不需要邊界。被阻止的小隊保留自動化並每秒重試一次。寶藏選擇、主動收集和重組必須使用相同的路線檢查，同時保留手動、治療和本地躲避優先順序。本機尋路可能會繞過障礙物；這是航路點過濾而不是替代探路者。

`tests/risk.test.cjs` 涵蓋可見性邊界、所有權、攻擊相容性、足跡、路線交叉、逃逸、等待、到期、狀態限制、序列化和寶藏中斷。 `tests/risk-probe.js` 在 `random/mainland` 上以隔離的 0 A.D. 0.28.0 設定檔運作。它使用兩個騎兵和一個實際的敵方防禦塔，檢查本地檢測、安全小隊目的地或等待、損壞記憶、過期和部分手動取消。切勿運送探針。

## 補充航線合約

`mod/simulation/components/zz_local_scout_coordination.js` 從其他所屬小隊的活躍邊境目的地和當前位置建立瞬態每個域的路線偏好。治療、躲避、重整、寶藏、封鎖、無效、外籍成員不得持有即時邊境主張。土地和水域的確切目的地預訂是獨立計算的。當一支小隊重新計劃時，重複的預訂不得丟失。

共用探索計時器每秒將實際偵察位置採樣一次，放入特定群組的 48 公尺單元格中。玩家狀態最多包含 256 個普通覆蓋記錄、確定性到期和驅逐以及下一個採樣時間。保留已儲存的狀態；沒有協調欄位的舊設定使用記錄的預設值。停用協調會清除覆蓋範圍及其樣本截止日期。

邊境規劃人員僅在可見性、地形、所有權、阻塞路徑和風險檢查後進行協調。即時進球和路線壓力比最近的覆蓋壓力更大。直線走廊在修剪前 32 公尺後進行比較。偏好永遠不會使唯一安全的候選人失去資格。逃生路線繞過協調。僅重新計算新目的地的偏好，無需引入額外的計時器或覆蓋主動運動。

`tests/coordination.test.cjs` 涵蓋分離、穿越走廊、所有權、域隔離、觀察覆蓋、到期、序列化、有界狀態、暫停聲明、手動取消、有限替代方案和禁用設定。 `tests/coordination-probe.js` 在 `scenarios/treasure_islands` 上以隔離的 0 A.D. 0.28.0 設定檔運作。它啟動兩個陸地和兩個海軍小隊，檢查不同的群組狀態、單獨的目的地區域、勘探進度、覆蓋範圍和手動索賠發布。切勿運送探針。

<!-- documentation-tooling:start -->

## 文件設計

文件視覺效果和翻譯後的 READMEs 是根據區域設定清單、本地化副本和 Wiki 內容產生的。編輯這些來源後執行文檔產生器；驗證拒絕過時的輸出。更改卡片文字或導航時查看每種語言。

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
