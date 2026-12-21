<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/header.svg?v=bfb28f0fd337" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/download.svg?v=528f3d1e895e" width="180" alt="downloaden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/guide.svg?v=26bfe38b312e" width="180" alt="Lees de handleiding"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/issues.svg?v=d4f25769c663" width="180" alt="Een probleem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/contribute.svg?v=a9935621f336" width="180" alt="Draag bij"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/nl.svg" width="34" height="26" alt="Nederlands" title="Nederlands"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Talen">🌐</a></p>

<!-- presentation:end -->

> Initiële automatische vertaling. Beoordeling door vloeiende sprekers is nog steeds nodig.

# Lokalisatie

## In het spel

Runtime-opdrachttekst gebruikt `translateWithContext("Auto Explorer", "Complete English message")`. Het spel selecteert de actieve landinstelling en levert de Engelse fallback. Individuele, squad- en stopacties zijn afzonderlijke volledige berichten; vertaalde fragmenten mogen niet worden samengevoegd om grammaticale zinnen te vormen.

`mod/l10n/` bevat catalogi voor alle 27 vertaallandinstellingen die worden geleverd in de ondersteunde 0 A.D. 0.28.0-build. Amerikaans Engels is de bron. Eerste vertalingen moeten door vloeiende sprekers worden beoordeeld. De mod-naam en metadata blijven Engels omdat de mod-selector metadata woordelijk weergeeft. De CLI-uitvoer van de hostupdater blijft ook Engels.

Na het wijzigen van bronberichten:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Update elk PO-bestand in de doeltaal vóór validatie. Controles wijzen verouderde sjablonen, ontbrekende of verouderde berichten, lege vertalingen, dubbele vermeldingen en vage vermeldingen af. `msgfmt --check` biedt een extra gettext-syntaxiscontrole, indien beschikbaar. De native GUI-sonde controleert het daadwerkelijke laden en terugvallen van het woordenboek; het bewijst geen taalkundige kwaliteit.

## In de Wiki

Engelse pagina's gebruiken namen zonder achtervoegsel, met `Home` als toegangspunt. Elke andere ondersteunde landinstelling heeft een complete set pagina's met een landinstellingsachtervoegsel, bijvoorbeeld `Installation-pt-BR` en `Installation-ja`. De Wiki omvat Amerikaans Engels plus elke landinstelling met een PO-catalogus in `mod/l10n/`, inclusief Brits Engels. `docs/wiki-locales.json` registreert namen in de moedertaal en stabiele paginaachtervoegsels. De gedeelde zijbalk presenteert eerst Engelse onderwerpen, gevolgd door taalinvoerpunten.

Elke inhoudspagina linkt naar de Engelse editie en de taalkiezer van het onderwerp op de pagina Talen. Die selector linkt in elke taal rechtstreeks naar hetzelfde onderwerp. GitHub host afzonderlijke pagina's; dit project biedt expliciete navigatie in plaats van automatische localedetectie. Wiki-vertalingen worden onderhouden als Markdown, onafhankelijk van de PO-berichttekst van het spel, terwijl de ondersteunde landinstellingen moeten overeenkomen.

Wanneer u een mod-landinstelling toevoegt, werkt u het Wiki-landinstellingsmanifest bij, vertaalt u alle zeven documentatieonderwerpen en werkt u de paginanavigatie, de taalkiezer en de zijbalk bij. De Wiki-tests vergelijken de dekking met de daadwerkelijke mod-catalogi, valideren bestemmingen en technische voorbeelden en wijzen ontbrekende landedities af. Wanneer u een pagina wijzigt, update dan elke bestaande vertaling voordat u deze publiceert. Initiële geautomatiseerde vertalingen moeten door vloeiende sprekers worden beoordeeld; geautomatiseerde controles verifiëren de structuur en dekking, niet de betekenis of terminologie.

Bron- en publicatie-instructies: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Herstel, modi en ontdekkingen

De categorie eigen opties, de verkenningsstatus, de moduslabels, de herstelstatus en ontdekkingsmeldingen gebruiken dezelfde contextuele catalogi als de verkenningsopdracht. Behoud de tijdelijke aanduidingen voor benoemde coördinaten exact bij het vertalen van mededelingen. Configuratiesleutels, netwerkopdracht-ID's en simulatiestatuscodes blijven in het Engels; het zijn geen naar de gebruiker gerichte labels.
