<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/hero.svg?v=a2e2d6a7e380" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg?v=7e83958140a8" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg?v=2631a6468143" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg?v=2d100cff9d64" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg?v=08f35e835009" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="言語">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/scout.svg?v=08a69222b9b9" width="270" alt="1騎で探索"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/squad.svg?v=b361233d8b8a" width="270" alt="一緒に移動"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/control.svg?v=7e06c26f8e9c" width="270" alt="指揮はあなたの手に"></a>
</p>

<!-- presentation:end -->

# Auto Explorer ウィキ

Auto Explorer は、**0 A.D. 0.28.0** で所有する騎兵隊と偵察船の自動探索を追加します。スカウトを 1 人送信するか、複数のスカウトを選択して一緒に探索します。この独立したコミュニティ MOD は MIT の下でライセンスされています。

## ここから始めましょう

| ドキュメント | 内容 |
| --- | --- |
| [インストール](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ja) | MOD をインストールし、その依存関係を有効にします。 |
| [使用方法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja) | 単独で探索したり、分隊を使用したり、手動制御を再開したりできます。 |
| [自動アップデート](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ja) | オプションの Linux Flatpak ランチャー統合。 |
| [トラブルシューティング](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ja) | 不足しているコマンド、互換性のない MOD、中断された探索。 |
| [ローカリゼーション](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ja) | ゲームの翻訳と翻訳された Wiki ページ。 |
| [開発](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja) | アーキテクチャ、テスト、コントリビューション、リリース。 |

## サポートされている動作

所有する騎兵と、`Ship` クラスと `ScoutShip` クラスの両方の船のみが探索できます。騎馬貿易商、漁船、貿易船、その他の軍艦、および外国部隊は除外されます。混合選択では、別々の陸戦分隊と海軍分隊が作成され、不適格なユニットは既存のタスクに残されます。手動コマンドは、受信者の探索のみをキャンセルします。

陸上チームは、ゲームのクローズド コラム フォーメーションを使用します。海軍分隊は母艦の移動を通じて目的地を共有し、待機するか再編成して一緒に留まります。スカウトは、隠された情報を明らかにすることなく、すでに探索された地形の境界をたどります。船は、アクセス可能な海、川、湖など、海岸線の縁を調査して水深 1 メートル以上の水をターゲットにします。ネイティブ パスファインディングはルートと障害物を処理します。ブロックされた宛先は再試行されます。所有する回復可能な軍隊と村人は、体力が 30% のときに最も近い互換性のある自分のヒーラーに自動的に退却し、85% になったときに以前のタスクを再開できます。制限と機能は両方とも構成可能です。探索者は回復中に探索を一時停止し、その後チームに戻ります。 3 つのルーティング モード、選択ステータス、および目に見える発見通知は、偵察の管理に役立ちます。マルチプレイヤーは未検証のままであり、一致する MOD が必要です。

アクティブな探索者に対しては、自動宝物収集が有効になります。分隊メンバーは、ネイティブの移動が到達できる近くに見える宝箱、積荷、難破船の宝物を収集し、その後、探索に戻ります。 AutoExplorer オプションで収集を無効にします。装飾用の難破船や通常の資源鉱床は宝物ではありません。

ダメージメモリと目に見える敵のリスク評価により、探索者は危険なエリアや宝物の迂回路を回避できます。どちらも AutoExplorer オプションで構成できます。安全な既知の目的地が存在しない場合、分隊は探索を終了せずに待機して再試行します。

補完的なルートは、別々の分隊がさまざまなエリアをカバーするのに役立ちます。陸上部隊と水上部隊は、現在の目的地、ルート回廊、最近観察された動きを使用して個別に調整します。調整はデフォルトで有効になっており、設定可能な分離およびカバレッジ メモリが使用されます。狭い通路や限られた安全な境界線でも、引き続き共有することができます。

## ドキュメントの言語

英語がデフォルトの正規ドキュメントです。言語セレクターは、同じ 7 つのドキュメント トピックを米国英語で提供し、MOD でサポートされている 27 の翻訳ロケールすべて (イギリス英語を含む) を提供します。 Wiki エディションでは、実際の MOD カタログと照合してチェックされた、`docs/wiki-locales.json` のロケール リストが使用されます。 GitHub やゲーム言語に基づいてページが自動的に切り替わることはありません。

新しい翻訳版は自動翻訳で作成されているため、流暢な話者によるレビューが必要です。カバレッジとナビゲーションのチェックは言語の正確さを証明するものではありません。

[リリース](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [ソースコード](https://github.com/ItsAnunesS/0ad-autoexplorer) | [問題を報告する](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
