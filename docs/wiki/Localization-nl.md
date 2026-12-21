[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Nederlands](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-nl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization)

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
