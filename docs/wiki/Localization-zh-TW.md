<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/header.svg?v=1040daba9849" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg?v=a70bcad88c73" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg?v=c2343e769f66" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg?v=047cacf92f56" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg?v=dc07b450666a" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="語言">🌐</a></p>

<!-- presentation:end -->

> 初始自動翻譯。仍需要流利的演講者進行審查。

# 在地化

## 在遊戲中

運行時命令文字使用 `translateWithContext("Auto Explorer", "Complete English message")`。遊戲選擇活動區域設定並提供英語後備。個人、小隊和停止行動是單獨的完整訊息；翻譯的片段不得連接起來建構符合文法的句子。

`mod/l10n/` 包含受支援的 0 A.D. 0.28.0 版本中提供的所有 27 個翻譯語言環境的目錄。美國英語是來源。初始翻譯需要由流利的演講者進行審查。 Mod 名稱和元資料仍然是英文，因為 Mod 選擇器逐字顯示元資料。主機更新程式 CLI 輸出也保持英文。

更改來源訊息後：

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

在驗證之前更新每個目標語言 PO 檔案。檢查拒絕陳舊的模板、遺失或過時的訊息、空白翻譯、重複條目和模糊條目。 `msgfmt --check` 提供額外的 gettext 語法檢查（如果可用）。本機 GUI 探針檢查實際的字典載入和回退；它並不能證明語言品質。

## 在維基百科中

英文頁面使用無字尾的名稱，以 `Home` 作為入口點。每個其他支援的區域設定都有一組帶有區域設定後綴的完整頁面，例如 `Installation-pt-BR` 和 `Installation-ja`。 Wiki 涵蓋美國英語以及 `mod/l10n/` 中 PO 目錄的每個語言環境，包括英國英語。 `docs/wiki-locales.json` 記錄本機語言名稱和穩定頁面後綴。共享側邊欄首先顯示英語主題，然後是語言入口點。

每個內容頁面都連結到其英文版本以及語言頁面上主題的語言選擇器。此選擇器直接連結到每種語言的相同主題。 GitHub 託管單獨的頁面；該專案提供明確導航而不是自動區域設定檢測。 Wiki 翻譯以 Markdown 形式維護，獨立於遊戲的 PO 訊息文本，而支援的語言環境集必須匹配。

新增 mod 區域設定時，更新 Wiki 區域設定清單，翻譯所有七個文件主題，並更新頁面導覽、語言選擇器和側邊欄。 Wiki 測試將覆蓋範圍與實際 mod 目錄進行比較，驗證目的地和技術範例，並拒絕缺少的語言環境版本。更改頁面時，請在發布之前更新每個現有翻譯。最初的自動翻譯需要由流利的演講者進行審核；自動檢查驗證結構和覆蓋範圍，而不是含義或術語。

來源和發布說明：[CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## 復原、模式與發現

本機選項類別、探索狀態、模式標籤、恢復狀態和發現通知使用與探索命令相同的上下文目錄。翻譯通知時準確保留命名座標佔位符。配置鍵、網路命令標識符和模擬狀態代碼仍為英文；它們不是面向使用者的標籤。
