<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/header.svg?v=4e6b831d6843" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/download.svg?v=37c7535d5336" width="180" alt="Herunterladen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/guide.svg?v=3ce5b512e57d" width="180" alt="Lesen Sie die Anleitung"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/issues.svg?v=b563ccc5799d" width="180" alt="Ein Problem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/contribute.svg?v=7e674ad59665" width="180" alt="Mitmachen"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/de.svg" width="34" height="26" alt="Deutsch" title="Deutsch"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Sprachen">🌐</a></p>

<!-- presentation:end -->

> Erste automatisierte Übersetzung. Eine Überprüfung durch fließende Redner ist noch erforderlich.

# Lokalisierung

## Im Spiel

Der Laufzeitbefehlstext verwendet `translateWithContext("Auto Explorer", "Complete English message")`. Das Spiel wählt das aktive Gebietsschema aus und stellt das englische Fallback bereit. Einzel-, Trupp- und Stoppaktionen sind separate vollständige Nachrichten; Übersetzte Fragmente dürfen nicht zu grammatikalischen Sätzen zusammengefügt werden.

`mod/l10n/` enthält Kataloge für alle 27 Übersetzungsgebietsschemas, die im unterstützten 0 A.D. 0.28.0-Build ausgeliefert werden. Als Quelle dient US-Englisch. Erste Übersetzungen müssen von Sprechern überprüft werden, die fließend sprechen. Der Mod-Name und die Metadaten bleiben englisch, da der Mod-Selektor die Metadaten wörtlich anzeigt. Die CLI-Ausgabe des Host-Updaters bleibt ebenfalls englisch.

Nach Änderung der Quellmeldungen:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Aktualisieren Sie jede PO-Datei in der Zielsprache vor der Validierung. Die Prüfungen lehnen veraltete Vorlagen, fehlende oder veraltete Nachrichten, leere Übersetzungen, doppelte Einträge und unscharfe Einträge ab. `msgfmt --check` bietet eine zusätzliche Gettext-Syntaxprüfung, sofern verfügbar. Die native GUI-Probe prüft das tatsächliche Laden und Fallback des Wörterbuchs. es beweist nicht die sprachliche Qualität.

## Im Wiki

Englische Seiten verwenden Namen ohne Suffix, mit `Home` als Einstiegspunkt. Jedes andere unterstützte Gebietsschema verfügt über einen vollständigen Satz von Seiten mit einem Gebietsschemasuffix, zum Beispiel `Installation-pt-BR` und `Installation-ja`. Das Wiki deckt US-Englisch sowie alle Gebietsschemata mit einem PO-Katalog in `mod/l10n/` ab, einschließlich britischem Englisch. `docs/wiki-locales.json` zeichnet muttersprachliche Namen und stabile Seitensuffixe auf. In der gemeinsamen Seitenleiste werden zunächst englischsprachige Themen angezeigt, gefolgt von Spracheinstiegspunkten.

Jede Inhaltsseite enthält einen Link zu ihrer englischen Ausgabe und zur Sprachauswahl des Themas auf der Seite „Sprachen“. Dieser Selektor verweist in jeder Sprache direkt auf dasselbe Thema. GitHub hostet separate Seiten; Dieses Projekt bietet explizite Navigation anstelle der automatischen Gebietsschemaerkennung. Wiki-Übersetzungen werden unabhängig vom PO-Nachrichtentext des Spiels als Markdown beibehalten, während die unterstützten Gebietsschemasätze übereinstimmen müssen.

Wenn Sie ein Mod-Gebietsschema hinzufügen, aktualisieren Sie das Wiki-Gebietsschema-Manifest, übersetzen Sie alle sieben Dokumentationsthemen und aktualisieren Sie die Seitennavigation, die Sprachauswahl und die Seitenleiste. Die Wiki-Tests vergleichen die Abdeckung mit den tatsächlichen Mod-Katalogen, validieren Ziele und technische Beispiele und lehnen fehlende Locale-Editionen ab. Wenn Sie eine Seite ändern, aktualisieren Sie vor der Veröffentlichung jede vorhandene Übersetzung. Erste automatisierte Übersetzungen müssen von Sprechern überprüft werden, die fließend sprechen; Automatisierte Prüfungen überprüfen Struktur und Abdeckung, nicht Bedeutung oder Terminologie.

Quelle und Veröffentlichungshinweise: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Wiederherstellung, Modi und Entdeckungen

Die Kategorie der nativen Optionen, der Erkundungsstatus, die Modusbezeichnungen, der Wiederherstellungsstatus und die Erkennungshinweise verwenden dieselben kontextbezogenen Kataloge wie der Erkundungsbefehl. Behalten Sie beim Übersetzen von Hinweisen benannte Koordinatenplatzhalter genau bei. Konfigurationsschlüssel, Netzwerkbefehlskennungen und Simulationsstatuscodes bleiben auf Englisch; Es handelt sich nicht um benutzerorientierte Etiketten.
