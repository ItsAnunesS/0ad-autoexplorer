<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/header.svg?v=bfb28f0fd337" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/download.svg?v=528f3d1e895e" width="180" alt="downloaden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/guide.svg?v=26bfe38b312e" width="180" alt="Lees de handleiding"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/issues.svg?v=d4f25769c663" width="180" alt="Een probleem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/contribute.svg?v=a9935621f336" width="180" alt="Draag bij"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/nl.svg" width="34" height="26" alt="Nederlands" title="Nederlands"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Talen">🌐</a></p>

<!-- presentation:end -->

# Ontwikkeling

Gebruik Node.js 24 en Python 3. Geef de voorkeur aan Docker voor reproduceerbare lokale controles. De mod heeft geen npm-runtime-afhankelijkheden; releasetools zijn vastgezette ontwikkelingsafhankelijkheden.

## Architectuur

| Pad | Verantwoordelijkheid |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Commandozichtbaarheid, selectie van in aanmerking komende cavalerie- en verkenningsschepen en native gelokaliseerde tooltips |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministische routing, squads, annulering en vertrouwde GUI-statusquery's |
| `mod/l10n/` | Native gettext-catalogi en -sjabloon |
| `updater/` | Optionele externe Flatpak launcher-updater |
| `tests/` | Eenheids-, verpakkings-, updater-, lokalisatie- en Wiki-controles; wegwerpmotorsondes |
| `docs/wiki/` | Bronnen van wiki-pagina's beoordeeld, inclusief alle ondersteunde landedities |

Hergebruik native bewegings-API's. Cavalerie gebruikt inheemse formaties; schepen gebruiken de nulformatie en inheemse gedistribueerde groepsbewegingen. Verdeel de gemengde selecties in onafhankelijke land- en marinegroepen. Gebruik elke scheepsbewegingsklasse en minstens één meter water bij bekende bestemmingsmonsters; inspecteer nooit verborgen kustlijnmonsters. Native pathfinding valideert daadwerkelijke routes. Houd één gedeelde spelertimer bij en bewaar de opgeslagen cavaleriestatus.

 Zorg ervoor dat de routering deterministisch is, dat de status serialiseerbaar is en dat de verwerking begrensd is. Inspecteer geen verborgen terrein, geef geen commando's aan buitenlandse eenheden en voer geen gedownloade hostcode-uitvoering uit.

## Vereiste controles

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulatiewijzigingen vereisen ook een echte 0 A.D. 0.28.0-test, indien beschikbaar. `tests/naval-probe.js` bestuurt drie daadwerkelijke verkenningsschepen op `scenarios/treasure_islands`, controleert waterdoelen, cohesie, voortgang van de verkenning, scheiding van cavalerie, ongewijzigde visorders en gedeeltelijke handmatige annulering. Laad het na de runtime-component in een wegwerpbare testmod en gebruik een geïsoleerd XDG-profiel; Installeer nooit probes in de productiemod. Wegwerpsondes mogen niet worden verzonden. Voer lokalisatietests uit wanneer u de systeemeigen lokalisatie-integratie wijzigt. Registreer wat er is gebeurd en wat niet kon worden uitgevoerd.

## Elke codewijziging

Voeg zinvolle geautomatiseerde tests toe voor het gewijzigde gedrag of contract, inclusief regressiedekking voor oplossingen. Update de betrokken bestaande documentatie en de relevante Engelse Wiki-pagina's met dezelfde wijziging. Update ook hun vertaalde tegenhangers in elke ondersteunde landinstelling. Deze vereiste geldt ook voor interne wijzigingen: documenteer relevante contracten, beperkingen of verificatieprocedures. Codebeoordeling moet tests, bestaande documentatie en wiki-updates omvatten. Het Wiki-landinstellingsmanifest moet overeenkomen met de spelcatalogi; tests controleren ook technische voorbeelden en taalnavigatie.

