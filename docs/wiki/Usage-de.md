<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/header.svg?v=4e6b831d6843" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/download.svg?v=37c7535d5336" width="180" alt="Herunterladen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/guide.svg?v=3ce5b512e57d" width="180" alt="Lesen Sie die Anleitung"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/issues.svg?v=b563ccc5799d" width="180" alt="Ein Problem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/de/contribute.svg?v=7e674ad59665" width="180" alt="Mitmachen"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-de"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/de.svg" width="34" height="26" alt="Deutsch" title="Deutsch"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Sprachen">🌐</a></p>

<!-- presentation:end -->

# Nutzung

## Ein Pfadfinder

Wählen Sie eine eigene Kavallerieeinheit oder ein Aufklärungsschiff aus und klicken Sie auf **AUTO**. Der Tooltip lautet **Automatisch erkunden**. Kavallerie erkundet Land; Aufklärungsschiffe erkunden das Wasser. Andere Schiffsklassen sind ausgeschlossen. Scouts nehmen eine passive Haltung ein und ihre vorherige Haltung wird wiederhergestellt, wenn die Erkundung endet.

## Eine Truppe

Wählen Sie mehrere berechtigte Einheiten aus und klicken Sie einmal auf **AUTO**. Der Tooltip lautet **Als Gruppe automatisch erkunden**. Eine Aktivierung erstellt einen Kavallerietrupp und einen separaten Marinetrupp, wenn beide Typen ausgewählt werden. Jeder Trupp teilt seine eigenen Ziele, gruppiert sich neu, wenn er weit auseinander liegt, und wartet auf seine Mitglieder.

Die Kavallerie nutzt die geschlossene Kolonnenformation des Spiels. Schiffe können keine Landformationen nutzen, daher nutzen Marinetrupps die Bewegung einheimischer Schiffsgruppen zu gemeinsamen Zielen. Durch separate Aktivierungen entstehen unabhängige Trupps. Infanterie, Zivilisten, berittene Händler, Fischerboote, Handelsschiffe, andere Kriegsschiffe und ausländische Einheiten behalten ihre bestehenden Aufgaben.

## Stoppen oder umleiten

Klicken Sie erneut auf **AUTO**, wenn die ausgewählten berechtigten Einheiten bereits auf Erkundungstour sind. Der Tooltip wird zu **Automatische Erkundung beenden**. Auch normale manuelle Befehle brechen die Erkundung für ihre Empfänger ab. Wenn Sie ein Mitglied befehligen, bleiben der Rest dieses Trupps und andere Trupps aktiv.

## Grenzen

Der Mod enthüllt niemals verborgenes Gelände oder liest verborgene Wassertiefen oder feindliche Besitztümer vor. Marineziele benötigen mindestens einen Meter Wassertiefe und einen bereits erkundeten Rand, der der Bewegungsfreiheit der Schiffe entspricht. Meere, zugängliche Flüsse und Seen kommen in Frage; Dies ist ein Wasserfilter, kein Salzwasserdetektor. Schiffe erkunden niemals Land und Kavallerie erkundet niemals Wasser.

Native Pathfinding berücksichtigt Küstenlinien, Hindernisse und verbundene Routen. Nicht erreichbare Ziele werden vorübergehend gesperrt und es wird ein anderes Ziel versucht. Der Mod führt kein automatisches Einschiffen, Entladen, Fischen oder Handeln durch, garantiert keine vollständige Abdeckung oder garantiert das Überleben eines Spähers. Ein Scout-Schiff kann bereits Passagiere befördern; Die Erkundung verändert sie nicht.

Wenn ein Scout unerwartet stoppt, siehe [Fehlerbehebung](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-de).

## Automatische Wiederherstellung

Öffnen Sie die nativen Spieloptionen und wählen Sie die Kategorie AutoExplorer aus. Die Wiederherstellung ist standardmäßig für eigene heilbare Truppen und Dorfbewohner aktiviert, einschließlich Einheiten, die nicht erkundet werden. Bei oder unter 30 % Gesundheit rennt eine Einheit zum nächstgelegenen kompatiblen eigenen Heiler und wartet in Heilungsreichweite. Der Heiler behält sein normales Verhalten; Der Mod stiehlt niemals einen verbündeten Heiler oder ersetzt die manuellen Befehle eines Heilers.

