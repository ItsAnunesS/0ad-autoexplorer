[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Deutsch](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Erste automatisierte Übersetzung. Eine Überprüfung durch fließende Redner ist noch erforderlich.

# Entwicklung

Verwenden Sie Node.js 24 und Python 3. Für reproduzierbare lokale Prüfungen bevorzugen Sie Docker. Der Mod hat keine NPM-Laufzeitabhängigkeiten; Release-Tools sind angeheftete Entwicklungsabhängigkeiten.

## Architektur

| Pfad | Verantwortung |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Befehlssichtbarkeit, Kavallerieauswahl und native lokalisierte Tooltips |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministisches Routing, Squads, Stornierung und vertrauenswürdige GUI-Statusabfragen |
| `mod/l10n/` | Native Gettext-Kataloge und -Vorlagen |
| `updater/` | Optionaler externer Launcher-Updater Flatpak |
| `tests/` | Einheiten-, Verpackungs-, Updater-, Lokalisierungs- und Wiki-Prüfungen; Einweg-Motorsonden |
| `docs/wiki/` | Überprüfte Wiki-Seitenquellen, einschließlich aller unterstützten Gebietsschema-Editionen |

Verwenden Sie native Bewegungs- und Formations-APIs wieder. Sorgen Sie dafür, dass das Routing deterministisch, der Status serialisierbar und die Verarbeitung begrenzt ist. Inspizieren Sie kein verborgenes Gelände, erteilen Sie keine Befehle an fremde Einheiten und führen Sie keine heruntergeladene Host-Codeausführung durch.

## Erforderliche Prüfungen

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulationsänderungen erfordern auch einen echten 0 A.D. 0.28.0-Test, sofern verfügbar. Einwegsonden dürfen nicht versendet werden. Führen Sie Lokalisierungstests aus, wenn Sie die native Lokalisierungsintegration ändern. Notieren Sie, was erfolgreich war und was nicht.

## Jede Codeänderung

Fügen Sie aussagekräftige automatisierte Tests für das geänderte Verhalten oder den geänderten Vertrag hinzu, einschließlich der Regressionsabdeckung für Korrekturen. Aktualisieren Sie die betroffene vorhandene Dokumentation und die relevanten englischen Wiki-Seiten in derselben Änderung. Aktualisieren Sie auch ihre übersetzten Gegenstücke in jedem unterstützten Gebietsschema. Diese Anforderung gilt auch für interne Änderungen: Dokumentieren Sie relevante Verträge, Einschränkungen oder Überprüfungsverfahren. Die Codeüberprüfung muss Tests, vorhandene Dokumentation und Wiki-Updates umfassen. Das Wiki-Gebietsschema-Manifest muss mit den Spielekatalogen übereinstimmen; Tests überprüfen auch technische Beispiele und die Sprachnavigation.

Das Haupt-Repository speichert Wiki-Quellen zur Überprüfung. Nachdem stabile Änderungen `master` erreichen, veröffentlicht ein Betreuer diese Seiten im separaten Git-Repository des Wikis und überprüft die Live-Seiten. Behandeln Sie reine Quellbearbeitungen nicht als abgeschlossene Wiki-Veröffentlichung. Das Veröffentlichungsverfahren befindet sich in [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Veröffentlichungen

`master` ist stabil und `dev` ist Integration. Bleiben Sie in Ihrer aktuellen Filiale, sofern keine Filialenänderungen genehmigt werden. Verwenden Sie konventionelle Commits. Erfolgreiches CI auf `master` verwendet release-it, um die Version zu ermitteln, Metadaten und Änderungsprotokolle zu aktualisieren, ein Tag zu erstellen und Assets zu veröffentlichen. Erhöhen Sie Release-Versionen oder Tags nicht manuell. Für reine Dokumentations-Commits ist keine Spielveröffentlichung erforderlich.

Siehe [Repository-Anweisungen](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) und [Beitragsrichtlinien](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