In de hoofdopslagplaats worden Wiki-bronnen opgeslagen ter beoordeling. Nadat stabiele wijzigingen `master` hebben bereikt, publiceert een beheerder die pagina's naar de afzonderlijke Git-repository van de Wiki en verifieert de livepagina's. Behandel bewerkingen die alleen uit de bron afkomstig zijn, niet als een voltooide Wiki-publicatie. De publicatieprocedure bevindt zich in [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Uitgaven

`master` is stabiel en `dev` is integratie. Blijf bij uw huidige vestiging tenzij wijzigingen in de vestiging zijn toegestaan. Gebruik Conventional Commits. Succesvolle CI op `master` gebruikt release-it om de versie te bepalen, metadata en changelog bij te werken, een tag te maken en assets te publiceren. Update releaseversies of tags niet handmatig. Voor commits met alleen documentatie is geen gamerelease vereist.

Zie [repository-instructies](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) en [bijdragerichtlijnen](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Herstel- en ontdekkingscontracten

`mod/simulation/components/zz_local_recovery.js` verwerkt systeemeigen gezondheidsmeldingen en valideert opdrachten voor gesynchroniseerde instellingen. AI-spelers worden niet beïnvloed totdat hun eigen instellingencommando herstel mogelijk maakt. Recovery maakt gebruik van een aparte gedeelde spelertimer van 500 milliseconden terwijl er eenheden in behandeling of herstellende zijn, met maximaal 32 nieuwe kandidaten per beurt. Compatibele eigen genezers worden gesorteerd op entiteits-ID voor deterministische afstandsbanden. Opgeslagen native orderwachtrijen zijn diepe kopieën; eigendom, dood, garnizoen, handmatige annulering en vertrek van de formatie moeten de controlegrenzen behouden. Volledig genezen eenheden blijven in aanmerking voor herstel, ook al meldt de plaatselijke gezondheidszorg dat ze niet te genezen zijn.

`mod/gui/options/zz_local_autoexplorer_options.js` voegt één categorie toe voordat de oorspronkelijke opties worden bevroren. `mod/gui/session/zz_local_recovery.js` synchroniseert voorkeuren via netwerkopdrachten, voegt een gebruikersinterface voor modus en herstelstatus toe en vertaalt volledige berichten. Simulatiecode mag lokale voorkeuren nooit rechtstreeks lezen. Bij herhaald afspelen worden geen voorkeursopdrachten geplaatst.

`mod/simulation/components/zz_local_scout_notifications.js` voert zoekopdrachten uit naar nabijgelegen identiteiten, maar controleert de werkelijke zichtbaarheid voordat de metagegevens van de entiteit worden geïnspecteerd. Broncellen en meldingslimieten zijn serialiseerbare spelersstatussen. Discovery is informatief en kan geen routing met verborgen status aansturen. `tests/recovery.test.cjs` omvat herstel, hervatting, handmatige prioriteit, validatie, serialisatie, modi en ontdekkingsprivacy. `tests/recovery-probe.js` controleert retraite voor echte genezers, inheemse genezing en automatische hervatting van bestellingen op `random/mainland` in een geïsoleerd profiel. Houd sondes uit de release-archieven.

## Schatomwegen

`mod/simulation/components/zz_local_treasures.js` hergebruikt de gedeelde scoutingtimer en eigen schatverzameling. Ruimtelijke zoekopdrachten retourneren schat-ID's in de buurt; huidige zichtbaarheid moet voorafgaan aan alle doelcomponentlezingen. Compatibiliteit met inheemse verzamelaars, bereikbaarheid van bewegingen, neutraal of eigen eigendom en bekend territorium beperken de kandidaten. Entiteits-ID's verbreken de afstandsbanden op deterministische wijze. Reserveringen per groep voorkomen dubbele eigen opdrachten zonder land- en watersquadrons samen te voegen.

Schatstatus en begrensde deadlines voor nieuwe pogingen zijn eenvoudige serialiseerbare groepsvelden. Zet een native stop in de rij na het verzamelen om te voorkomen dat de standaard-schatketen van de game de gevalideerde selectie omzeilt. Annulering mag nooit een handmatig gecontroleerde, buitenlandse, genezende of vluchtende verzamelaar tegenhouden. Overeenkomende GUI-instellingen zijn gesynchroniseerde opdrachten en oude instellingen zonder dat de verzameling van schatvlaggen is ingeschakeld.

`tests/treasures.test.cjs` omvat selectie, privacy, bereikbaarheid, teamcoördinatie, reserveringen, onderbreking, nieuwe pogingen en opgeslagen status. `tests/treasure-probe.js` draait op `scenarios/treasure_islands` in een geïsoleerd profiel, controleert twee cavalerie- en twee verkenningsschepen, verzamelt metaal, drijvende lading en een wrak, verifieert inheemse beloningen en bevestigt de hervatte verkenning. Verzend nooit sondes.

## Waargenomen gevaar en routebeoordeling

`mod/simulation/components/zz_local_scout_risk.js` verwerkt systeemeigen gezondheidswijzigingen zonder entiteiten van aanvallers te lezen. Alleen actieve ontdekkingsreizigers registreren hun eigen schadepositie. Normale spelerrecords maken gebruik van domeinspecifieke cellen van 32 meter, vervaltijden van simulaties, een limiet van 64 records en deterministische uitzetting. Instellingen zijn gevalideerde gesynchroniseerde opdrachten; oude instellingen zonder risicovelden krijgen de gedocumenteerde standaardwaarden.

De gedeelde verkenningstimer vernieuwt zichtbare momentopnamen van bedreigingen één keer per seconde. Native ruimtelijke zoekopdrachten bestrijken 192 meter rond actieve ontdekkingsreizigers; daadwerkelijke zichtbaarheid moet voorafgaan aan alle vijandelijke componentlezingen. Vijandelijk eigendom, gezondheid, ondersteunde schadelijke aanvallen, compatibiliteit met native aanvallen, bereik en voetafdrukken definiëren maximaal 64 cirkels per domein. Onderzoek geen verborgen aanvallerposities en volg geen mistige vijanden. Risico-snapshots en geheugen moeten serialisatie overleven.

Pure cirkel- en segmenttests valideren de voorgestelde rechte gang van elk teamlid. Naar buiten vluchten is toegestaan ​​als je al in een cirkel bent; onveilige bestemmingen blijven uitgesloten. Een blootgestelde ploeg mag een verkend tussenliggend ontsnappingspunt kiezen zonder dat er een grens nodig is. Geblokkeerde squadrons behouden de automatisering en proberen het één keer per seconde opnieuw. Het selecteren van schatten, het actief verzamelen en hergroeperen moeten dezelfde routecontroles gebruiken, terwijl de prioriteit voor handmatig, genezen en inheemse ontwijking behouden blijft. Native pathfinding kan zich om obstakels heen buigen; dit is waypoint-filtering in plaats van een vervangende pathfinder.

`tests/risk.test.cjs` omvat zichtbaarheidsgrenzen, eigendom, aanvalscompatibiliteit, voetafdrukken, routeoverschrijdingen, ontsnapping, wachten, vervaldatum, staatslimieten, serialisatie en onderbreking van schatten. `tests/risk-probe.js` draait op `random/mainland` in een geïsoleerd 0 A.D. 0.28.0-profiel. Het maakt gebruik van twee cavalerie en een daadwerkelijke vijandelijke verdedigingstoren, controleert inheemse detectie, veilige squadronbestemmingen of wachten, beschadiging van het geheugen, vervaldatum en gedeeltelijke handmatige annulering. Verzend nooit sondes.

## Aanvullende routecontracten

`mod/simulation/components/zz_local_scout_coordination.js` bouwt tijdelijke routevoorkeuren per domein op van de actieve grensbestemmingen en huidige posities van andere squadrons. Genezende, ontwijkende, hergroeperende, waardevolle, geblokkeerde, ongeldige en buitenlandse leden mogen geen levende grensclaims hebben. Reserveringen voor exacte bestemmingen worden onafhankelijk geteld voor land en water. Dubbele reserveringen mogen niet verloren gaan als een team opnieuw plant.

De gedeelde verkenningstimer bemonstert eenmaal per seconde werkelijke verkenningsposities in groepsspecifieke cellen van 48 meter. De spelerstatus bevat maximaal 256 gewone dekkingsrecords, deterministische vervaldatum en uitzetting, en de volgende bemonsteringstijd. Bewaar de opgeslagen status; oude instellingen zonder coördinatievelden gebruiken de gedocumenteerde standaardwaarden. Als u de coördinatie uitschakelt, wordt de dekking en de monsterdeadline gewist.

De grensplanner past coördinatie alleen toe na controles op zicht, terrein, eigendom, geblokkeerd pad en risico. De live doel- en routedruk is sterker dan de recente berichtgevingsdruk. Rechte gangen worden vergeleken na het trimmen van de eerste 32 meter. Voorkeuren zorgen er nooit voor dat de enige veilige kandidaat niet in aanmerking komt. Vluchtroutes omzeilen de coördinatie. Bereken voorkeuren alleen opnieuw voor nieuwe bestemmingen, zonder extra timers te introduceren of actieve bewegingen te overschrijven.

`tests/coordination.test.cjs` omvat scheiding, kruisende corridors, eigendom, domeinisolatie, waargenomen dekking, vervaldatum, serialisatie, begrensde status, onderbroken claims, handmatige annulering, beperkte alternatieven en uitgeschakelde instellingen. `tests/coordination-probe.js` draait op `scenarios/treasure_islands` in een geïsoleerd 0 A.D. 0.28.0-profiel. Het start twee land- en twee marine-squadrons, controleert de afzonderlijke groepsstatus, gescheiden bestemmingsgebieden, verkenningsvoortgang, dekking en handmatige vrijgave van claims. Verzend nooit sondes.

<!-- documentation-tooling:start -->

## Documentatieontwerp

Documentatiebeelden en vertaalde READMEs worden gegenereerd op basis van het landinstellingsmanifest, de gelokaliseerde kopie en Wiki-inhoud. Voer de documentatiegenerator uit nadat u deze bronnen hebt bewerkt; validatie verwerpt verouderde uitvoer. Controleer elke taal bij het wijzigen van kaarttekst of navigatie.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