Bei 85 % Gesundheit nimmt die Einheit ihre gespeicherte Befehlswarteschlange wieder auf, z. B. Sammeln, Bauen, Bewegen oder Kämpfen. Stattdessen schließt sich ein Entdecker wieder seinem ursprünglichen Trupp an. Ändern Sie beide Prozentsätze oder deaktivieren Sie die Wiederherstellung in den Optionen. Das Wiederaufnahmelimit muss das Rückzugslimit überschreiten; Ungültige Kombinationen verwenden 30 % und 85 %.

Ohne einen Heiler behält die Einheit bei Schadenseintritt ihre aktuellen Befehle bei. Wenn sein Heiler nach Beginn des Rückzugs verschwindet, sucht er einen anderen; Wenn keines mehr vorhanden ist, wird gewartet, bis eines verfügbar ist oder Sie eine manuelle Bestellung aufgeben. Ein manueller Befehl bricht die Wiederherstellung ab und hat für zehn Sekunden Priorität. Die Wiederherstellung reagiert auf Schadensereignisse und die Aktivierung der Funktion. Es scannt nicht kontinuierlich untätige Armeen. Die native Wegfindung bestimmt immer noch, ob ein Heiler erreichbar ist. Genesung kann kein Überleben garantieren.

## Erkundungsmodi und Status

Mit der Modustaste wechselt der gesamte ausgewählte aktive Trupp durch diese Modi. Durch die Auswahl eines Truppmitglieds wird dieser Trupp geändert. Getrennte Land- und Marinetrupps bleiben getrennt. Die Optionskategorie legt die Standardeinstellung für neue Trupps fest.

| Modus | Routing-Präferenz |
| --- | --- |
| Ausgewogen | nahe gelegene Grenzen, gewichtet durch umgebenden unerforschten Raum. |
| In der Nähe | Nächste bekannte Grenze, um zuerst die Umgebung abzudecken. |
| Ferngespräche | weiter bekannte Grenzen, um das Scouting früher auszuweiten. |

Modi ändern die Zielpräferenz, nicht die Bewegungsgeschwindigkeit, Sichtbarkeit oder Geländeeignung. Kavallerie bleibt weiterhin an Land und Aufklärungsschiffe auf dem Wasser. Der Tooltip AUTO meldet Erkundungen, Neugruppierungen, das Umgehen von Gefahren, das Warten auf eine andere Route oder keine erreichbare Grenze. Ein Heilungssymbol zeigt für ausgewählte Einheiten, die sich erholen, an, dass sie sich zurückziehen, ihre Gesundheit wiederherstellen oder auf einen Heiler warten.

## Discovery-Benachrichtigungen

Aktive Entdecker können Nahrung, Fisch, Holz, Stein, Metall und sichtbare feindliche Bürgerzentren im lokalen Chat mit Kartenkoordinaten melden. Deaktivieren Sie diese Hinweise in den AutoExplorer-Optionen. Nur Entitäten, die derzeit im Sichtfeld eines Entdeckers sichtbar sind, qualifizieren sich; Verschleierte und verborgene Elemente werden nicht überprüft. Mitteilungen gelten lokal für den Spieler und sind keine Nachrichten, die an Gegner gesendet werden.

Der erste Scan erstellt eine Basislinie. Nachfolgende Scans werden alle zwei Simulationssekunden ausgeführt, führen Ressourcen derselben Art innerhalb von 128-Meter-Rasterzellen zusammen, priorisieren feindliche Zentren und geben höchstens alle fünfzehn Sekunden eine Benachrichtigung aus. Entdeckungen während der Abklingzeit werden ohne verzögerte Flut zusammengeführt. Der Rekord ist auf 1.024 Gebiete pro Spieler begrenzt. Hinweise bedeuten die erste Beobachtung durch aktive Entdecker, nicht unbedingt eine Ressource, die der Spieler noch nie zuvor gesehen hat.

## Schatzsammlung

Aktive Entdecker sammeln automatisch in der Nähe sichtbare Schätze, darunter Ressourcenkisten, schwimmende Fracht und sammelbare Schiffswracks. Dies ist standardmäßig aktiviert und kann in den AutoExplorer-Optionen deaktiviert werden. Objekte müssen über die einheimische Schatzkomponente verfügen; Dekorative Wracks, Minen, Wälder und gewöhnliche sammelbare Ressourcen sind nicht qualifiziert.

