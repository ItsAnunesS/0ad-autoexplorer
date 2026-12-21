<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/download.svg" width="180" alt="downloaden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/guide.svg" width="180" alt="Lees de handleiding"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/issues.svg" width="180" alt="Een probleem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/contribute.svg" width="180" alt="Draag bij"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/nl.svg" width="34" height="26" alt="Nederlands" title="Nederlands"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Talen">🌐</a></p>

<!-- presentation:end -->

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

<!-- documentation-tooling:start -->

## Documentatieontwerp

Documentatiebeelden en vertaalde READMEs worden gegenereerd op basis van het landinstellingsmanifest, de gelokaliseerde kopie en Wiki-inhoud. Voer de documentatiegenerator uit nadat u deze bronnen hebt bewerkt; validatie verwerpt verouderde uitvoer. Controleer elke taal bij het wijzigen van kaarttekst of navigatie.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
