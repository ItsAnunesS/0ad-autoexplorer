<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/header.svg?v=c71d1aaf60f7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg?v=7e83958140a8" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg?v=2631a6468143" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg?v=2d100cff9d64" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg?v=08f35e835009" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="言語">🌐</a></p>

<!-- presentation:end -->

# 開発

Node.js 24 と Python 3 を使用します。再現可能なローカル チェックには Docker を推奨します。この MOD には npm ランタイムの依存関係はありません。リリース ツールは固定された開発依存関係です。

## アーキテクチャ

| パス | 責任 |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | コマンドの可視性、適格な騎兵と偵察船の選択、およびネイティブのローカライズされたツールチップ |
| `mod/simulation/components/zz_local_autoscout.js` | 決定的なルーティング、分隊、キャンセル、および信頼できる GUI 状態クエリ |
| `mod/l10n/` | ネイティブ gettext カタログとテンプレート |
| `updater/` | オプションの外部 Flatpak ランチャー アップデータ |
| `tests/` | ユニット、パッケージング、アップデーター、ローカリゼーション、Wiki のチェック。使い捨てエンジンプローブ |
| `docs/wiki/` |サポートされているすべてのロケール エディションを含む、Wiki ページのソースを確認しました。

ネイティブの移動 API を再利用します。騎兵隊はネイティブのフォーメーションを使用します。船はヌルフォーメーションとネイティブの分散グループ移動を使用します。混合選択を独立した陸上および海軍グループに分割します。各船舶の移動クラスの許可と、既知の目的地のサンプルで少なくとも 1 メートルの水深を使用します。隠された海岸線のサンプルを決して検査しないでください。ネイティブ パスファインディングは実際のルートを検証します。共有プレイヤー タイマーを 1 つ保持し、保存された騎兵の状態を保持します。

 ルーティングの決定性、状態のシリアル化可能性、および処理の制限を維持します。隠れた地形を調べたり、外部ユニットにコマンドを発行したり、ダウンロードされたホスト コードの実行を導入したりしないでください。

## 必須のチェック

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

シミュレーションの変更には、可能な場合は実際の 0 A.D. 0.28.0 テストも必要です。 `tests/naval-probe.js` は、`scenarios/treasure_islands` で 3 隻の実際の偵察船を実行し、水域目標、結束、探査の進行状況、騎兵からの分離、変更されていない釣り命令、および部分的な手動キャンセルをチェックします。使い捨てテスト MOD のランタイム コンポーネントの後にロードし、分離された XDG プロファイルを使用します。製品版 MOD にはプローブを決してインストールしないでください。使い捨てプローブは出荷してはなりません。ネイティブ ローカリゼーション統合を変更する場合は、ローカリゼーション プローブを実行します。何が成功し、何が実行できなかったかを記録します。

## すべてのコード変更

修正の回帰カバレッジを含む、変更された動作またはコントラクトに対する有意義な自動テストを追加します。同じ変更で、影響を受ける既存のドキュメントと関連する英語の Wiki ページを更新します。サポートされているすべてのロケールで、翻訳された対応物も更新します。この要件は、関連する契約、制約、検証手順などの内部変更にも適用されます。コードレビューには、テスト、既存のドキュメント、Wiki の更新を含める必要があります。 Wiki ロケール マニフェストはゲーム カタログと一致する必要があります。テストでは、技術的な例や言語ナビゲーションもチェックします。

メイン リポジトリには、レビュー用の Wiki ソースが保存されます。安定した変更が `master` に到達すると、メンテナはそれらのページを Wiki の別個の Git リポジトリに公開し、ライブ ページを検証します。ソースのみの編集を完成した Wiki 出版物として扱わないでください。公開手順は[CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)に記載されています。

## リリース

`master` は安定しており、`dev` は統合されています。ブランチの変更が承認されない限り、現在のブランチをそのまま使用してください。 Conventional Commitsを使用してください。 `master` で成功した CI は、release-it を使用してバージョンを決定し、メタデータと変更ログを更新し、タグを作成し、アセットを公開します。リリースのバージョンやタグを手動で変更しないでください。ドキュメントのみのコミットにはゲームのリリースは必要ありません。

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
