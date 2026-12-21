<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="言語">🌐</a></p>

<!-- presentation:end -->

> 初期の自動翻訳。流暢な話者によるレビューが依然として必要です。

# 使用法

## スカウト 1 人

所有する騎兵ユニットを 1 つ選択し、**自動** をクリックします。ツールチップは **自動探索する** です。この部隊は既知の地形の辺境に沿ってアクセス可能な土地を探索し、受動的スタンスを使用します。探索が停止すると、以前の姿勢が復元されます。

## 分隊

所有する騎兵ユニットをいくつか選択し、**自動** を 1 回クリックします。ツールチップは **部隊で自動探索する** です。彼らは目的地を共有し、ゲームのクローズドコラムフォーメーションを使用します。大きく離れたメンバーが続行前に集まり、分隊はメンバーを待ちます。

個別にアクティブ化すると、個別の分隊が作成されます。混合選択は、適格な騎兵のみに影響します。歩兵、民間人、商人、外国部隊は探索には派遣されない。

## 停止またはリダイレクト

選択した騎兵がすでに探索している場合は、もう一度 **自動** をクリックします。ツールチップは **自動探索を停止する** になります。通常の手動命令でも、受信者の自動探索がキャンセルされます。 1 人のメンバーを指揮しても、分隊の残りのメンバーはキャンセルされません。

## 制限

この MOD は、未踏の地形を明らかにしたり、隠れた敵を調べたり、偵察兵の生存を保証したりするものではありません。既知の敵対的な領域を回避し、一時的なルートの失敗後に別の目的地を試み、適切な探査目標が残っていない場合は停止します。ユニットに乗り込んだり、水を渡ったりしません。

スカウトが予期せず停止した場合は、[トラブルシューティング](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ja) を参照してください。
