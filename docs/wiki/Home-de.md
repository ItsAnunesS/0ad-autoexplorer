<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/hero.svg?v=920159e0fb22" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/download.svg?v=37c7535d5336" width="180" alt="Herunterladen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/guide.svg?v=3ce5b512e57d" width="180" alt="Lesen Sie die Anleitung"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/issues.svg?v=b563ccc5799d" width="180" alt="Ein Problem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/contribute.svg?v=7e674ad59665" width="180" alt="Mitmachen"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/de.svg" width="34" height="26" alt="Deutsch" title="Deutsch"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Sprachen">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/scout.svg?v=6169275064a8" width="270" alt="Ein Scout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/squad.svg?v=d515dae2001a" width="270" alt="Gemeinsam bewegen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/control.svg?v=d4b740e46618" width="270" alt="Sie behalten die Kontrolle"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer fügt in **0 A.D. 0.28.0** die automatische Erkundung für eigene Kavallerie- und Aufklärungsschiffe hinzu. Senden Sie einen Scout oder wählen Sie mehrere aus, um sie gemeinsam zu erkunden. Dieser unabhängige Community-Mod ist unter MIT lizenziert.

## Beginnen Sie hier

| Dokumentation | Zweck |
| --- | --- |
| [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-de) | Installiere den Mod und aktiviere seine Abhängigkeiten. |
| [Verwendung](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-de) | Erkunden Sie alleine, nutzen Sie Trupps und nehmen Sie die manuelle Kontrolle wieder auf. |
| [Automatische Updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-de) | optionale Linux-Flatpak-Launcher-Integration. |
| [Fehlerbehebung](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-de) | fehlende Befehle, inkompatible Mods und unterbrochene Erkundung. |
| [Lokalisierung](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-de) | Spielübersetzungen und übersetzte Wiki-Seiten. |
| [Entwicklung](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de) | Architektur, Tests, Beiträge und Veröffentlichungen. |

## Unterstütztes Verhalten

Nur eigene Kavallerie und Schiffe der Klassen `Ship` und `ScoutShip` können erkunden. Ausgenommen sind berittene Händler, Fischerboote, Handelsschiffe, andere Kriegsschiffe und ausländische Einheiten. Durch gemischte Auswahlen werden getrennte Land- und Marinetrupps gebildet und nicht wählbare Einheiten bleiben bei ihren bestehenden Aufgaben. Manuelle Befehle brechen die Erkundung nur für ihre Empfänger ab.

Landtrupps verwenden die geschlossene Kolonnenformation des Spiels. Marinetrupps teilen Ziele durch einheimische Schiffsbewegungen und warten oder gruppieren sich neu, um zusammen zu bleiben. Scouts folgen bereits erkundeten Geländegrenzen, ohne versteckte Informationen preiszugeben. Schiffe zielen auf Gewässer mit einer Tiefe von mindestens einem Meter und einem erkundeten Küstenstreifen, einschließlich zugänglicher Meere, Flüsse und Seen. Native Pathfinding verarbeitet Routen und Hindernisse; Blockierte Ziele werden erneut versucht. Eigene heilbare Truppen und Dorfbewohner können sich bei 30 % Gesundheit automatisch zum nächstgelegenen kompatiblen eigenen Heiler zurückziehen und bei 85 % ihre vorherigen Aufgaben wieder aufnehmen. Sowohl die Grenzwerte als auch die Funktion sind konfigurierbar. Forscher unterbrechen die Erkundung während der Erholung und schließen sich dann wieder ihrem Trupp an. Drei Routing-Modi, Auswahlstatus und sichtbare Entdeckungsbenachrichtigungen helfen bei der Verwaltung des Scoutings. Der Mehrspielermodus bleibt nicht validiert und erfordert passende Mods.

Für aktive Entdecker ist die automatische Schatzsammlung aktiviert. Ein Truppmitglied sammelt in der Nähe sichtbare Truhen, Fracht und Schiffswrackschätze, die die einheimische Bewegung erreichen kann, und begibt sich dann wieder auf die Erkundung. Deaktivieren Sie die Sammlung in den AutoExplorer-Optionen. Dekorative Wracks und gewöhnliche Rohstoffvorkommen sind keine Schätze.

Schadensspeicher und sichtbare Risikobewertung des Feindes helfen Entdeckern, gefährliche Gebiete und Schatzumwege zu vermeiden. Beide sind in den AutoExplorer-Optionen konfigurierbar. Wenn kein sicheres bekanntes Ziel vorhanden ist, wartet die Truppe und versucht es erneut, anstatt die Erkundung zu beenden.

Komplementäre Routen helfen einzelnen Trupps dabei, verschiedene Gebiete abzudecken. Land- und Wassertrupps koordinieren sich unabhängig voneinander anhand ihrer aktuellen Ziele, Routenkorridore und kürzlich beobachteten Bewegungen. Die Koordination ist standardmäßig aktiviert, mit konfigurierbarem Trennungs- und Abdeckungsspeicher; Enge Passagen und begrenzte sichere Grenzen können weiterhin geteilt werden.

## Dokumentationssprachen

Englisch ist die Standard- und kanonische Dokumentation. Die Sprachauswahl bietet dieselben sieben Dokumentationsthemen in US-Englisch und alle 27 von der Mod unterstützten Übersetzungsgebietsschemas, einschließlich britischem Englisch. Wiki-Editionen verwenden die Gebietsschemaliste in `docs/wiki-locales.json`, die mit den tatsächlichen Mod-Katalogen verglichen wird. Die Seiten wechseln nicht automatisch basierend auf Ihrem GitHub oder Ihrer Spielsprache.

Neue übersetzte Ausgaben wurden mit automatisierter Übersetzung erstellt und müssen von Sprechern überprüft werden, die fließend sprechen. Abdeckungs- und Navigationsprüfungen beweisen nicht die sprachliche Genauigkeit.

[Veröffentlichungen](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Quellcode](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Ein Problem melden](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
