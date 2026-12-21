<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/hero.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="語言">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/scout.svg" width="270" alt="獨自探索"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/squad.svg" width="270" alt="結伴前進"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/control.svg" width="270" alt="由你掌控"></a>
</p>

<!-- presentation:end -->

> 初始自動翻譯。仍需要流利的演講者進行審查。

# Auto Explorer 維基

Auto Explorer 在**0 A.D. 0.28.0**中增加了對所屬騎兵的自動探索。派出一支騎兵部隊進行偵察，或派出幾支騎兵部隊組成一個小隊。這是一個獨立的社群模組，已獲得 MIT 許可。

## 從這裡開始

| 文檔 | 用途 |
| --- | --- |
| [安裝](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-zh-TW) | 安裝模組並啟用其相依性。 |
| [用法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW) | 單獨探索，使用小隊，恢復手動控制。 |
| [自動更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh-TW) | 可選的 Linux Flatpak 啟動器整合。 |
| [疑難排解](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh-TW) | 指令缺失、模組不相容以及探索中斷。 |
| [在地化](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-zh-TW) | 遊戲翻譯和翻譯的維基頁面。 |
| [開發](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW) | 架構、測試、貢獻和發布。 |

## 支持的行為

只有擁有的騎兵才能探索。安裝交易者被排除在外。混合選拔只派出騎兵；其他單位遵守命令。一次啟動的成員會一起移動並在必要時重新集結。手動命令僅會取消接收命令的單位的探索。

探索沿著已經探索過的地形邊界進行，不會透露隱藏的資訊。水、難以到達的地形和敵人的活動可能會阻礙完整的探索。多人遊戲尚未驗證；參與者將需要相同的模擬模型。

## 文檔語言

英語是預設且規範的文檔。語言選擇器提供了相同的 7 個美式英語文件主題以及該 mod 支援的所有 27 種翻譯語言環境，包括英式英語。 Wiki 版本使用 `docs/wiki-locales.json` 中的語言環境列表，並根據實際的 mod 目錄進行檢查。頁面不會根據您的 GitHub 或遊戲語言自動切換。

新的翻譯版本是透過自動翻譯產生的，需要由流利的演講者進行審查。覆蓋範圍和導航檢查並不能證明語言的準確性。

[發布](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [原始碼](https://github.com/ItsAnunesS/0ad-autoexplorer) | [報告問題](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