Ein berechtigtes Mitglied kassiert, während der Rest der Truppe wartet. Der nächstgelegene erreichbare Schatz und Sammler werden gemeinsam mit deterministischen Entitäts-ID-Verknüpfungen ausgewählt. Kavallerie- und Marinetrupps behalten getrennte Ziele und reservieren Schätze, um zu vermeiden, dass mehrere eigene Trupps zur gleichen Belohnung geschickt werden. Die Sammlung nutzt die native Fähigkeit, Zeit und Belohnung des Spiels. Es werden keine Ressourcen direkt vom Mod erstellt.

Qualifiziert sind nur neutrale oder eigene Schätze, die derzeit im Sichtfeld eines Entdeckers, höchstens 64 Meter entfernt, sichtbar sind. Feindliches Territorium ist ausgeschlossen. Durch die Erreichbarkeit einheimischer Bewegungen bleibt Kavallerie an Land und Schiffe auf schiffbarem Wasser, einschließlich der Sammlung vom Rand eines großen Wracks, wenn diese erreichbar ist. Die Sichtbarkeit wird vor den Zielmetadaten überprüft. Der AUTO-Tooltip zeigt den Sammlungsstatus an.

Nach der Sammlung, einem eroberten oder verschwundenen Ziel oder der Löschung nimmt der Trupp die Aufklärung wieder auf und gruppiert sich bei Bedarf neu. Manuelle Befehle, Heiler-Wiederherstellung und natives Ausweichen haben Vorrang. Durch das Deaktivieren der Erfassung werden aktive Umleitungen beendet. Die Suchvorgänge werden einmal pro Simulationssekunde und pro aktivem Trupp unter Verwendung des vorhandenen Erkundungstimers ausgeführt. Eine blockierte Umleitung wird nach zehn Sekunden ohne Fortschritt oder nach insgesamt dreißig Sekunden abgebrochen; Fehlgeschlagene Ziele warten 60 Sekunden, bevor sie es erneut versuchen, mit höchstens 128 Wiederholungsversuchen pro Trupp.

## Gefahrengedächtnis und sichtbare Bedrohungen

Öffnen Sie die AutoExplorer-Optionen, um die beiden unabhängigen Schutzmaßnahmen zu konfigurieren. Beide sind standardmäßig aktiviert. Schadensspeicher zeichnet auf, wo ein aktiver Entdecker verletzt wurde, auch wenn der Angreifer versteckt war; Der Angreifer wird nie lokalisiert. Land- und Wasserspeicher sind getrennt. Neuer Schaden erfrischt das Gebiet. Durch das Deaktivieren des Speichers werden dessen Aufzeichnungen gelöscht.

| Einstellung | Standard | Zulässige Werte |
| --- | --- | --- |
| Schadensspeicherdauer | 120 Sekunden | 15 bis 600 Sekunden |
| Schadensbereichsradius | 48 Meter | 16 bis 128 Meter |
| Zusätzlicher Spielraum für die Angriffsreichweite des Feindes | 24 Meter | 8 bis 64 Meter |

Die Bewertung des sichtbaren Risikos berücksichtigt feindliche Einheiten und bewaffnete Strukturen, die diesem Erkunder Schaden zufügen können, einschließlich einzelner Soldaten, Gruppen, Türme und Festungen. Nur-Eroberungs- und Schlachtfähigkeiten zählen nicht. Der Ausweichradius umfasst Waffenreichweite, Einheiten- und Strukturgrößen sowie den konfigurierten Spielraum. Sich bewegende oder neu verborgene Bedrohungen werden in jeder Simulationssekunde neu bewertet; Verborgene feindliche Stellungen werden niemals verfolgt.

Entdecker lehnen Ziele und gerade Wegpunktsegmente ab, die Gefahrenkreise kreuzen. Wenn die Truppe bereits exponiert ist, sucht sie zunächst nach einem Weg nach draußen in das erkundete Gelände. Wenn keine sichere bekannte Route verfügbar ist, meldet der AUTO-Tooltip, dass auf eine sicherere Route gewartet wird. Die Erkundung bleibt aktiviert und wird einmal pro Sekunde wiederholt, wenn sich Bedrohungen bewegen oder Speicher ablaufen. Für Schatzumleitungen und Umgruppierungen gelten dieselben Risikoprüfungen.

