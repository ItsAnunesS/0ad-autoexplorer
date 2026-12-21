<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/header.svg?v=c71d1aaf60f7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg?v=7e83958140a8" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg?v=2631a6468143" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg?v=2d100cff9d64" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg?v=08f35e835009" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="言語">🌐</a></p>

<!-- presentation:end -->

# インストール

**0 A.D. 0.28.0** を使用してください。リリースでは、まさにこのゲームの依存関係が固定されています。互換性チェックをバイパスするために依存関係を編集しないでください。

1. [最新リリース](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) から `.pyromod` パッケージをダウンロードします。
2. 0 A.D. で開き、パッケージをインストールします。
3. MOD マネージャーで、**0 A.D. Empires Ascendant** を有効にし、次に **Auto Explorer** を有効にします。
4. 設定を保存し、ゲームを再起動します。
5. シングルプレイヤー マッチを開始し、所有する騎兵または偵察船を選択し、**自動** コマンドを探します。ラベルとツールチップはゲーム言語に従います。

偵察船は村フェーズのドックから入手できます。それらの具体的な名前は文明によって異なります。他の船クラスは自動探査を受け取りません。

## 手動インストール

パッケージをユーザー MOD ディレクトリの下の `local-autoscout` に抽出します。このフォルダーには、別のネストされたフォルダーを含めずに、`mod.json` が直接含まれている必要があります。

| プラットフォーム | 典型的なディレクトリ |
| --- | --- |
| リナックス | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux フラットパック | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| ウィンドウズ | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

カスタム XDG パスとポータブル インストールは異なる場合があります。ゲームのシステム インストールにファイルをコピーしないでください。インストールされている MOD を置き換える前に、マッチを保存してゲームを閉じてください。

MOD を無効にするには、MOD マネージャーで Auto Explorer の選択を解除し、保存して再起動します。 MOD で作成されたセーブとリプレイは、互換性のあるバージョンを有効にして開く必要があります。

次へ: [使用方法](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ja) または [自動更新](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ja)。
