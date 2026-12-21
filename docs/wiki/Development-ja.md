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

## 回収および証拠開示契約

`mod/simulation/components/zz_local_recovery.js` は、ネイティブの正常性通知をラップし、同期された設定コマンドを検証します。 AI プレイヤーは、自身の設定コマンドによって回復が有効になるまで影響を受けません。回復では、保留中または回復中のユニットが存在する間、別の共有 500 ミリ秒プレイヤー タイマーが使用され、ターンごとに最大 32 人の新しい候補が存在します。互換性のある独自のヒーラーは、確定的な距離関係を示すエンティティ ID によって並べ替えられます。保存されたネイティブ注文キューはディープコピーです。所有権、死亡、駐屯、手動によるキャンセル、および編隊離脱は制御境界を維持する必要があります。完全に回復したユニットは、ネイティブヘルスで回復不可能と報告されても、回復を完了する資格が残ります。

`mod/gui/options/zz_local_autoexplorer_options.js` は、ネイティブ オプションが凍結される前に 1 つのカテゴリを追加します。 `mod/gui/session/zz_local_recovery.js` は、ネットワーク コマンドを通じて設定を同期し、モードと回復ステータス UI を追加し、完全なメッセージを変換します。シミュレーション コードはローカル設定を直接読み取ることはできません。リプレイ再生では設定コマンドはポストされません。

`mod/simulation/components/zz_local_scout_notifications.js` は近くの ID をクエリしますが、エンティティのメタデータを検査する前に実際の可視性をチェックします。リソース セルと通知制限はシリアル化可能なプレーヤーの状態です。検出は情報提供であり、隠し状態のルーティングを駆動することはできません。 `tests/recovery.test.cjs` は、回復、再開、手動優先順位、検証、シリアル化、モード、および検出プライバシーをカバーします。 `tests/recovery-probe.js` は、分離されたプロファイルで `random/mainland` でのリアル ヒーラー リトリート、ネイティブ ヒーリング、および自動オーダー再開をチェックします。リリース アーカイブにプローブを含めないようにしてください。

## 宝物の回り道

`mod/simulation/components/zz_local_treasures.js` は、共有の偵察タイマーとネイティブの宝物コレクションを再利用します。空間クエリは近くの宝物 ID を返します。現在の可視性は、すべてのターゲット コンポーネントの読み取りに先行する必要があります。ネイティブコレクターの互換性、移動の到達可能性、中立または独自の所有権、および既知の領域により、候補者が制約されます。エンティティ ID は距離の関係を決定的に解消します。グループごとの予約により、陸上部隊と水上部隊を統合することなく、自分の割り当てが重複するのを防ぎます。

トレジャーの状態と制限された再試行期限は、プレーンなシリアル化可能なグループ フィールドです。ゲームのデフォルトの近くの宝物連鎖が検証済みの選択をバイパスしないように、収集後にネイティブ ストップをキューに入れます。キャンセルは、手動で制御されている、外部の、治癒中の、または逃走中のコレクターを決して停止してはなりません。一致する GUI 設定は同期されたコマンドであり、トレジャー フラグのない古い設定では収集が有効のままになります。

`tests/treasures.test.cjs` は、選択、プライバシー、到達可能性、分隊調整、予約、中断、再試行、および保存された状態をカバーします。 `tests/treasure-probe.js` は、分離されたプロファイルの `scenarios/treasure_islands` 上で実行され、2 つの騎兵隊と 2 つの偵察船をチェックし、金属、浮遊貨物、難破船を収集し、ネイティブの報酬を確認し、探索の再開を確認します。プローブは決して出荷しないでください。

## 観察された危険とルートの評価

`mod/simulation/components/zz_local_scout_risk.js` は、攻撃者のエンティティを読み取らずにネイティブのヘルス変更をラップします。アクティブな所有探索者のみが自身のダメージ位置を記録します。プレーン プレーヤー レコードでは、ドメイン固有の 32 メートルのセル、シミュレーションの有効期限、64 レコードの制限、および決定的な削除が使用されます。設定は検証された同期コマンドです。リスクフィールドのない古い設定には、文書化されたデフォルトが適用されます。

