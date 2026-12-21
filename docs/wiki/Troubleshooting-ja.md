<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/header.svg?v=c71d1aaf60f7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg?v=7e83958140a8" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg?v=2631a6468143" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg?v=2d100cff9d64" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg?v=08f35e835009" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="言語">🌐</a></p>

<!-- presentation:end -->

# トラブルシューティング

## 自動 ボタンがありません

基本ゲーム後に Auto Explorer が有効になっていることを確認し、再起動して、所有する騎兵または偵察船を選択します。他の船、騎馬商人、および騎兵以外の陸上ユニットは除外されます。混合選択では、適格なスカウトが存在する場合にコマンドが表示されます。バッジはゲーム言語に翻訳される場合があります。

## 互換性がないか、MOD が見つかりません

0 A.D. 0.28.0を使用してください。基本ゲームと Auto Explorer を一緒に有効にします。手動インストールの場合は、ユーザー MOD ディレクトリの直下に `local-autoscout/mod.json` が存在することを確認してください。依存関係のメタデータを変更する代わりに、一致するリリースをダウンロードします。

## スカウトが一時停止または停止する

分隊は、再編成、ブロックされたメンバー、またはルートを待つことができます。手動注文では、受信者の探索がキャンセルされます。完全に探索したり、アクセスできる目的地が不足したりすると、それが阻止される可能性があります。騎兵は水を渡ることができません。偵察船は、ターゲットの近くに十分な深さのマージンを探索する必要があり、分断された海や湖の間の陸地を横切ることはできません。海軍分隊は、より遅いメンバーを待つこともあります。予想される動作については、[使用法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja) を参照してください。

未開の土地にアクセスでき、手動コマンドがないにもかかわらず、探索が繰り返し停止する場合は、マップ、ゲームと MOD のバージョン、選択したユニット、再現手順、および関連するログを報告してください。すべての停止に同じ原因があるとは考えないでください。

## アップデーターはリリースをスキップします

保存後にゲームを閉じて、`--check` または `--update` を実行します。接続とゲームの互換性を確認します。 v0.2.0 ホスト アップデーターは、翻訳カタログを受け入れる前に手動で再インストールする必要があります。失敗したアップデートでは、インストールされた MOD が保持されます。 [自動更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ja)を参照してください。

## マウスの位置またはグラフィックスの問題

この MOD では、ディスプレイのスケーリング、ウィンドウ モード、ドライバー、または GPU の選択は構成されません。これらの問題には、ゲームとデスクトップを個別に診断する必要があります。プラットフォーム、ゲームのバージョン、表示モード、解像度、スケーリング、および Auto Explorer を無効にした場合にも問題が発生するかどうかを報告してください。 MOD のトラブルシューティングのショートカットとしてグラフィック設定を置き換えないでください。

## ログとサポート

標準の Linux Flatpak プロファイルでは、ログは通常、`~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` の下にあります。カスタム パスは異なる場合があります。共有する前にログを確認し、個人データを削除してください。再現可能なレポートには [問題テンプレート](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) を使用してください。

## 負傷したユニットは撤退も再開もしない

AutoExplorer のオプション、ヘルスしきい値、および自身のヒーラーがそのユニットを回復できるかどうかを確認してください。手動コマンドは 10 秒間退却を抑制します。相性の良いヒーラーがいないと回復は始まりません。ネイティブの実行と経路探索を使用するため、ヒーラーが到達できない場合や忙しい場合、治癒が遅れる可能性があります。回復中にすべてのヒーラーが消滅した場合、ユニットは待機します。すぐに主導権を握る命令を出しなさい。保存された作業は、設定された回復しきい値を超えた後にのみ再開されます。リカバリを無効にすると、保存されたタスクが再開されます。

## 通知が多すぎる、または予期しない探索ルート

検出通知を無効にするか、AutoExplorer オプションで別のデフォルト モードを選択します。モード コマンドは、アクティブな分隊をまとめて変更します。ツールチップには現在の設定が表示されます。長距離ルーティングでは、より遠い既知のフロンティアが優先され、立ち入り禁止の地形を越えたり、隠された情報を明らかにしたりすることはできません。

## チェストや難破船は収集されません

AutoExplorer オプションで自動宝物収集を有効にし、探索をアクティブにします。実際の自然の宝物のみが資格を持ちます。装飾的な難破船や通常の資源鉱床は、この方法では収集できません。ターゲットは現在表示されており、中立か所有者であり、探索範囲内で敵の領域の外にあり、その探索者のネイティブの移動クラスが到達可能である必要があります。水を渡ったチェストには、到達可能な海軍コレクターが必要です。騎兵は海を渡れない。

体力を回復したり危険を回避したユニットは集まりません。別の分隊がすでにターゲットを予約している可能性があります。停止したパスはタイムアウトになり、60 秒待ってから再試行します。競合するプレイヤーが最初に同じ宝物を収集する場合があります。ネイティブの報酬処理により、報酬の重複を防ぎます。

## 探検家たちはより安全なルートを待っています

近くに見える武装した敵や最近の探索者のダメージを確認してください。分隊は待機中も有効な状態を維持し、脅威が移動したり、非表示になったり、記憶された領域が期限切れになったりした後に再試行します。チェストは到達可能ですが、ルートが危険を横切るため拒否される場合があります。ネイティブの手動コマンドは常に即座に制御を取得します。

AutoExplorer のオプションは、ダメージ記憶と目に見える敵の回避を個別に無効にします。メモリのデフォルトは 120 秒と 48 メートルです。目に見える敵には、武器の射程と足跡のクリアランスを超えて 24 メートルのマージンが与えられます。狭い通路の場合は、必要に応じてこれらの値を下げます。メモリを無効にすると、その記録は消去されます。ヒーラーへの回復が優先され、これらの探索保護手段によって再ルートされることはありません。

## 分隊は引き続きルートまたはエリアを共有します

個別の探索アクティベーションを作成します。一緒にアクティブ化されたユニットは、移動ドメインごとに同じ分隊に属します。陸上部隊と水上部隊は別々に調整します。より強力なエリア分離が必要な場合は、AutoExplorer オプションで必要な分離メモリまたはカバレッジ メモリを増やします。

この機能は、排他的な領域を確保することなく、補完的な目的地と回廊を優先します。狭い通路、限られた安全なフロンティア、ネイティブの経路探索、安全な避難場所が依然として重なる可能性があります。移動中の分隊は、次の目的地の選択時に更新された設定を採用します。一時停止された分隊はライブクレームをリリースしますが、すでに観察されたポジションは有効期限が切れるまでカバレッジメモリに残ります。補完ルートを無効にすると、そのメモリがクリアされ、以前のルーティング設定が復元されます。
