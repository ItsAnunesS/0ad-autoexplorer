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
