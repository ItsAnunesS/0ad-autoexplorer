[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Nederlands](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Initiële automatische vertaling. Beoordeling door vloeiende sprekers is nog steeds nodig.

# Ontwikkeling

Gebruik Node.js 24 en Python 3. Geef de voorkeur aan Docker voor reproduceerbare lokale controles. De mod heeft geen npm-runtime-afhankelijkheden; releasetools zijn vastgezette ontwikkelingsafhankelijkheden.

## Architectuur

| Pad | Verantwoordelijkheid |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Commandozichtbaarheid, cavalerieselectie en native gelokaliseerde tooltips |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministische routing, squads, annulering en vertrouwde GUI-statusquery's |
| `mod/l10n/` | Native gettext-catalogi en -sjabloon |
| `updater/` | Optionele externe Flatpak launcher-updater |
| `tests/` | Eenheids-, verpakkings-, updater-, lokalisatie- en Wiki-controles; wegwerpmotorsondes |
| `docs/wiki/` | Bronnen van wiki-pagina's beoordeeld, inclusief alle ondersteunde landedities |

Hergebruik native bewegings- en formatie-API's. Zorg ervoor dat de routering deterministisch is, dat de status serialiseerbaar is en dat de verwerking begrensd is. Inspecteer geen verborgen terrein, geef geen commando's aan buitenlandse eenheden en voer geen gedownloade hostcode-uitvoering uit.

## Vereiste controles

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simulatiewijzigingen vereisen ook een echte 0 A.D. 0.28.0-test, indien beschikbaar. Wegwerpsondes mogen niet worden verzonden. Voer lokalisatietests uit wanneer u de systeemeigen lokalisatie-integratie wijzigt. Registreer wat er is gebeurd en wat niet kon worden uitgevoerd.

## Elke codewijziging

Voeg zinvolle geautomatiseerde tests toe voor het gewijzigde gedrag of contract, inclusief regressiedekking voor oplossingen. Update de betrokken bestaande documentatie en de relevante Engelse Wiki-pagina's met dezelfde wijziging. Update ook hun vertaalde tegenhangers in elke ondersteunde landinstelling. Deze vereiste geldt ook voor interne wijzigingen: documenteer relevante contracten, beperkingen of verificatieprocedures. Codebeoordeling moet tests, bestaande documentatie en wiki-updates omvatten. Het Wiki-landinstellingsmanifest moet overeenkomen met de spelcatalogi; tests controleren ook technische voorbeelden en taalnavigatie.

In de hoofdopslagplaats worden Wiki-bronnen opgeslagen ter beoordeling. Nadat stabiele wijzigingen `master` hebben bereikt, publiceert een beheerder die pagina's naar de afzonderlijke Git-repository van de Wiki en verifieert de livepagina's. Behandel bewerkingen die alleen uit de bron afkomstig zijn, niet als een voltooide Wiki-publicatie. De publicatieprocedure bevindt zich in [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Uitgaven

`master` is stabiel en `dev` is integratie. Blijf bij uw huidige vestiging tenzij wijzigingen in de vestiging zijn toegestaan. Gebruik conventionele commits. Succesvolle CI op `master` gebruikt release-it om de versie te bepalen, metadata en changelog bij te werken, een tag te maken en assets te publiceren. Update releaseversies of tags niet handmatig. Voor commits met alleen documentatie is geen gamerelease vereist.

Zie [repository-instructies](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) en [bijdragerichtlijnen](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
