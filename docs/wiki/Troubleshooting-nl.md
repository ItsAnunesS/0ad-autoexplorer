<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/header.svg?v=bfb28f0fd337" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/download.svg?v=528f3d1e895e" width="180" alt="downloaden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/guide.svg?v=26bfe38b312e" width="180" alt="Lees de handleiding"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/issues.svg?v=d4f25769c663" width="180" alt="Een probleem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/contribute.svg?v=a9935621f336" width="180" alt="Draag bij"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/nl.svg" width="34" height="26" alt="Nederlands" title="Nederlands"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Talen">🌐</a></p>

<!-- presentation:end -->

# Problemen oplossen

## Ontbrekende AUTO-knop

Controleer of Auto Explorer is ingeschakeld na het basisspel, start opnieuw en selecteer eigen cavalerie of een verkenningsschip. Andere schepen, bereden handelaars en niet-cavalerie-landeenheden zijn uitgesloten. Gemengde selecties geven het commando weer als er in aanmerking komende verkenners aanwezig zijn. De badge kan in uw speltaal worden vertaald.

## Incompatibele of ontbrekende mod

Gebruik 0 A.D. 0.28.0. Schakel het basisspel en Auto Explorer samen in. Voor handmatige installaties bevestigt u dat `local-autoscout/mod.json` direct onder uw gebruikersmods-directory bestaat. Download de overeenkomende release in plaats van de metadata van de afhankelijkheid te wijzigen.

## Scout pauzeert of stopt

Een squad kan wachten op hergroepering, op een geblokkeerd lid of op een route. Een handmatige bestelling annuleert de verkenning voor de ontvangers. Volledige verkenning of een gebrek aan toegankelijke bestemmingen kunnen dit tegenhouden. Cavalerie kan het water niet oversteken. Verkenningsschepen hebben voldoende diep water nodig met een onderzochte marge nabij hun doelen, en kunnen geen land oversteken tussen losgekoppelde zeeën of meren. Een marine-eenheid kan ook wachten op een langzamer lid. Zie [Gebruik](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl) voor verwacht gedrag.

Als de verkenning herhaaldelijk stopt ondanks toegankelijk onontgonnen land en zonder handmatige opdrachten, rapporteer dan de kaart-, game- en mod-versies, geselecteerde eenheden, reproductiestappen en relevante logboeken. Ga er niet van uit dat elke stop dezelfde oorzaak heeft.

## Updater slaat een release over

Sluit het spel na het opslaan en voer vervolgens `--check` of `--update` uit. Controleer connectiviteit en spelcompatibiliteit. Een v0.2.0-hostupdater moet handmatig opnieuw worden geïnstalleerd voordat deze vertaalcatalogi kan accepteren. Mislukte updates behouden de geïnstalleerde mod. Zie [Automatische updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-nl).

## Muispositie of grafische problemen

Deze mod configureert geen weergaveschaling, venstermodus, stuurprogramma's of GPU-selectie. Deze problemen vereisen een afzonderlijke game- en desktopdiagnose. Rapporteer uw platform, gameversie, weergavemodus, resolutie, schaling en of het probleem ook optreedt als Auto Explorer is uitgeschakeld. Vervang de grafische instellingen niet als een snelkoppeling voor het oplossen van problemen met mods.

## Logboeken en ondersteuning

