<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/hero.svg?v=fa1ae9e2a9da" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/download.svg?v=a70bcad88c73" width="180" alt="下載"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/guide.svg?v=c2343e769f66" width="180" alt="閱讀指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/issues.svg?v=047cacf92f56" width="180" alt="回報問題"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/contribute.svg?v=dc07b450666a" width="180" alt="貢獻"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/tw.svg" width="34" height="26" alt="繁體中文" title="繁體中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="語言">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/scout.svg?v=3fe25efca800" width="270" alt="獨自探索"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/squad.svg?v=c00f5c659be5" width="270" alt="結伴前進"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh_TW/control.svg?v=2e8f438a1887" width="270" alt="由你掌控"></a>
</p>

<!-- presentation:end -->

# Auto Explorer 維基

Auto Explorer 在 **0 A.D. 0.28.0** 中加入了對所屬騎兵和偵察艦的自動探索。派遣一名偵察兵或選擇幾名偵察兵一起探索。這個獨立的社區模組已獲得麻省理工學院的許可。

## 從這裡開始

| 文檔 | 用途 |
| --- | --- |
| [安裝](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-zh-TW) | 安裝 mod 並啟用其相依性。 |
| [使用方法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-zh-TW) | 單獨探索，使用小隊，並恢復手動控制。 |
| [自動更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-zh-TW) | 可選的 Linux Flatpak 啟動器整合。 |
| [疑難排解](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-zh-TW) | 缺少指令、不相容的模組、中斷的探索。 |
| [本地化](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-zh-TW) | 遊戲翻譯和翻譯的維基頁面。 |
| [開發](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh-TW) | 架構、測試、貢獻與發布。 |

## 支持的行為

只有擁有 `Ship` 和 `ScoutShip` 等級的騎兵和船艦才能探索。貿易商船、漁船、貿易船、其他軍艦和外國單位不包括在內。混合選擇會創建單獨的陸地和海軍小隊，並讓不合格的單位繼續執行現有任務。手動命令只會取消其接收者的探索。

陸地小隊使用遊戲中的封閉縱隊陣型。海軍小隊透過本地船隻移動共享目的地，並等待或重新集結以保持在一起。偵察兵沿著已經探索過的地形邊界前進，而不會透露隱藏的訊息。船舶的目標水域至少為一公尺深，且已探索過海岸線邊緣，包括可進入的海洋、河流和湖泊。原生尋路處理路線和障礙物；將重試被阻止的目的地。擁有可治癒的部隊和村民可以在生命值 30% 時自動撤退到最近的兼容自身治療師，並在生命值 85% 時恢復先前的任務。限制和功能都是可設定的。探索者在恢復期間暫停探索，然後重新加入他們的小隊。三種路由模式、選擇狀態和可見的發現通知有助於管理偵察。多人遊戲尚未驗證，需要相符的模組。

為活躍的探索者啟用自動寶藏收集。一名小隊成員收集附近可見的箱子、貨物和本地運動可以到達的沉船寶藏，然後重新加入探索。在 AutoExplorer 選項中停用收集。裝飾性殘骸和普通資源礦藏都不是寶藏。

傷害記憶和可見的敵人風險評估幫助探險者避開危險區域和寶藏彎路。兩者都可以在 AutoExplorer 選項中進行設定。如果不存在安全的已知目的地，小隊將等待並重試，而不是結束探索。

互補的路線有助於不同的小隊覆蓋不同的區域。陸地和水上小隊利用目前目的地、路線走廊和最近觀察到的活動進行獨立協調。預設啟用協調，具有可配置的分離和覆蓋記憶體；狹窄的通道和有限的安全邊界仍然可以共享。

## 文檔語言

英語是預設且規範的文檔。語言選擇器提供了相同的 7 個美式英語文件主題以及該 mod 支援的所有 27 種翻譯語言環境，包括英式英語。 Wiki 版本使用 `docs/wiki-locales.json` 中的區域設定列表，並根據實際的 mod 目錄進行檢查。頁面不會根據您的 GitHub 或遊戲語言自動切換。

新的翻譯版本是透過自動翻譯產生的，需要由流利的演講者進行審查。覆蓋範圍和導航檢查並不能證明語言的準確性。

[發布](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [原始碼](https://github.com/ItsAnunesS/0ad-autoexplorer) | [報告問題](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
