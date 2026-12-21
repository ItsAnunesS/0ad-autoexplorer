<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/hero.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="言語">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/scout.svg" width="270" alt="1騎で探索"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/squad.svg" width="270" alt="一緒に移動"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/control.svg" width="270" alt="指揮はあなたの手に"></a>
</p>

<!-- presentation:end -->

> 初期の自動翻訳。流暢な話者によるレビューが依然として必要です。

# Auto Explorer ウィキ

Auto Explorer は、**0 A.D. 0.28.0** の所有騎兵の自動探索を追加します。 1 つの騎兵ユニットを偵察に送るか、複数の騎兵ユニットを分隊として一緒に送ります。これは独立したコミュニティ MOD であり、MIT の下でライセンスされています。

## ここから始めましょう

| ドキュメント | 内容 |
| --- | --- |
| [インストール](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ja) | MOD をインストールし、その依存関係を有効にします。 |
| [使用方法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja) | 単独で探索し、分隊を使用し、手動制御を再開します。 |
| [自動アップデート](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ja) | オプションの Linux Flatpak ランチャー統合。 |
| [トラブルシューティング](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ja) | コマンドの欠落、互換性のない MOD、探索の中断。 |
| [ローカリゼーション](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ja) | ゲームの翻訳と翻訳された Wiki ページ。 |
| [開発](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja) | アーキテクチャ、テスト、貢献、およびリリース。 |

## サポートされている動作

所有している騎兵のみが探索できます。マウントトレーダーは除外されます。混合選択では騎兵のみを送ります。他のユニットは命令を守ります。 1 つのアクティベーションのメンバーは一緒に移動し、必要に応じて再集合します。手動命令は、それを受け取ったユニットのみの探索をキャンセルします。

探索は、隠された情報を明らかにすることなく、すでに探索された地形の境界をたどります。水、アクセスできない地形、敵の活動により、完全な探索が妨げられることがあります。マルチプレイヤーは検証されていません。参加者には同じシミュレーション MOD が必要になります。

## ドキュメントの言語

英語がデフォルトの正規ドキュメントです。言語セレクターは、同じ 7 つのドキュメント トピックを米国英語で提供し、MOD でサポートされている 27 の翻訳ロケールすべて (イギリス英語を含む) を提供します。 Wiki エディションでは、実際の MOD カタログと照合してチェックされた、`docs/wiki-locales.json` のロケール リストが使用されます。 GitHub またはゲーム言語に基づいてページが自動的に切り替わりません。

新しい翻訳版は自動翻訳で作成されているため、流暢な話者によるレビューが必要です。カバレッジとナビゲーションのチェックは言語の正確さを証明するものではありません。

[リリース](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [ソースコード](https://github.com/ItsAnunesS/0ad-autoexplorer) | [問題を報告する](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
