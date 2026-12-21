<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/header.svg?v=4e6b831d6843" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/download.svg?v=37c7535d5336" width="180" alt="Herunterladen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/guide.svg?v=3ce5b512e57d" width="180" alt="Lesen Sie die Anleitung"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/issues.svg?v=b563ccc5799d" width="180" alt="Ein Problem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/contribute.svg?v=7e674ad59665" width="180" alt="Mitmachen"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/de.svg" width="34" height="26" alt="Deutsch" title="Deutsch"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Sprachen">🌐</a></p>

<!-- presentation:end -->

# Entwicklung

Verwenden Sie Node.js 24 und Python 3. Bevorzugen Sie Docker für reproduzierbare lokale Prüfungen. Der Mod hat keine NPM-Laufzeitabhängigkeiten; Release-Tools sind angeheftete Entwicklungsabhängigkeiten.

## Architektur

| Pfad | Verantwortung |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Sichtbarkeit des Kommandos, Auswahl geeigneter Kavallerie und Aufklärungsschiffe sowie lokale lokalisierte Tooltips |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministisches Routing, Squads, Stornierung und vertrauenswürdige GUI-Statusabfragen |
| `mod/l10n/` | Native Gettext-Kataloge und -Vorlagen |
| `updater/` | Optionaler externer Flatpak-Launcher-Updater |
| `tests/` | Einheiten-, Verpackungs-, Updater-, Lokalisierungs- und Wiki-Prüfungen; Einweg-Motorsonden |
| `docs/wiki/` | Überprüfte Wiki-Seitenquellen, einschließlich aller unterstützten Gebietsschema-Editionen |

Verwenden Sie native Bewegungs-APIs wieder. Die Kavallerie nutzt einheimische Formationen; Schiffe nutzen die Nullformation und die native verteilte Gruppenbewegung. Teilen Sie gemischte Auswahlen in unabhängige Land- und Marinegruppen auf. Verwenden Sie für jede Schiffsbewegungsklasse einen Abstand und mindestens einen Meter Wassertiefe bei bekannten Zielproben. Untersuchen Sie niemals versteckte Küstenproben. Native Pathfinding validiert tatsächliche Routen. Behalten Sie einen gemeinsam genutzten Spieler-Timer und behalten Sie den gespeicherten Kavalleriestatus bei.

 Sorgen Sie dafür, dass das Routing deterministisch, der Status serialisierbar und die Verarbeitung begrenzt ist. Inspizieren Sie kein verborgenes Gelände, erteilen Sie keine Befehle an fremde Einheiten und führen Sie keine heruntergeladene Host-Codeausführung durch.

## Erforderliche Prüfungen

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulationsänderungen erfordern auch einen echten 0 A.D. 0.28.0-Test, sofern verfügbar. `tests/naval-probe.js` betreibt drei echte Scout-Schiffe auf `scenarios/treasure_islands`, überprüft Wasserziele, Zusammenhalt, Erkundungsfortschritt, Trennung von der Kavallerie, unveränderte Fischereibefehle und teilweise manuelle Stornierung. Laden Sie es nach der Laufzeitkomponente in einen Einweg-Test-Mod und verwenden Sie ein isoliertes XDG-Profil; Installieren Sie niemals Sonden im Produktions-Mod. Einwegsonden dürfen nicht versendet werden. Führen Sie Lokalisierungstests aus, wenn Sie die native Lokalisierungsintegration ändern. Notieren Sie, was erfolgreich war und was nicht.

## Jede Codeänderung

Fügen Sie aussagekräftige automatisierte Tests für das geänderte Verhalten oder den geänderten Vertrag hinzu, einschließlich der Regressionsabdeckung für Korrekturen. Aktualisieren Sie die betroffene vorhandene Dokumentation und die relevanten englischen Wiki-Seiten in derselben Änderung. Aktualisieren Sie auch ihre übersetzten Gegenstücke in jedem unterstützten Gebietsschema. Diese Anforderung gilt auch für interne Änderungen: Dokumentieren Sie relevante Verträge, Einschränkungen oder Überprüfungsverfahren. Die Codeüberprüfung muss Tests, vorhandene Dokumentation und Wiki-Updates umfassen. Das Wiki-Gebietsschema-Manifest muss mit den Spielekatalogen übereinstimmen; Tests überprüfen auch technische Beispiele und die Sprachnavigation.

