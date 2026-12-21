[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Deutsch](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-de) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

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
