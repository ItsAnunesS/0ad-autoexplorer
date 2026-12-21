[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [日本語](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ja) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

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
