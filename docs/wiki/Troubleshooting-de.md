<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/header.svg?v=4e6b831d6843" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/download.svg?v=37c7535d5336" width="180" alt="Herunterladen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/guide.svg?v=3ce5b512e57d" width="180" alt="Lesen Sie die Anleitung"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/issues.svg?v=b563ccc5799d" width="180" alt="Ein Problem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/contribute.svg?v=7e674ad59665" width="180" alt="Mitmachen"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/de.svg" width="34" height="26" alt="Deutsch" title="Deutsch"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Sprachen">🌐</a></p>

<!-- presentation:end -->

# Fehlerbehebung

## Fehlende AUTO-Schaltfläche

Überprüfen Sie, ob Auto Explorer nach dem Basisspiel aktiviert ist, starten Sie es neu und wählen Sie eigene Kavallerie oder ein Scout-Schiff aus. Andere Schiffe, berittene Händler und Landeinheiten, die keine Kavallerie sind, sind ausgeschlossen. Bei gemischten Auswahlen wird der Befehl angezeigt, wenn berechtigte Scouts vorhanden sind. Das Abzeichen kann in die Sprache Ihres Spiels übersetzt werden.

## Inkompatibler oder fehlender Mod

Verwenden Sie 0 A.D. 0.28.0. Aktivieren Sie das Basisspiel und Auto Explorer zusammen. Bestätigen Sie bei manuellen Installationen, dass `local-autoscout/mod.json` direkt in Ihrem Benutzer-Mods-Verzeichnis vorhanden ist. Laden Sie die passende Version herunter, anstatt ihre Abhängigkeitsmetadaten zu ändern.

## Scout pausiert oder stoppt

Ein Trupp kann auf eine Neugruppierung, ein blockiertes Mitglied oder eine Route warten. Bei einer manuellen Bestellung wird die Erkundung für die Empfänger abgebrochen. Eine vollständige Erkundung oder ein Mangel an zugänglichen Zielen kann dies verhindern. Kavallerie kann kein Wasser überqueren. Aufklärungsschiffe benötigen ausreichend tiefes Wasser mit einem erkundeten Rand in der Nähe ihrer Ziele und können kein Land zwischen getrennten Meeren oder Seen überqueren. Ein Marinetrupp kann auch auf ein langsameres Mitglied warten. Informationen zum erwarteten Verhalten finden Sie unter [Verwendung](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-de).

Wenn die Erkundung wiederholt stoppt, obwohl zugängliches unerforschtes Land und keine manuellen Befehle vorliegen, melden Sie die Karte, die Spiel- und Mod-Versionen, die ausgewählten Einheiten, die Reproduktionsschritte und relevante Protokolle. Gehen Sie nicht davon aus, dass jeder Stopp die gleiche Ursache hat.

## Updater überspringt eine Veröffentlichung

Schließen Sie das Spiel nach dem Speichern und führen Sie dann `--check` oder `--update` aus. Überprüfen Sie die Konnektivität und Spielekompatibilität. Ein Host-Updater der Version 0.2.0 muss manuell neu installiert werden, bevor er Übersetzungskataloge akzeptieren kann. Bei fehlgeschlagenen Updates bleibt der installierte Mod erhalten. Siehe [Automatische Updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-de).

## Mauspositions- oder Grafikprobleme

Dieser Mod konfiguriert keine Anzeigeskalierung, Fenstermodus, Treiber oder GPU-Auswahl. Diese Probleme erfordern eine separate Spiel- und Desktop-Diagnose. Melden Sie Ihre Plattform, Spielversion, Anzeigemodus, Auflösung, Skalierung und ob das Problem auch bei deaktiviertem Auto Explorer auftritt. Ersetzen Sie die Grafikeinstellungen nicht als Verknüpfung zur Mod-Fehlerbehebung.

## Protokolle und Support

