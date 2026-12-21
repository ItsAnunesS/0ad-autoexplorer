<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/header.svg?v=bfb28f0fd337" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/download.svg?v=528f3d1e895e" width="180" alt="downloaden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/guide.svg?v=26bfe38b312e" width="180" alt="Lees de handleiding"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/issues.svg?v=d4f25769c663" width="180" alt="Een probleem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/contribute.svg?v=a9935621f336" width="180" alt="Draag bij"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/nl.svg" width="34" height="26" alt="Nederlands" title="Nederlands"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Talen">🌐</a></p>

<!-- presentation:end -->

# Gebruik

## Eén verkenner

Selecteer een cavalerie-eenheid of verkenningsschip in eigendom en klik op **AUTO**. De tooltip is **Automatisch verkennen**. Cavalerie verkent land; Verkenningsschepen verkennen water. Andere scheepsklassen zijn uitgesloten. Scouts gebruiken een passieve houding en hun vorige houding wordt hersteld wanneer de verkenning stopt.

## Een team

Selecteer meerdere in aanmerking komende eenheden en klik één keer op **AUTO**. De tooltip is **Automatisch als groep verkennen**. Eén activering creëert een cavalerie-eenheid en een afzonderlijk marine-eenheid wanneer beide typen zijn geselecteerd. Elke ploeg deelt zijn eigen bestemmingen, hergroepeert zich wanneer ze ver van elkaar verwijderd zijn, en wacht op haar leden.

Cavalerie gebruikt de gesloten-kolomformatie van het spel. Schepen kunnen geen landformaties gebruiken, dus gebruiken marine-eenheden inheemse scheepsgroepbewegingen naar gemeenschappelijke bestemmingen. Afzonderlijke activeringen creëren onafhankelijke squadrons. Infanterie, burgers, bereden handelaren, vissersboten, handelsschepen, andere oorlogsschepen en buitenlandse eenheden behouden hun bestaande taken.

## Stoppen of omleiden

Klik nogmaals op **AUTO** wanneer de geselecteerde in aanmerking komende eenheden al aan het verkennen zijn. De tooltip wordt **Automatisch verkennen stoppen**. Normale handmatige opdrachten annuleren ook de verkenning voor hun ontvangers. Als je het bevel voert over één lid, blijft de rest van dat team en andere squadrons actief.

## Grenzen

De mod onthult nooit verborgen terrein of leest verborgen waterdiepten of vijandelijk eigendom. Marinebestemmingen hebben minimaal één meter water nodig en een reeds onderzochte marge die overeenkomt met de bewegingsruimte van het schip. Zeeën, toegankelijke rivieren en meren komen in aanmerking; dit is een waterfilter, geen zoutwaterdetector. Schepen verkennen nooit land en cavalerie verkent nooit water.

Native pathfinding verwerkt kustlijnen, obstakels en verbonden routes. Onbereikbare bestemmingen worden tijdelijk geblokkeerd en een ander doel wordt geprobeerd. De mod gaat niet automatisch aan boord, lost, vist of handelt, garandeert geen volledige dekking of garandeert de overleving van een verkenner. Een verkenningsschip kan al passagiers vervoeren; verkenning verandert ze niet.

Als een verkenner onverwachts stopt, zie [Problemen oplossen](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-nl).

## Automatisch herstel

Open de oorspronkelijke spelopties en selecteer de categorie AutoExplorer. Herstel is standaard ingeschakeld voor geneesbare troepen en dorpelingen in eigendom, inclusief eenheden die niet aan het verkennen zijn. Met of onder de 30% gezondheid rent een eenheid naar de dichtstbijzijnde compatibele eigen genezer en wacht binnen genezingsbereik. De genezer behoudt zijn normale gedrag; de mod steelt nooit een geallieerde genezer en vervangt nooit de handmatige bevelen van een genezer.

