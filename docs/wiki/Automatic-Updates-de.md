<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/header.svg?v=4e6b831d6843" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/download.svg?v=37c7535d5336" width="180" alt="Herunterladen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/guide.svg?v=3ce5b512e57d" width="180" alt="Lesen Sie die Anleitung"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/issues.svg?v=b563ccc5799d" width="180" alt="Ein Problem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/contribute.svg?v=7e674ad59665" width="180" alt="Mitmachen"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/de.svg" width="34" height="26" alt="Deutsch" title="Deutsch"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Sprachen">🌐</a></p>

<!-- presentation:end -->

> Erste automatisierte Übersetzung. Eine Überprüfung durch fließende Redner ist noch erforderlich.

# Automatische Updates

Der optionale externe Updater unterstützt **Linux Flatpak** (`com.play0ad.zeroad`) und Python 3. Andere Installationen können das Paket `.pyromod` manuell verwenden. Installiere den Mod zuerst mit [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-de).

## Launcher-Integration aktivieren

Laden Sie `autoexplorer-updater.py` von der [neuesten Version](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) herunter und führen Sie Folgendes aus:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Der reguläre Desktop-Eintrag 0 A.D. überprüft stabile Versionen, bevor das Spiel gestartet wird. Direkte `flatpak run`-Befehle umgehen diesen Launcher. Es ist kein Dienst oder geplante Aufgabe installiert.

## Kontrollen und Wiederherstellung

Der Updater überprüft die installierte Spielversion, die Release-Prüfsumme, Archivpfade und Metadaten. Es sichert den alten Mod vor der Aktivierung und stellt ihn wieder her, wenn die Aktivierung fehlschlägt. Es verschiebt Aktualisierungen, während eine Spielinstanz ausgeführt wird, auch wenn ein Spiel während des Downloads startet. Bei einem Offline-Start bleibt der installierte Mod erhalten und das Spiel wird trotzdem gestartet.

Es installiert keine Vorabversionen, führt kein Downgrade von Versionen durch, ersetzt keinen Entwicklungs-Checkout und aktualisiert den Host-Updater-Code nicht automatisch. HTTPS und Repository-Besitz bilden die Vertrauensgrenze; Prüfsummen erkennen beschädigte Downloads.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Sicherungen: `~/.local/share/0ad-autoexplorer/backups/`.

## Aktualisieren Sie einen älteren Updater

Der v0.2.0-Updater lehnt Pakete ab, die `l10n/` enthalten, und behält den aktuellen Mod bei. Laden Sie das aktuelle Updater-Asset herunter und führen Sie `--install-launcher` erneut aus. Der Updater führt absichtlich niemals heruntergeladenen Hostcode aus, um sich selbst zu ersetzen.

## Stellen Sie den ursprünglichen Launcher wieder her

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Dadurch wird der vorherige Desktop-Eintrag wiederhergestellt und der Mod nicht deinstalliert. Informationen zu Aktualisierungsfehlern finden Sie unter [Fehlerbehebung](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-de).
