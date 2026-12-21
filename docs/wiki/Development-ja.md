<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="言語">🌐</a></p>

<!-- presentation:end -->

> 初期の自動翻訳。流暢な話者によるレビューが依然として必要です。

# 開発

Node.js 24 および Python 3 を使用します。再現可能なローカル チェックには、Docker を推奨します。この MOD には npm ランタイムの依存関係はありません。リリース ツールは固定された開発依存関係です。

## アーキテクチャ

|パス |責任 |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` |コマンドの可視性、騎兵の選択、ネイティブのローカライズされたツールチップ |
| `mod/simulation/components/zz_local_autoscout.js` |決定的なルーティング、分隊、キャンセル、および信頼できる GUI 状態クエリ |
| `mod/l10n/` |ネイティブ gettext カタログとテンプレート |
| `updater/` |オプションの外部 Flatpak ランチャー アップデータ |
| `tests/` |ユニット、パッケージング、アップデーター、ローカリゼーション、Wiki のチェック。使い捨てエンジンプローブ |
| `docs/wiki/` |サポートされているすべてのロケール エディションを含む、Wiki ページのソースを確認しました。

ネイティブの移動および形成 API を再利用します。ルーティングの決定性、状態のシリアル化可能性、および処理の制限を維持します。隠れた地形を調べたり、外部ユニットにコマンドを発行したり、ダウンロードされたホスト コードの実行を導入したりしないでください。

## 必須のチェック

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

シミュレーションの変更には、可能な場合は実際の 0 A.D. 0.28.0 テストも必要です。使い捨てプローブは出荷してはなりません。ネイティブ ローカリゼーション統合を変更する場合は、ローカリゼーション プローブを実行します。何が成功し、何が実行できなかったかを記録します。

## すべてのコード変更

修正の回帰カバレッジを含む、変更された動作またはコントラクトに対する有意義な自動テストを追加します。同じ変更で、影響を受ける既存のドキュメントと関連する英語の Wiki ページを更新します。サポートされているすべてのロケールで、翻訳された対応物も更新します。この要件は、関連する契約、制約、検証手順などの内部変更にも適用されます。コードレビューには、テスト、既存のドキュメント、Wiki の更新を含める必要があります。 Wiki ロケール マニフェストはゲーム カタログと一致する必要があります。テストでは、技術的な例や言語ナビゲーションもチェックします。

メイン リポジトリには、レビュー用の Wiki ソースが保存されます。安定した変更が `master` に到達すると、メンテナはそれらのページを Wiki の別個の Git リポジトリに公開し、ライブ ページを検証します。ソースのみの編集を完成した Wiki 出版物として扱わないでください。公開手順は[CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)に記載されています。

## リリース

`master` は安定しており、`dev` は統合です。ブランチの変更が承認されない限り、現在のブランチをそのまま使用してください。従来のコミットを使用します。 `master` で成功した CI は、release-it を使用してバージョンを決定し、メタデータと変更ログを更新し、タグを作成し、アセットを公開します。リリースのバージョンやタグを手動で変更しないでください。ドキュメントのみのコミットにはゲームのリリースは必要ありません。

[リポジトリの説明](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) および [貢献ガイドライン](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md) を参照してください。

<!-- documentation-tooling:start -->

## ドキュメントのデザイン

ドキュメントの画像と翻訳済み READMEs は、言語一覧、翻訳テキスト、Wiki の内容から生成されます。これらを編集した後は生成コマンドを実行してください。検証では古い生成結果を検出します。カードの文章やナビゲーションを変更するときは、すべての言語を確認してください。

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