Bij een gezondheid van 85% hervat de eenheid de opgeslagen wachtrij, zoals verzamelen, bouwen, verplaatsen of vechten. In plaats daarvan voegt een ontdekkingsreiziger zich weer bij zijn oorspronkelijke team. Wijzig beide percentages of schakel herstel uit in de opties. De hervattingslimiet moet de terugtrekkingslimiet overschrijden; ongeldige combinaties gebruiken 30% en 85%.

Als er geen genezer is, behoudt de eenheid zijn huidige orders als er schade optreedt. Als zijn genezer verdwijnt nadat de terugtocht is begonnen, zoekt hij een andere; als er geen overblijft, wacht het totdat er een beschikbaar komt of u een handmatige bestelling geeft. Een handmatige opdracht annuleert het herstel en krijgt gedurende tien seconden prioriteit. Herstel reageert op schadegebeurtenissen en schakelt de functie in; het scant niet voortdurend inactieve legers. Native pathfinding bepaalt nog steeds of een genezer bereikbaar is. Herstel kan geen overleving garanderen.

## Verkenningsmodi en status

Met de modusknop bladert het hele geselecteerde actieve team door deze modi. Door één teamlid te selecteren, verandert dat team; afzonderlijke land- en marine-squadrons blijven gescheiden. De optiecategorie stelt de standaard in voor nieuwe squadrons.

| Modus | Routeringsvoorkeur |
| --- | --- |
| Evenwichtig | nabijgelegen grenzen, verzwaard door de omringende onontdekte ruimte. |
| In de buurt | dichtstbijzijnde bekende grens om eerst het omliggende gebied te bestrijken. |
| Lange afstand | verder bekende grenzen om scouting eerder uit te breiden. |

Modi veranderen de bestemmingsvoorkeur, niet de bewegingssnelheid, zichtbaarheid of geschiktheid voor het terrein. De cavalerie blijft nog steeds aan land en de verkenningsschepen op het water. De tooltip AUTO rapporteert verkenning, hergroepering, ontwijking van gevaar, wachten op een andere route of geen bereikbare grens. Een genezingspictogram meldt zich terugtrekken, herstellende gezondheid of wachten op een genezer voor geselecteerde herstellende eenheden.

## Ontdekkingsmeldingen

Actieve ontdekkingsreizigers kunnen voedsel, vis, hout, steen, metaal en zichtbare vijandelijke stadscentra rapporteren in de lokale chat, met kaartcoördinaten. Schakel deze meldingen uit in de AutoExplorer-opties. Alleen entiteiten die momenteel zichtbaar zijn in de visie van een ontdekkingsreiziger komen in aanmerking; mistige en verborgen entiteiten worden niet geïnspecteerd. Mededelingen zijn lokaal voor de speler, geen berichten die naar tegenstanders worden verzonden.

De eerste scan stelt een basislijn vast. Daaropvolgende scans worden elke twee simulatieseconden uitgevoerd, voegen bronnen van dezelfde soort samen binnen rastercellen van 128 meter, geven prioriteit aan vijandelijke centra en zenden maximaal één melding per vijftien seconden uit. Ontdekkingen tijdens de cooldown worden samengevoegd zonder een vertraagde overstroming. Het record is beperkt tot 1.024 gebieden per speler. Kennisgevingen betekenen de eerste observatie door actieve ontdekkingsreizigers, en niet noodzakelijkerwijs een hulpbron die de speler nog nooit eerder heeft gezien.

## Schatverzameling

Actieve ontdekkingsreizigers verzamelen automatisch zichtbare schatten in de buurt, waaronder schatkisten met grondstoffen, drijvende lading en verzamelbare scheepswrakken. Dit is standaard ingeschakeld en kan worden uitgeschakeld in de AutoExplorer-opties. Objecten moeten de inheemse schatcomponent hebben; decoratieve wrakken, mijnen, bossen en gewone verzamelbare hulpbronnen komen niet in aanmerking.

