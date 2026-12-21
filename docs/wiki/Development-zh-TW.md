[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [繁體中文](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> 初始自動翻譯。仍需要流利的演講者進行審查。

# 開發

使用 Node.js 24 和 Python 3。首選 Docker 進行可重複的本地檢查。該 mod 沒有 npm 運行時依賴項；發布工具是固定的開發依賴項。

## 架構

|路徑|責任|
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` |命令可見性、騎兵選擇和在地化工具提示 |
| `mod/simulation/components/zz_local_autoscout.js` |確定性路由、分組、取消和可信任 GUI 狀態查詢 |
| `mod/l10n/` |原生 gettext 目錄與範本 |
| `updater/` |可選外部 Flatpak 啟動器更新程式 |
| `tests/` |單元、包裝、更新程式、本地化和 Wiki 檢查；一次性引擎探頭|
| `docs/wiki/` |審查了 Wiki 頁面來源，包括所有支援的語言環境版本 |

重複使用本機移動和編隊 API。保持路由確定性、狀態可序列化和處理有界。請勿檢查隱藏地形、向外國單位發出指令或引入下載的主機程式碼執行。

## 必要的檢查

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

模擬變更還需要真實的 0 A.D. 0.28.0 測試（如果可用）。不得運送一次性探頭。更改本機本地化整合時執行本地化探測。記錄哪些通過，哪些無法運作。

## 每次程式碼更改

為更改的行為或合約添加有意義的自動化測試，包括修復的回歸覆蓋率。在同一變更中更新受影響的現有文件和相關英文維基頁面。也更新每個受支援的語言環境中的翻譯版本。此要求也適用於內部變更：記錄相關合約、約束或驗證程序。程式碼審查必須包括測試、現有文件和 Wiki 更新。 Wiki 區域設定清單必須與遊戲目錄相符；測試還檢查技術範例和語言導航。

主儲存庫儲存 Wiki 資源以供審查。在穩定的變更達到 `master` 後，維護人員將這些頁面發佈到 Wiki 的單獨 Git 儲存庫並驗證即時頁面。不要將純原始碼編輯視為完整的 Wiki 出版物。發布流程請見[CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## 發布

`master` 穩定，`dev` 整合。留在目前的分支機構，除非分支機構變更獲得授權。使用常規提交。 `master` 上成功的 CI 使用release-it 來確定版本、更新元資料和變更日誌、建立標籤並發布資產。不要手動更改發布版本或標籤。僅文檔提交不需要遊戲發布。

請參閱[儲存庫說明](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) 和[貢獻指南](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。
