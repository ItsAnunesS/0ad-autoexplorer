<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/hero.svg?v=c8741a7c4d19" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/download.svg?v=528f3d1e895e" width="180" alt="downloaden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/guide.svg?v=26bfe38b312e" width="180" alt="Lees de handleiding"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/issues.svg?v=d4f25769c663" width="180" alt="Een probleem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/contribute.svg?v=a9935621f336" width="180" alt="Draag bij"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/nl.svg" width="34" height="26" alt="Nederlands" title="Nederlands"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Talen">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/scout.svg?v=5352128d6e76" width="270" alt="Eén verkenner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/squad.svg?v=00c70af89640" width="270" alt="Samen bewegen"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/control.svg?v=eae58117da07" width="270" alt="U behoudt de controle"></a>
</p>

<!-- presentation:end -->

# Auto Explorer-wiki

Auto Explorer voegt automatische verkenning toe voor cavalerie- en verkenningsschepen in eigendom in **0 A.D. 0.28.0**. Stuur één verkenner of selecteer er meerdere om samen te verkennen. Deze onafhankelijke communitymod heeft een licentie onder MIT.

## Begin hier

| -documentatie | Doel |
| --- | --- |
| [Installatie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-nl) | installeer de mod en schakel de afhankelijkheden ervan in. |
| [Gebruik](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl) | verken alleen, gebruik squadrons en hervat de handmatige bediening. |
| [Automatische updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-nl) | optionele Linux Flatpak launcher-integratie. |
| [Problemen oplossen](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-nl) | ontbrekende opdrachten, incompatibele mods en onderbroken verkenning. |
| [Lokalisatie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-nl) | spelvertalingen en vertaalde Wiki-pagina's. |
| [Ontwikkeling](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl) | architectuur, testen, bijdragen en releases. |

## Ondersteund gedrag

Alleen cavalerie en schepen in bezit met de klassen `Ship` en `ScoutShip` kunnen verkennen. Handelaars te paard, vissersboten, handelsschepen, andere oorlogsschepen en buitenlandse eenheden zijn uitgesloten. Gemengde selecties creëren afzonderlijke land- en marine-squadrons en laten niet-geschikte eenheden hun bestaande taken uitvoeren. Handmatige opdrachten annuleren de verkenning alleen voor de ontvangers ervan.

Landsquadrons gebruiken de gesloten-kolomformatie van het spel. Marinesquadrons delen bestemmingen via inheemse scheepsbewegingen en wachten of hergroeperen zich om bij elkaar te blijven. Scouts volgen reeds verkend terreingrenzen zonder verborgen informatie te onthullen. Schepen richten zich op water van minimaal één meter diep met een onderzochte kustlijn, inclusief toegankelijke zeeën, rivieren en meren. Native pathfinding verwerkt routes en obstakels; geblokkeerde bestemmingen worden opnieuw geprobeerd. Geneesbare troepen en dorpelingen in eigendom kunnen zich automatisch terugtrekken naar de dichtstbijzijnde compatibele eigen genezer met een gezondheid van 30% en hun eerdere taken hervatten met een gezondheid van 85%. Zowel de limieten als de functie zijn configureerbaar. Ontdekkingsreizigers onderbreken de verkenning tijdens het herstel en voegen zich vervolgens weer bij hun team. Drie routeringsmodi, selectiestatus en zichtbare ontdekkingsmeldingen helpen bij het beheren van scouting. Multiplayer blijft niet gevalideerd en vereist bijpassende mods.

Automatische schatverzameling is ingeschakeld voor actieve ontdekkingsreizigers. Een teamlid verzamelt zichtbare kisten, vracht en scheepswrakschatten in de buurt waar inheemse bewegingen bij kunnen komen, en gaat vervolgens weer op verkenning. Schakel verzameling uit in de AutoExplorer-opties. Decoratieve wrakken en gewone hulpbronnen zijn geen schatten.

Het schadegeheugen en de zichtbare risicobeoordeling van de vijand helpen ontdekkingsreizigers gevaarlijke gebieden en omwegen naar schatten te vermijden. Beide zijn configureerbaar in de AutoExplorer-opties. Als er geen veilige bekende bestemming bestaat, wacht het team en probeert het opnieuw in plaats van de verkenning te beëindigen.

Dankzij complementaire routes kunnen afzonderlijke squadrons verschillende gebieden bestrijken. Land- en watersquadrons coördineren onafhankelijk met behulp van hun huidige bestemmingen, routecorridors en recent waargenomen bewegingen. Coördinatie is standaard ingeschakeld, met configureerbaar scheidings- en dekkingsgeheugen; smalle doorgangen en beperkte veilige grenzen kunnen nog steeds worden gedeeld.

## Documentatietalen

Engels is de standaard en canonieke documentatie. De taalkiezer biedt dezelfde zeven documentatieonderwerpen in Amerikaans Engels en alle 27 vertalingslandinstellingen die door de mod worden ondersteund, inclusief Brits Engels. Wiki-edities gebruiken de landinstellingenlijst in `docs/wiki-locales.json`, vergeleken met de daadwerkelijke mod-catalogi. Pagina's wisselen niet automatisch op basis van je GitHub of gametaal.

Nieuwe vertaalde edities zijn geproduceerd met geautomatiseerde vertaling en moeten worden beoordeeld door vloeiende sprekers. Dekkings- en navigatiecontroles bewijzen geen taalkundige nauwkeurigheid.

[Releases](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Broncode](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Een probleem melden](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
