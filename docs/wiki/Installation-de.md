<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/header.svg?v=4e6b831d6843" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/download.svg?v=37c7535d5336" width="180" alt="Herunterladen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/guide.svg?v=3ce5b512e57d" width="180" alt="Lesen Sie die Anleitung"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/issues.svg?v=b563ccc5799d" width="180" alt="Ein Problem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/contribute.svg?v=7e674ad59665" width="180" alt="Mitmachen"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/de.svg" width="34" height="26" alt="Deutsch" title="Deutsch"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Sprachen">🌐</a></p>

<!-- presentation:end -->

# Installation

Verwenden Sie **0 A.D. 0.28.0**. Veröffentlichungen fixieren genau diese Spielabhängigkeit; Bearbeiten Sie die Abhängigkeit nicht, um Kompatibilitätsprüfungen zu umgehen.

1. Laden Sie das `.pyromod`-Paket von der [neuesten Version](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) herunter.
2. Öffnen Sie es mit 0 A.D., um das Paket zu installieren.
3. Aktivieren Sie im Mod-Manager **0 A.D. Empires Ascendant** und dann **Auto Explorer**.
4. Speichern Sie die Konfiguration und starten Sie das Spiel neu.
5. Starten Sie ein Einzelspielerspiel, wählen Sie eigene Kavallerie oder ein Aufklärungsschiff aus und suchen Sie nach dem Befehl **AUTO**. Die Beschriftung und der Tooltip folgen der Spielsprache.

Scout-Schiffe sind in der Dorfphase am Dock verfügbar. Ihre spezifischen Namen hängen von der Zivilisation ab. Andere Schiffsklassen erhalten keine automatische Erkundung.

## Manuelle Installation

Extrahieren Sie das Paket nach `local-autoscout` in Ihrem Benutzer-Mods-Verzeichnis. Dieser Ordner muss `mod.json` direkt enthalten, ohne einen weiteren verschachtelten Ordner.

| Plattform | Typisches Verzeichnis |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Benutzerdefinierte XDG-Pfade und tragbare Installationen können unterschiedlich sein. Kopieren Sie keine Dateien in die Systeminstallation des Spiels. Speichern Sie Ihr Spiel und schließen Sie das Spiel, bevor Sie einen installierten Mod ersetzen.

Um den Mod zu deaktivieren, deaktivieren Sie Auto Explorer im Mod-Manager, speichern Sie ihn und starten Sie ihn neu. Mit dem Mod erstellte Speicherungen und Wiederholungen sollten mit einer aktivierten kompatiblen Version geöffnet werden.

Als nächstes: [Nutzung](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-de) oder [Automatische Updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-de).
