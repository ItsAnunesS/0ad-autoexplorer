<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/header.svg?v=c71d1aaf60f7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg?v=7e83958140a8" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg?v=2631a6468143" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg?v=2d100cff9d64" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg?v=08f35e835009" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="言語">🌐</a></p>

<!-- presentation:end -->

# 使用法

## スカウト 1 人

所有する騎兵ユニットまたは偵察船を 1 つ選択し、**自動** をクリックします。ツールチップは **自動探索する** です。騎兵隊は土地を探索します。偵察船は水域を探索します。他の船級は除きます。スカウトは受動的スタンスを使用し、探索が停止すると以前のスタンスが復元されます。

## 分隊

対象となるユニットをいくつか選択し、**自動** を 1 回クリックします。ツールチップは **部隊で自動探索する** です。両方のタイプが選択されている場合、1 回のアクティブ化で騎兵分隊と別の海軍分隊が作成されます。各分隊は独自の目的地を共有し、大きく離れた場合は再集合し、メンバーを待ちます。

騎兵隊はゲームのクローズドコラムフォーメーションを使用します。艦艇は陸上の陣形を使用できないため、海軍分隊は共通の目的地に向けて固有の艦艇グループの移動を使用します。個別にアクティブ化すると、独立した分隊が作成されます。歩兵、民間人、騎馬貿易商、漁船、貿易船、その他の軍艦、および外国部隊は既存の任務を継続します。

## 停止またはリダイレクト

選択した対象ユニットが既に探索されている場合は、もう一度 **自動** をクリックします。ツールチップは **自動探索を停止する** になります。通常の手動コマンドも受信者の探索をキャンセルします。 1 人のメンバーを指揮すると、その分隊の残りと他の分隊はアクティブなままになります。

## 制限

この MOD は、隠された地形を明らかにしたり、隠された水深や敵の所有権を読み取ることはありません。海軍の目的地には、少なくとも 1 メートルの水深と、船舶の移動許可に相当するすでに探査されたマージンが必要です。海、アクセス可能な川、湖が対象となります。これは水フィルターであり、海水検出器ではありません。船は陸地を探索することはなく、騎兵は水を探索することはありません。

ネイティブ パスファインディングは、海岸線、障害物、接続されたルートを処理します。到達できない宛先は一時的にブロックされ、別のターゲットが試行されます。この MOD は、自動的に乗船、荷降ろし、漁獲、または取引を行ったり、完全なカバーを保証したり、偵察兵の生存を保証したりするものではありません。偵察船にはすでに乗客が乗っている場合があります。探索してもそれらは変わりません。

スカウトが予期せず停止した場合は、[トラブルシューティング](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ja) を参照してください。

## 自動回復

ネイティブ ゲーム オプションを開き、AutoExplorer カテゴリを選択します。回復は、探索していないユニットを含む、所有する回復可能な部隊と村人に対してデフォルトで有効になっています。体力が 30% 以下の場合、ユニットは最も近い互換性のある自身のヒーラーに向かって走り、治癒範囲内で待機します。ヒーラーは通常の動作を保ちます。 MOD は同盟のヒーラーを盗んだり、ヒーラーの手動命令を置き換えたりすることはありません。

体力が 85% になると、ユニットは収集、建設、移動、戦闘などの保存された命令キューを再開します。代わりに、探検家が元のチームに戻ります。両方のパーセンテージを変更するか、オプションで回復を無効にします。再開制限は後退制限を超える必要があります。無効な組み合わせでは 30% と 85% が使用されます。

ダメージが発生したときにヒーラーがいない場合、ユニットは現在の命令を維持します。退却が始まった後にヒーラーがいなくなった場合、別のヒーラーを探します。何も残っていない場合は、利用可能になるまで待機するか、手動で注文します。手動コマンドは回復をキャンセルし、10 秒間優先されます。リカバリは損傷イベントに反応し、機能を有効にします。アイドル状態の軍隊を継続的にスキャンするわけではありません。ネイティブ パスファインディングは、ヒーラーに到達できるかどうかを判断します。回復は生存を保証するものではありません。

## 探索モードとステータス

モード ボタンは、選択したアクティブな分隊全体をこれらのモードに切り替えます。分隊メンバーを 1 人選択すると、その分隊が変更されます。別々の陸上部隊と海軍部隊は別々のままです。オプション カテゴリは、新しい分隊のデフォルトを設定します。

| モード | ルーティング設定 |
| --- | --- |
| バランスの取れた | 近くのフロンティアは、周囲の未踏の空間によって重み付けされます。 |
| 近くの | 最も近い既知のフロンティアから周囲のエリアを最初にカバーします。 |
| 長距離 | より遠くに知られたフロンティアを開拓し、偵察をより早く拡大します。 |

モードは、移動速度、視界、地形の適格性ではなく、目的地の好みを変更します。騎兵隊は依然として陸上に留まり、偵察船は水上に留まります。 自動 ツールチップは、探索、再編成、危険の回避、別のルートの待機、または到達可能なフロンティアがないことを報告します。回復アイコンは、選択した回復ユニットの退却、体力の回復、またはヒーラーの待機を報告します。

## 発見通知

アクティブな探索者は、ローカル チャットで食べ物、魚、木、石、金属、目に見える敵の中心地を地図座標とともに報告できます。 AutoExplorer オプションでこれらの通知を無効にします。探索者の視界内に現在表示されているエンティティのみが対象となります。霧化されたエンティティや非表示のエンティティは検査されません。通知はプレーヤーにとってローカルなものであり、対戦相手に送信されるメッセージではありません。

最初のスキャンでベースラインが確立されます。後続のスキャンはシミュレーション 2 秒ごとに実行され、128 メートルのグリッド セル内の同じ種類のリソースをマージし、敵の中心に優先順位を付け、15 秒ごとに最大 1 つの通知を発します。クールダウン中の発見は、遅延フラッドなしでマージされます。記録の上限はプレーヤーあたり 1,024 エリアです。通知はアクティブな探索者による最初の観察を意味し、必ずしもプレイヤーがこれまでに見たことのないリソースであるとは限りません。