Im Standard-Linux-Flatpak-Profil befinden sich Protokolle normalerweise unter `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Benutzerdefinierte Pfade können unterschiedlich sein. Überprüfen Sie Protokolle, bevor Sie sie weitergeben, und entfernen Sie personenbezogene Daten. Verwenden Sie die [Problemvorlagen](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) für reproduzierbare Berichte.

## Eine verwundete Einheit zieht sich nicht zurück oder nimmt ihren Angriff wieder auf

Überprüfen Sie die AutoExplorer-Optionen, die Gesundheitsschwellenwerte und ob ein eigener Heiler diese Einheit heilen kann. Manuelle Befehle unterdrücken den Rückzug für zehn Sekunden. Die Genesung beginnt nicht ohne einen kompatiblen Heiler. Es nutzt natives Laufen und Wegfinden, sodass ein unerreichbarer oder beschäftigter Heiler die Heilung verzögern kann. Wenn während der Wiederherstellung alle Heiler verschwinden, wartet die Einheit; einen Befehl zur sofortigen Übernahme der Kontrolle erteilen. Die gespeicherte Arbeit wird erst nach dem konfigurierten Wiederherstellungsschwellenwert fortgesetzt. Durch Deaktivieren der Wiederherstellung werden gespeicherte Aufgaben fortgesetzt.

## Zu viele Hinweise oder unerwartete Erkundungsrouten

Deaktivieren Sie Erkennungsbenachrichtigungen oder wählen Sie in den AutoExplorer-Optionen einen anderen Standardmodus. Der Modusbefehl ändert einen aktiven Trupp zusammen; Der Tooltip zeigt die aktuellen Einstellungen an. Die Fernroute bevorzugt weiter bekannte Grenzen und kann kein verbotenes Gelände durchqueren oder versteckte Informationen preisgeben.

## Eine Truhe oder ein Wrack wird nicht eingesammelt

Aktivieren Sie die automatische Schatzsammlung in den AutoExplorer-Optionen und aktivieren Sie die Erkundung. Es qualifizieren sich nur echte einheimische Schätze; Ein dekoratives Schiffswrack oder eine gewöhnliche Rohstofflagerstätte kann auf diese Weise nicht eingesammelt werden. Das Ziel muss derzeit sichtbar, neutral oder im Besitz sein, innerhalb des Suchradius, außerhalb des feindlichen Territoriums und für die native Bewegungsklasse dieses Entdeckers erreichbar. Eine Truhe auf der anderen Seite des Wassers braucht einen erreichbaren Marinesammler; Kavallerie kann das Meer nicht überqueren.

Eine Einheit, die ihre Gesundheit wiederherstellt oder einer Gefahr ausweicht, erhält keine Punkte. Möglicherweise reserviert bereits ein anderer eigener Trupp das Ziel. Bei blockierten Pfaden tritt eine Zeitüberschreitung ein und Sie müssen 60 Sekunden warten, bevor Sie es erneut versuchen. Ein konkurrierender Spieler darf zuerst denselben Schatz sammeln; Die native Belohnungsverarbeitung verhindert doppelte Belohnungen.

## Entdecker warten auf eine sicherere Route

Suchen Sie nach sichtbaren bewaffneten Feinden in der Nähe oder kürzlich erlittenem Entdeckerschaden. Der Trupp bleibt während des Wartens aktiviert und versucht es erneut, wenn sich eine Bedrohung bewegt, ausgeblendet wird oder ein gespeicherter Bereich abläuft. Eine Truhe kann erreichbar sein, aber abgelehnt werden, weil ihr Weg über eine Gefahr führt. Native manuelle Befehle übernehmen immer sofort die Kontrolle.

Die AutoExplorer-Optionen deaktivieren unabhängig voneinander den Schadensspeicher und die sichtbare Vermeidung von Feinden. Der Speicher ist standardmäßig auf 120 Sekunden und 48 Meter eingestellt; Sichtbare Feinde erhalten einen Abstand von 24 Metern außerhalb der Waffenreichweite plus Fußabdruckfreiheit. Verringern Sie diese Werte bei Bedarf für enge Passagen. Durch das Deaktivieren des Speichers werden dessen Aufzeichnungen gelöscht. Die Wiederherstellung zu einem Heiler behält Vorrang und wird durch diese Erkundungsschutzmaßnahmen nicht umgeleitet.

## Trupps teilen sich immer noch eine Route oder ein Gebiet

Erstellen Sie separate Erkundungsaktivierungen. Gemeinsam aktivierte Einheiten gehören pro Bewegungsdomäne zum selben Trupp. Land- und Wassertrupps koordinieren getrennt. Erhöhen Sie die gewünschte Trennung oder den Abdeckungsspeicher in den AutoExplorer-Optionen, wenn Sie eine stärkere Bereichstrennung wünschen.

Die Funktion bevorzugt komplementäre Ziele und Korridore, ohne exklusives Territorium zu reservieren. Enge Passagen, begrenzte sichere Grenzen, einheimische Wegfindung und sichere Fluchtwege können sich immer noch überschneiden. Ein Umzugstrupp übernimmt bei der Wahl seines nächsten Ziels aktualisierte Präferenzen. Pausierte Squads geben Live-Claims frei, während bereits beobachtete Positionen bis zum Ablauf im Coverage-Speicher bleiben. Durch das Deaktivieren ergänzender Routen wird dieser Speicher gelöscht und die vorherigen Routing-Einstellungen wiederhergestellt.