Manuelle Befehle und die Wiederherstellung des Heilers behalten Priorität und ihr natives Bewegungsverhalten. Die Schutzmaßnahmen gelten für die Erkundung, nicht für Befehle, die Sie manuell erteilen, oder für die Rückzugsroute des Heilers. Ändern Sie die Schwellenwerte oder deaktivieren Sie eine der Sicherheitsmaßnahmen, wenn ein schmaler Durchgang weiterhin blockiert ist. Die Änderung der Speicherdauer wirkt sich auf neue Schadensaufzeichnungen aus; Der Radius gilt auch für bestehende Datensätze.

Risikoprüfungen nutzen aktuell sichtbare Feinde im Umkreis von 192 Metern um aktive Entdecker, bis zu 64 Bedrohungsbereiche pro Bewegungsbereich und höchstens 64 gespeicherte Schadensbereiche pro Spieler. Schadensorte werden in 32-Meter-Zellen zusammengefasst. Bei den Prüfungen handelt es sich um konservative Heuristiken zur Wegpunktauswahl. Die native Wegfindung bewältigt immer noch Gelände und Hindernisse und kann eine Route verbiegen. Diese Kontrollen garantieren weder das Überleben noch sagen sie unsichtbare Verstärkungen voraus.

## Komplementäre Squad-Routen

Beginnen Sie die Erkundung separat für jeden Trupp, den Sie koordinieren möchten. Zusammen aktivierte Einheiten bleiben ein Trupp pro Bewegungsdomäne. Verschiedene Landtrupps bevorzugen unterschiedliche Gebiete; Marinetrupps koordinieren sich unabhängig voneinander mit anderen Marinetrupps. Die Funktion ist in den AutoExplorer-Optionen standardmäßig aktiviert.

| Einstellung | Standard | Zulässige Werte |
| --- | --- | --- |
| Gewünschte Explorationstrennung | 96 Meter | 48 bis 240 Meter |
| Aktueller Berichterstattungsspeicher | 90 Sekunden | 15 bis 300 Sekunden |

Neue Ziele bevorzugen Gebiete abseits der Ziele anderer Mannschaften und direkte Routenkorridore. Kürzlich von anderen Trupps besuchte Positionen erhalten eine geringere Vermeidungspräferenz. Ein Squad bestraft seinen eigenen Trail nicht. Die ersten 32 Meter jedes geplanten Korridors werden vom Korridorvergleich ausgeschlossen, sodass Gruppen dieselbe Basis verlassen können. Dort beeinflussen noch immer Ziele die Bereichsauswahl.

Dabei handelt es sich eher um Präferenzen als um exklusive Gebiete. Wenn nur eine sichere Grenze oder ein schmaler Durchgang verfügbar ist, können sich die Trupps diese teilen, anstatt anzuhalten. Bestehende Routing-Modi gelten weiterhin. Durch die Koordination wird ein Trupp nicht geteilt, Trupps werden nicht zusammengelegt, verborgenes Terrain wird nicht aufgedeckt und es wird auch keine Überlappung garantiert. Native Pathfinding kann Hindernisse umgehen und gemeinsame Passagen nutzen.

Gefahrenprüfungen, natives Ausweichen, Heilerwiederherstellung und manuelle Befehle behalten Vorrang. Ungeschützte Trupps ignorieren bei der Flucht die Koordination. Trupps, die zur Heilung, Neugruppierung, Gefahr oder Schatzsammlung eine Pause einlegen, geben ihre Live-Grenzansprüche frei; Der zuletzt erfolgte Versicherungsschutz bleibt bis zum Ablauf bestehen. Schatzbesitz- und Sammelreservierungen behalten ihr bestehendes Verhalten bei.

Deaktivieren Sie ergänzende Routen, um Gebiets- und Korridorpräferenzen zu entfernen und den Abdeckungsspeicher zu löschen. Die ältere Zielumgehung bleibt bestehen. Änderungen gelten, wenn das nächste Ziel geplant wird, ohne dass die Umzugsgruppen ständig unterbrochen werden. Änderungen der Abdeckungsdauer wirken sich auf neue oder aktualisierte Proben aus. Trennungsänderungen wirken sich auf die Wahl des nächsten Ziels aus.

Die Abdeckung erfasst einmal pro Simulationssekunde tatsächliche Explorer-Positionen in 48-Meter-Zellen, mit höchstens 256 Datensätzen pro Spieler und einer separaten Gruppenidentität in jedem Datensatz. Abgelaufene Datensätze verschwinden automatisch. Der Abdeckungsspeicher zeichnet beobachtete Positionen auf, nicht jedoch nicht besuchte Ziele. Die Koordination liest niemals feindliche Metadaten oder verborgenes Gelände.