Eén in aanmerking komend lid verzamelt terwijl de rest van het team wacht. De dichtstbijzijnde schat en verzamelaar worden samen geselecteerd, met deterministische entiteit-ID-banden. Cavalerie- en marine-eenheden houden afzonderlijke doelen aan en reserveren schatten om te voorkomen dat meerdere eigen eenheden naar dezelfde beloning worden gestuurd. Collection maakt gebruik van de eigen vaardigheden, tijd en beloning van het spel. Er worden geen bronnen rechtstreeks door de mod aangemaakt.

Alleen neutrale of eigen schatten die momenteel zichtbaar zijn in het gezichtsveld van een ontdekkingsreiziger, op maximaal 64 meter afstand, komen in aanmerking. Vijandelijk gebied is uitgesloten. De bereikbaarheid van inheemse bewegingen houdt cavalerie op het land en schepen op bevaarbaar water, inclusief het verzamelen vanaf de rand van een groot wrak wanneer dit bereikbaar is. De zichtbaarheid wordt gecontroleerd vóór de doelmetagegevens. De AUTO-tooltip toont de verzamelstatus.

Na het verzamelen, een ingenomen of verdwenen doelwit, of annulering, hervat de ploeg het scouten en hergroepeert ze zich indien nodig. Handmatige commando's, herstel van genezers en inheemse ontwijking hebben prioriteit. Als u het verzamelen uitschakelt, worden actieve omwegen beëindigd. Zoekopdrachten worden één keer per simulatieseconde per actieve ploeg uitgevoerd met behulp van de bestaande verkenningstimer. Een vastgelopen omweg wordt verlaten na tien seconden zonder voortgang, of dertig seconden in totaal; mislukte doelen wachten zestig seconden voordat ze het opnieuw proberen, met maximaal 128 nieuwe pogingen per squadron.

## Gevarengeheugen en zichtbare bedreigingen

Open AutoExplorer-opties om de twee onafhankelijke beveiligingen te configureren. Beide zijn standaard ingeschakeld. Beschadig geheugenrecords waarin een actieve ontdekkingsreiziger gewond raakte, zelfs als de aanvaller verborgen was; het lokaliseert die aanvaller nooit. Land- en waterherinneringen zijn gescheiden. Nieuwe schade verfrist het gebied. Als u het geheugen uitschakelt, worden de records gewist.

| Instelling | Standaard | Toegestane waarden |
| --- | --- | --- |
| Duur schadegeheugen | 120 seconden | 15 tot 600 seconden |
| Straal schadegebied | 48 meter | 16 tot 128 meter |
| Extra vijandelijke aanvalsmarge | 24 meter | 8 tot 64 meter |

Bij de zichtbare risicobeoordeling wordt rekening gehouden met vijandelijke eenheden en gewapende structuren die de ontdekkingsreiziger kunnen beschadigen, inclusief individuele soldaten, groepen, torens en forten. Alleen-vangst- en slacht-alleen-vaardigheden tellen niet mee. De ontwijkingsradius omvat het wapenbereik, de eenheids- en structuurgroottes en de geconfigureerde marge. Bewegende of nieuw verborgen bedreigingen worden elke simulatieseconde opnieuw beoordeeld; verborgen vijandelijke posities worden nooit gevolgd.

Ontdekkingsreizigers wijzen bestemmingen en rechte routepuntsegmenten af ​​die gevaarcirkels overschrijden. Als het team al zichtbaar is, zoekt het team eerst naar een buitenroute naar verkend terrein. Als er geen veilige bekende route beschikbaar is, meldt de AUTO-tooltip dat er op een veiligere route wordt gewacht. Verkenning blijft ingeschakeld en probeert één keer per seconde opnieuw als bedreigingen bewegen of herinneringen vervallen. Bij het omleiden van schatten en het hergroeperen worden dezelfde risicocontroles gebruikt.

