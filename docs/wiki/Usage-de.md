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
