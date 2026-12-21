<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/header.svg?v=9939b44dbb05" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/download.svg?v=70ed37d3aeda" width="180" alt="Download"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/guide.svg?v=8dff9cae3ee0" width="180" alt="Read the guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/issues.svg?v=7c81a40f1950" width="180" alt="Report an issue"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/en_US/contribute.svg?v=d0b42464e15c" width="180" alt="Contribute"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Languages">🌐</a></p>

<!-- presentation:end -->

# Automatic updates

The optional external updater supports **Linux Flatpak** (`com.play0ad.zeroad`) and Python 3. Other installations can use the `.pyromod` package manually. Install the mod first using [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation).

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

This restores the previous desktop entry and does not uninstall the mod. See [Troubleshooting](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting) for update failures.