Handmatige commando's en herstel van de genezer behouden de prioriteit en hun oorspronkelijke bewegingsgedrag. De waarborgen zijn van toepassing op verkenning, niet op opdrachten die u handmatig geeft of op de terugtrekkingsroute van de genezer. Wijzig de drempels of schakel een van beide beveiligingen uit als een smalle doorgang geblokkeerd blijft. Het wijzigen van de geheugenduur heeft invloed op nieuwe schaderecords; de straal geldt ook voor bestaande records.

Bij risicocontroles wordt gebruik gemaakt van momenteel zichtbare vijanden binnen een straal van 192 meter van actieve verkenners, tot 64 dreigingsgebieden per bewegingsdomein en maximaal 64 herinnerde schadegebieden per speler. Schadelocaties worden samengevoegd in cellen van 32 meter. De controles zijn conservatieve heuristieken voor de selectie van waypoints. Native pathfinding houdt nog steeds rekening met terrein en obstakels en kan een route ombuigen; deze controles garanderen geen overleving en voorspellen geen onzichtbare versterkingen.

## Aanvullende squadroutes

Start de verkenning afzonderlijk voor elk team dat je wilt coördineren. Samen geactiveerde eenheden blijven één squad per bewegingsdomein. Verschillende landsquadrons geven de voorkeur aan verschillende gebieden; marine-squadrons coördineren onafhankelijk met andere marine-squadrons. De functie is standaard ingeschakeld in de AutoExplorer-opties.

| Instelling | Standaard | Toegestane waarden |
| --- | --- | --- |
| Gewenste exploratiescheiding | 96 meter | 48 tot 240 meter |
| Recente berichtgevingsgeheugen | 90 seconden | 15 tot 300 seconden |

Nieuwe bestemmingen geven de voorkeur aan gebieden weg van de doelen van andere squadrons en aan rechte routecorridors. Recente posities die door andere squadrons zijn bezocht, krijgen een kleinere vermijdingsvoorkeur. Een ploeg bestraft zijn eigen parcours niet. De eerste 32 meter van elke geplande corridor zijn uitgesloten van de corridorvergelijking, waardoor groepen dezelfde basis kunnen verlaten. Doelen hebben daar nog steeds invloed op de gebiedsselectie.

Dit zijn voorkeuren in plaats van exclusieve territoria. Als er slechts één veilige grens of smalle doorgang beschikbaar is, kunnen squads deze delen in plaats van te stoppen. Bestaande routeringsmodi zijn nog steeds van toepassing. Coördinatie splitst een squadron niet op, voegt geen squadrons samen, onthult geen verborgen terrein of garandeert geen overlap. Native pathfinding kan zich om obstakels heen buigen en gedeelde passages gebruiken.

Gevaarcontroles, inheemse ontwijking, herstel van genezers en handmatige opdrachten behouden prioriteit. Blootgestelde squadrons negeren de coördinatie terwijl ze ontsnappen. Squads die pauzeren voor genezing, hergroepering, gevaar of het verzamelen van schatten geven hun live grensclaims vrij; de onlangs waargenomen dekking blijft tot de vervaldatum bestaan. Schatbezit en collectiereserveringen behouden hun bestaande gedrag.

Schakel complementaire routes uit om gebieds- en corridorvoorkeuren te verwijderen en het dekkingsgeheugen te wissen. Het oudere vermijden van exacte bestemmingen blijft bestaan. Wijzigingen zijn van toepassing wanneer de volgende bestemming is gepland, zonder bewegende squadrons voortdurend te onderbreken. Wijzigingen in de dekkingsduur zijn van invloed op nieuwe of vernieuwde monsters. Scheidingswijzigingen hebben invloed op de volgende bestemmingskeuze.

De dekking bemonstert de daadwerkelijke posities van verkenners één keer per simulatieseconde in cellen van 48 meter, met maximaal 256 records per speler en een afzonderlijke groepsidentiteit in elk record. Verlopen records verdwijnen automatisch. Het dekkingsgeheugen registreert waargenomen posities, niet onbezochte bestemmingen. Coördinatie leest nooit vijandelijke metadata of verborgen terrein.
