<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/header.svg?v=c71d1aaf60f7" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/download.svg?v=7e83958140a8" width="180" alt="ダウンロード"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/guide.svg?v=2631a6468143" width="180" alt="ガイドを読む"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/issues.svg?v=2d100cff9d64" width="180" alt="問題を報告"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ja/contribute.svg?v=08f35e835009" width="180" alt="開発に参加"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ja"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/jp.svg" width="34" height="26" alt="日本語" title="日本語"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="言語">🌐</a></p>

<!-- presentation:end -->

> 初期の自動翻訳。流暢な話者によるレビューが依然として必要です。

# 自動更新

オプションの外部アップデータは、**Linux Flatpak** (`com.play0ad.zeroad`) および Python 3 をサポートします。他のインストールでは、`.pyromod` パッケージを手動で使用できます。まず[インストール](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ja)を使用してMODをインストールします。

## ランチャー統合を有効にする

[最新リリース](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) から `autoexplorer-updater.py` をダウンロードし、次を実行します。

```sh
python3 autoexplorer-updater.py --install-launcher
```

通常の 0 A.D. デスクトップ エントリは、ゲームを開始する前に安定したリリースをチェックします。直接の `flatpak run` コマンドは、このランチャーをバイパスします。サービスまたはスケジュールされたタスクがインストールされていません。

## チェックとリカバリ

アップデーターは、インストールされているゲームのバージョン、リリースのチェックサム、アーカイブ パス、およびメタデータをチェックします。アクティブ化する前に古い MOD をバックアップし、アクティブ化に失敗した場合は復元します。ダウンロード中のゲームの開始時など、ゲーム インスタンスの実行中は更新が延期されます。オフラインで起動すると、インストールされた MOD が保持され、ゲームが開始されます。

プレリリースのインストール、バージョンのダウングレード、開発チェックアウトの置き換え、ホスト アップデーター コードの自動更新は行われません。 HTTPS とリポジトリの所有権は信頼境界を提供します。チェックサムは破損したダウンロードを検出します。

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

バックアップ: `~/.local/share/0ad-autoexplorer/backups/`。

## 古いアップデータをアップグレードする

v0.2.0 アップデータは、`l10n/` を含むパッケージを拒否し、現在の MOD を保持します。現在のアップデーター アセットをダウンロードし、`--install-launcher` を再度実行します。アップデーターは、ダウンロードされたホスト コードを意図的に実行して自身を置き換えることはありません。

## 元のランチャーを復元する

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

これにより、以前のデスクトップ エントリが復元され、MOD はアンインストールされません。アップデートの失敗については、[トラブルシューティング](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ja)を参照してください。
