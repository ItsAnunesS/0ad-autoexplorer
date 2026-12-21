<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/header.svg?v=c71d1aaf60f7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg?v=7e83958140a8" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg?v=2631a6468143" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg?v=2d100cff9d64" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg?v=08f35e835009" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="言語">🌐</a></p>

<!-- presentation:end -->

> 初期の自動翻訳。流暢な話者によるレビューが依然として必要です。

# ローカリゼーション

## ゲーム内で

実行時コマンド テキストは `translateWithContext("Auto Explorer", "Complete English message")` を使用します。ゲームはアクティブなロケールを選択し、英語のフォールバックを提供します。個人、分隊、停止のアクションは個別の完全なメッセージです。翻訳された断片を結合して文法的な文を構築してはなりません。

`mod/l10n/` には、サポートされている 0 A.D. 0.28.0 ビルドに同梱されている 27 の翻訳ロケールすべてのカタログが含まれています。出典はアメリカ英語です。最初の翻訳は流暢な話者によるレビューが必要です。 MOD セレクターはメタデータをそのまま表示するため、MOD 名とメタデータは英語のままです。ホスト アップデーターの CLI 出力も英語のままです。

ソースメッセージを変更した後:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

検証の前に、ターゲット言語のすべての PO ファイルを更新します。チェックでは、古いテンプレート、欠落または廃止されたメッセージ、空の翻訳、重複エントリ、あいまいなエントリが拒否されます。 `msgfmt --check` は、利用可能な場合、追加の gettext 構文チェックを提供します。ネイティブ GUI プローブは、実際の辞書のロードとフォールバックをチェックします。言語の質を証明するものではありません。

## ウィキ内

英語ページでは、接尾辞のない名前が使用され、エントリ ポイントとして `Home` が使用されます。サポートされているその他のロケールには、`Installation-pt-BR` や `Installation-ja` など、ロケール サフィックスが付いた完全なページ セットがあります。 Wiki は米国英語に加えて、イギリス英語を含む `mod/l10n/` の PO カタログを備えたすべてのロケールをカバーしています。 `docs/wiki-locales.json` は、母国語の名前と安定したページのサフィックスを記録します。共有サイドバーには、最初に英語のトピックが表示され、その後に言語のエントリ ポイントが表示されます。

各コンテンツ ページは、英語版と、言語ページのトピックの言語セレクターにリンクしています。そのセレクターは、すべての言語の同じトピックに直接リンクします。 GitHub は個別のページをホストします。このプロジェクトは、自動ロケール検出の代わりに明示的なナビゲーションを提供します。 Wiki の翻訳は、ゲームの PO メッセージ テキストとは独立してマークダウンとして維持されますが、サポートされているロケール セットは一致する必要があります。

MOD ロケールを追加するときは、Wiki ロケール マニフェストを更新し、7 つのドキュメント トピックをすべて翻訳し、ページ ナビゲーション、言語セレクター、およびサイドバーを更新します。 Wiki テストでは、対象範囲を実際の MOD カタログと比較し、目的地と技術的な例を検証し、ロケール エディションの欠落を拒否します。ページを変更する場合は、公開する前に既存の翻訳をすべて更新してください。最初の自動翻訳は流暢な話者によるレビューが必要です。自動チェックでは、意味や用語ではなく、構造と範囲が検証されます。

ソースと公開手順: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## リカバリ、モード、および検出

ネイティブ オプション カテゴリ、探索ステータス、モード ラベル、リカバリ ステータス、および検出通知は、探索コマンドと同じコンテキスト カタログを使用します。通知を翻訳するときに、名前付き座標プレースホルダーを正確に保持します。構成キー、ネットワーク コマンド ID、およびシミュレーション ステータス コードは英語のままです。これらはユーザー向けのラベルではありません。