Op het standaard Linux Flatpak-profiel staan logboeken meestal onder `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Aangepaste paden kunnen verschillen. Controleer logboeken voordat u ze deelt en verwijder persoonlijke gegevens. Gebruik de [uitgiftesjablonen](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) voor reproduceerbare rapporten.

## Een gewonde eenheid trekt zich niet terug en hervat niet

Controleer de AutoExplorer-opties, de gezondheidsdrempels en of een eigen genezer die eenheid kan genezen. Handmatige commando's onderdrukken de terugtrekking gedurende tien seconden. Herstel begint niet zonder een compatibele genezer. Het maakt gebruik van native running en pathfinding, zodat een onbereikbare of drukke genezer de genezing kan vertragen. Als alle genezers tijdens het herstel verdwijnen, wacht de eenheid; een bevel uitvaardigen om onmiddellijk de controle over te nemen. Opgeslagen werk wordt pas hervat na de geconfigureerde hersteldrempel. Als u herstel uitschakelt, worden opgeslagen taken hervat.

## Te veel mededelingen of onverwachte verkenningsroutes

Schakel ontdekkingsmeldingen uit of kies een andere standaardmodus in de AutoExplorer-opties. Het moduscommando verandert een actief team samen; de tooltip toont de huidige voorkeuren. Langeafstandsroutes bevoordelen verder bekende grenzen en kunnen geen verboden terrein overschrijden of verborgen informatie onthullen.

## Een kist of wrak wordt niet verzameld

Schakel het automatisch verzamelen van schatten in de AutoExplorer-opties in en activeer verkenning. Alleen echte inheemse schatten komen in aanmerking; een decoratief scheepswrak of een gewone grondstoffenafzetting kan niet op deze manier worden verzameld. Het doel moet momenteel zichtbaar, neutraal of in eigendom zijn, binnen de zoekradius, buiten vijandelijk gebied, en bereikbaar zijn voor de eigen bewegingsklasse van die ontdekkingsreiziger. Een kist aan de overkant van het water heeft een bereikbare marineverzamelaar nodig; cavalerie kan de zee niet oversteken.

Een eenheid die gezondheid herstelt of gevaar ontwijkt, verzamelt niet. Een ander eigen team kan het doel al reserveren. Vastgelopen paden krijgen een time-out en wachten zestig seconden voordat ze het opnieuw proberen. Een concurrerende speler mag eerst dezelfde schat verzamelen; native beloningsafhandeling voorkomt dubbele beloningen.

## Ontdekkingsreizigers wachten op een veiliger route

Controleer op zichtbare gewapende vijanden in de buurt of recente schade door ontdekkingsreizigers. Het team blijft ingeschakeld tijdens het wachten en probeert het opnieuw nadat een dreiging is verplaatst, verborgen is geraakt of een herinnerd gebied is verlopen. Een kist kan bereikbaar zijn, maar afgewezen omdat de route gevaar doorkruist. Native handmatige opdrachten nemen altijd onmiddellijk de controle over.

AutoExplorer-opties schakelen onafhankelijk het schadegeheugen en het zichtbaar vermijden van vijanden uit. Het geheugen is standaard ingesteld op 120 seconden en 48 meter; zichtbare vijanden krijgen een marge van 24 meter buiten het wapenbereik plus voetafdrukruimte. Verlaag indien gewenst deze waarden voor smalle doorgangen. Als u het geheugen uitschakelt, worden de records gewist. Herstel naar een genezer behoudt voorrang en wordt niet omgeleid door deze verkenningsbeveiligingen.

## Squads delen nog steeds een route of gebied

Maak afzonderlijke verkenningsactivaties; samen geactiveerde eenheden behoren tot hetzelfde squadron per bewegingsdomein. Land- en watersquadrons coördineren afzonderlijk. Verhoog de gewenste scheidings- of dekkingsgeheugen in de AutoExplorer-opties als u een sterkere gebiedsscheiding wilt.

Het kenmerk geeft de voorkeur aan complementaire bestemmingen en corridors zonder exclusief grondgebied te reserveren. Smalle doorgangen, beperkte veilige grenzen, eigen padvinden en veilige ontsnappingen kunnen elkaar nog steeds overlappen. Een bewegende ploeg neemt bijgewerkte voorkeuren over bij de volgende bestemmingskeuze. Gepauzeerde squadrons geven live claims vrij, terwijl reeds geobserveerde posities tot de vervaldatum in het dekkingsgeheugen blijven. Als u complementaire routes uitschakelt, wordt dat geheugen gewist en worden de eerdere routeringsvoorkeuren hersteld.