Das Haupt-Repository speichert Wiki-Quellen zur Überprüfung. Nachdem stabile Änderungen `master` erreichen, veröffentlicht ein Betreuer diese Seiten im separaten Git-Repository des Wikis und überprüft die Live-Seiten. Behandeln Sie reine Quellbearbeitungen nicht als abgeschlossene Wiki-Veröffentlichung. Das Veröffentlichungsverfahren befindet sich in [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Veröffentlichungen

`master` ist stabil und `dev` ist Integration. Bleiben Sie in Ihrer aktuellen Filiale, sofern keine Filialenänderungen genehmigt werden. Verwenden Sie Conventional Commits. Erfolgreiches CI auf `master` verwendet release-it, um die Version zu ermitteln, Metadaten und Änderungsprotokolle zu aktualisieren, ein Tag zu erstellen und Assets zu veröffentlichen. Erhöhen Sie Release-Versionen oder Tags nicht manuell. Für reine Dokumentations-Commits ist keine Spielveröffentlichung erforderlich.

Siehe [Repository-Anweisungen](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) und [Beitragsrichtlinien](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Wiederherstellungs- und Entdeckungsverträge

`mod/simulation/components/zz_local_recovery.js` umschließt native Gesundheitsbenachrichtigungen und validiert synchronisierte Einstellungsbefehle. KI-Spieler sind davon nicht betroffen, bis ihr eigener Einstellungsbefehl die Wiederherstellung ermöglicht. Bei der Wiederherstellung wird ein separater, gemeinsam genutzter 500-Millisekunden-Spieler-Timer verwendet, solange ausstehende oder sich erholende Einheiten vorhanden sind, mit höchstens 32 neuen Kandidaten pro Spielzug. Kompatible eigene Heiler werden für deterministische Distanzbindungen nach Entitäts-ID sortiert. Gespeicherte native Bestellwarteschlangen sind tiefe Kopien; Eigentum, Tod, Garnisonierung, manuelle Löschung und Formationsabgang müssen die Kontrollgrenzen wahren. Vollständig geheilte Einheiten sind weiterhin berechtigt, die Genesung abzuschließen, auch wenn die einheimische Gesundheit sie als nicht heilbar meldet.

`mod/gui/options/zz_local_autoexplorer_options.js` fügt eine Kategorie an, bevor native Optionen eingefroren werden. `mod/gui/session/zz_local_recovery.js` synchronisiert Einstellungen über Netzwerkbefehle, fügt die Benutzeroberfläche für Modus und Wiederherstellungsstatus hinzu und übersetzt vollständige Nachrichten. Simulationscode darf lokale Präferenzen niemals direkt lesen. Bei der Replay-Wiedergabe werden keine Einstellungsbefehle veröffentlicht.

`mod/simulation/components/zz_local_scout_notifications.js` fragt Identitäten in der Nähe ab, überprüft jedoch die tatsächliche Sichtbarkeit, bevor die Entitätsmetadaten überprüft werden. Ressourcenzellen und Benachrichtigungsgrenzen sind serialisierbare Player-Zustände. Die Erkennung dient der Information und kann kein Hidden-State-Routing steuern. `tests/recovery.test.cjs` deckt Wiederherstellung, Wiederaufnahme, manuelle Priorität, Validierung, Serialisierung, Modi und Erkennungsschutz ab. `tests/recovery-probe.js` prüft den echten Heiler-Rückzug, die native Heilung und die automatische Wiederaufnahme der Ordnung auf `random/mainland` in einem isolierten Profil. Halten Sie Probes von Release-Archiven fern.

## Schatzumwege

`mod/simulation/components/zz_local_treasures.js` verwendet den gemeinsamen Scouting-Timer und die einheimische Schatzsammlung wieder. Bei räumlichen Abfragen werden Schatz-IDs in der Nähe angezeigt. Die aktuelle Sichtbarkeit muss allen Lesevorgängen der Zielkomponente vorausgehen. Kompatibilität mit nativen Sammlern, Bewegungserreichbarkeit, neutraler oder eigener Besitz und bekannte Kandidaten für Gebietseinschränkungen. Entitäts-IDs unterbrechen Distanzbindungen deterministisch. Reservierungen pro Gruppe verhindern doppelte eigene Einsätze, ohne dass Land- und Wassertrupps zusammengelegt werden müssen.

Der Schatzstatus und die begrenzten Wiederholungsfristen sind einfache serialisierbare Gruppenfelder. Stellen Sie nach der Sammlung einen nativen Stopp in die Warteschlange, um zu verhindern, dass die standardmäßige Verkettung von Schätzen in der Nähe des Spiels die validierte Auswahl umgeht. Eine Stornierung darf niemals einen manuell kontrollierten, fremden, heilenden oder flüchtenden Sammler stoppen. Passende GUI-Einstellungen sind synchronisierte Befehle und alte Einstellungen ohne aktivierte Schatzflaggensammlung.

`tests/treasures.test.cjs` deckt Auswahl, Datenschutz, Erreichbarkeit, Squad-Koordination, Reservierungen, Unterbrechung, Wiederholungsversuche und gespeicherten Status ab. `tests/treasure-probe.js` läuft auf `scenarios/treasure_islands` in einem isolierten Profil, überprüft zwei Kavallerie- und zwei Aufklärungsschiffe, sammelt Metall, schwimmende Fracht und ein Wrack, überprüft einheimische Belohnungen und bestätigt die Wiederaufnahme der Erkundung. Versenden Sie niemals Sonden.

## Beobachtete Gefahr und Routenbewertung

`mod/simulation/components/zz_local_scout_risk.js` umschließt native Gesundheitsänderungen, ohne Angreiferentitäten zu lesen. Nur aktive Entdecker zeichnen ihre eigene Schadensposition auf. Einfache Spielerdatensätze verwenden domänenspezifische 32-Meter-Zellen, Simulationsablaufzeiten, ein Limit von 64 Datensätzen und deterministische Räumung. Einstellungen sind validierte synchronisierte Befehle; Alte Einstellungen ohne Risikofelder erhalten die dokumentierten Standardwerte.

Der gemeinsame Erkundungs-Timer aktualisiert sichtbare Bedrohungs-Snapshots einmal pro Sekunde. Native räumliche Abfragen decken 192 Meter um aktive Entdecker ab; Die tatsächliche Sichtbarkeit muss allen Lesevorgängen feindlicher Komponenten vorausgehen. Feindbesitz, Gesundheit, unterstützte schädliche Angriffe, native Angriffskompatibilität, Reichweite und Fußabdrücke definieren höchstens 64 Kreise pro Domäne. Fragen Sie nicht nach versteckten Angreiferpositionen und folgen Sie nicht verschleierten Feinden. Risiko-Snapshots und Speicher müssen die Serialisierung überstehen.

Reine Kreis- und Segmenttests validieren den von jedem Squad-Mitglied vorgeschlagenen geraden Korridor. Eine Flucht nach außen ist erlaubt, wenn man sich bereits innerhalb eines Kreises befindet; unsichere Reiseziele bleiben ausgeschlossen. Ein exponierter Trupp kann einen erkundeten Zwischenfluchtpunkt wählen, ohne dass eine Grenze erforderlich ist. Blockierte Trupps behalten die Automatisierung bei und versuchen es einmal pro Sekunde erneut. Bei der Schatzauswahl, der aktiven Sammlung und der Umgruppierung müssen dieselben Routenprüfungen durchgeführt werden, während die manuelle, Heilungs- und Eingeborenen-Ausweichpriorität erhalten bleibt. Die natürliche Wegfindung kann Hindernisse umgehen; Hierbei handelt es sich eher um eine Wegpunktfilterung als um einen Ersatz-Pfadfinder.

`tests/risk.test.cjs` deckt Sichtbarkeitsgrenzen, Besitz, Angriffskompatibilität, Footprints, Routenkreuzungen, Flucht, Warten, Ablauf, Zustandsgrenzen, Serialisierung und Schatzunterbrechung ab. `tests/risk-probe.js` läuft auf `random/mainland` in einem isolierten 0 A.D. 0.28.0-Profil. Es verwendet zwei Kavalleristen und einen tatsächlichen feindlichen Verteidigungsturm, prüft die einheimische Erkennung, sichere Truppziele oder das Warten, den Schadensspeicher, den Ablauf und die teilweise manuelle Aufhebung. Versenden Sie niemals Sonden.

## Ergänzende Streckenverträge

`mod/simulation/components/zz_local_scout_coordination.js` erstellt vorübergehende Routenpräferenzen pro Domäne aus den aktiven Grenzzielen und aktuellen Positionen anderer Trupps. Heilungs-, Ausweich-, Umgruppierungs-, Schatz-, blockierte, ungültige und ausländische Mitglieder dürfen keine Live-Grenzansprüche geltend machen. Zielgenaue Reservierungen werden unabhängig voneinander für Land und Wasser gezählt. Doppelte Reservierungen dürfen nicht verloren gehen, wenn eine Mannschaft umplant.

Der gemeinsame Erkundungstimer erfasst einmal pro Sekunde die tatsächlichen Erkundungspositionen in gruppenspezifischen 48-Meter-Zellen. Der Spielerstatus enthält höchstens 256 einfache Abdeckungsdatensätze, deterministisches Ablaufdatum und Räumung sowie die nächste Beispielzeit. Gespeicherten Zustand beibehalten; Alte Einstellungen ohne Koordinationsfelder verwenden die dokumentierten Standardeinstellungen. Durch die Deaktivierung der Koordination werden der Versicherungsschutz und die Musterfrist gelöscht.

Der Grenzplaner übernimmt die Koordinierung erst nach Sichtbarkeits-, Gelände-, Eigentums-, Wegsperrungs- und Risikoprüfungen. Der Live-Ziel- und Routendruck ist stärker als der aktuelle Berichterstattungsdruck. Gerade Korridore werden nach dem Beschneiden der ersten 32 Meter verglichen. Präferenzen führen niemals dazu, dass der einzig sichere Kandidat nicht zugelassen wird. Fluchtwege umgehen die Koordination. Berechnen Sie Präferenzen nur für neue Ziele neu, ohne zusätzliche Timer einzuführen oder aktive Bewegungen zu überschreiben.

`tests/coordination.test.cjs` deckt Trennung, Überschreitung von Korridoren, Eigentum, Domänenisolation, beobachtete Abdeckung, Ablauf, Serialisierung, begrenzten Zustand, pausierte Ansprüche, manuelle Stornierung, eingeschränkte Alternativen und deaktivierte Einstellungen ab. `tests/coordination-probe.js` läuft auf `scenarios/treasure_islands` in einem isolierten 0 A.D. 0.28.0-Profil. Es startet zwei Land- und zwei Marinetrupps, prüft den jeweiligen Gruppenstatus, getrennte Zielgebiete, den Explorationsfortschritt, die Abdeckung und die manuelle Anspruchsfreigabe. Versenden Sie niemals Sonden.

<!-- documentation-tooling:start -->

## Dokumentationsdesign

Dokumentationsvisuals und übersetzte READMEs werden aus dem Gebietsschema-Manifest, der lokalisierten Kopie und dem Wiki-Inhalt generiert. Führen Sie den Dokumentationsgenerator aus, nachdem Sie diese Quellen bearbeitet haben. Die Validierung lehnt veraltete Ausgaben ab. Überprüfen Sie jede Sprache, wenn Sie den Kartentext oder die Navigation ändern.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