共有探索タイマーは、表示されている脅威のスナップショットを 1 秒に 1 回更新します。ネイティブの空間クエリは、アクティブな探索者の周囲 192 メートルをカバーします。実際の可視性は、すべての敵コンポーネントの読み取りよりも前に行われる必要があります。敵の所有権、ヘルス、サポートされている有害な攻撃、ネイティブ攻撃の互換性、範囲、およびフットプリントにより、ドメインごとに最大 64 のサークルが定義されます。隠れた攻撃者の位置を調べたり、霧に覆われた敵を追ったりしないでください。リスク スナップショットとメモリはシリアル化後も存続する必要があります。

純粋な円とセグメントのテストにより、すべての分隊メンバーの提案された直線廊下が検証されます。すでに円の内側にいる場合は、外側への脱出が許可されます。安全でない目的地は引き続き除外されます。危険にさらされた分隊は、フロンティアを必要とせずに、探索された中間脱出ポイントを選択できます。ブロックされた分隊は自動化を維持し、1 秒に 1 回再試行します。宝物の選択、アクティブな収集、および再グループ化では、手動、回復、およびネイティブ回避の優先順位を維持しながら、同じルート チェックを使用する必要があります。ネイティブのパスファインディングは障害物の周囲で曲がる場合があります。これはパスファインダーの代わりではなく、ウェイポイントのフィルタリングです。

`tests/risk.test.cjs` は、可視性の境界、所有権、攻撃の互換性、足跡、ルート交差、エスケープ、待機、有効期限、状態の制限、シリアル化、およびトレジャーの中断をカバーします。 `tests/risk-probe.js` は、分離された 0 A.D. 0.28.0 プロファイルの `random/mainland` 上で実行されます。 2 人の騎兵と実際の敵の防御塔を使用し、ネイティブ検出、分隊の安全な目的地または待機、ダメージメモリ、有効期限、および部分的な手動キャンセルをチェックします。プローブは決して出荷しないでください。

## 補完的な路線契約

`mod/simulation/components/zz_local_scout_coordination.js` は、他の所有部隊のアクティブなフロンティアの目的地と現在の位置から一時的なドメインごとのルート設定を構築します。治癒、回避、再編成、宝物、ブロック、無効、および外国人のメンバーは、ライブフロンティアの主張を保持してはなりません。正確な目的地の予約は陸地と水域ごとに個別にカウントされます。 1 つの分隊が再計画するときに、重複した予約が失われてはなりません。

共有探査タイマーは、実際の偵察位置を 1 秒に 1 回サンプリングしてグループ固有の 48 メートルのセルに入れます。プレーヤーの状態には、最大 256 の単純なカバレッジ レコード、確定的な有効期限と削除、および次のサンプル時間が含まれます。保存された状態を保持します。調整フィールドのない古い設定では、文書化されたデフォルトが使用されます。調整を無効にすると、カバレッジとそのサンプル期限がクリアされます。

フロンティア プランナーは、視界、地形、所有権、遮断された経路、リスク チェックを行った後にのみ調整を適用します。ライブの目標とルートのプレッシャーは、最近の取材プレッシャーよりも強いです。直線の廊下は、最初の 32 メートルをトリミングして比較されます。優先順位によって、唯一安全な候補者が不適格になることはありません。避難経路は調整をバイパスします。追加のタイマーを導入したり、アクティブな移動を無効にしたりすることなく、新しい目的地についてのみ設定を再計算します。

`tests/coordination.test.cjs` には、分離、廊下の横断、所有権、ドメインの分離、観察対象範囲、有効期限、シリアル化、制限された状態、一時停止された請求、手動キャンセル、制限された代替手段、および無効な設定が含まれます。 `tests/coordination-probe.js` は、分離された 0 A.D. 0.28.0 プロファイルの `scenarios/treasure_islands` 上で実行されます。 2 つの陸上分隊と 2 つの海軍分隊を開始し、個別のグループの状態、分離された目的地エリア、探査の進行状況、範囲、および手動の請求権リリースをチェックします。プローブは決して出荷しないでください。

<!-- documentation-tooling:start -->

## ドキュメントのデザイン

ドキュメントの画像と翻訳済み READMEs は、言語一覧、翻訳テキスト、Wiki の内容から生成されます。これらを編集した後は生成コマンドを実行してください。検証では古い生成結果を検出します。カードの文章やナビゲーションを変更するときは、すべての言語を確認してください。

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
