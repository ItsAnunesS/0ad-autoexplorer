[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [English (United Kingdom)](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-en-GB) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

# Automatic updates

The optional external updater supports **Linux Flatpak** (`com.play0ad.zeroad`) and Python 3. Other installations can use the `.pyromod` package manually. Install the mod first using [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-en-GB).

## Enable launcher integration

Download `autoexplorer-updater.py` from the [latest release](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) and run:

```sh
python3 autoexplorer-updater.py --install-launcher
```

The regular 0 A.D. desktop entry checks stable releases before starting the game. Direct `flatpak run` commands bypass this launcher. No service or scheduled task is installed.

## Checks and recovery

The updater checks the installed game version, release checksum, archive paths, and metadata. It backs up the old mod before activation and restores it if activation fails. It postpones updates while a game instance is running, including when a game starts during download. An offline launch keeps the installed mod and still starts the game.

It does not install prereleases, downgrade versions, replace a development checkout, or update host updater code automatically. HTTPS and repository ownership provide the trust boundary; checksums detect damaged downloads.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Backups: `~/.local/share/0ad-autoexplorer/backups/`.

## Upgrade an older updater

The v0.2.0 updater rejects packages containing `l10n/` and preserves the current mod. Download the current updater asset and run `--install-launcher` again. The updater intentionally never executes downloaded host code to replace itself.

## Restore the original launcher

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

This restores the previous desktop entry and does not uninstall the mod. See [Troubleshooting](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-en-GB) for update failures.
