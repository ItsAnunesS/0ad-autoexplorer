[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Svenska](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Initial automatisk översättning. Granskning av flytande talare behövs fortfarande.

# Utveckling

Använd Node.js 24 och Python 3. Föredra Docker för reproducerbara lokala kontroller. Moden har inga npm runtime-beroenden; releaseverktyg är fästa utvecklingsberoenden.

## Arkitektur

| Väg | Ansvar |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Kommandosynlighet, kavallerival och inbyggda lokaliserade verktygstips |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministisk routing, squads, annullering och betrodda GUI-tillståndsfrågor |
| `mod/l10n/` | Inbyggda gettext-kataloger och mall |
| `updater/` | Valfri extern Flatpak launcher updater |
| `tests/` | Enhets-, paketerings-, uppdaterings-, lokaliserings- och Wiki-kontroller; engångsmotorsonder |
| `docs/wiki/` | Granskade Wiki-sidkällor, inklusive alla språkversioner som stöds |

Återanvänd inbyggda rörelse- och formations-API:er. Håll routing deterministisk, serialiserbar tillstånd och bearbetningsbegränsad. Inspektera inte dold terräng, utfärda inte kommandon till främmande enheter eller inför exekvering av nedladdad värdkod.

## Obligatoriska kontroller

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simuleringsändringar kräver också ett riktigt 0 A.D. 0.28.0-test när det är tillgängligt. Engångssonder får inte skickas. Kör lokaliseringssonder när du ändrar den inbyggda lokaliseringsintegrationen. Anteckna vad som gick och vad som inte kunde springa.

## Varje kodändring

Lägg till meningsfulla automatiserade tester för ändrat beteende eller kontrakt, inklusive regressionstäckning för korrigeringar. Uppdatera den berörda befintliga dokumentationen och relevanta engelska Wiki-sidor i samma ändring. Uppdatera även deras översatta motsvarigheter i alla språk som stöds. Detta krav gäller även för interna ändringar: dokumentera relevanta kontrakt, begränsningar eller verifieringsförfaranden. Kodgranskning måste inkludera tester, befintlig dokumentation och Wiki-uppdateringar. Wiki-lokalmanifestet måste matcha spelkatalogerna; tester kontrollerar även tekniska exempel och språknavigering.

Huvudarkivet lagrar Wiki-källor för granskning. Efter att stabila förändringar når `master`, publicerar en underhållare dessa sidor till Wikis separata Git-förråd och verifierar live-sidorna. Behandla inte redigeringar av enbart källkod som en färdig Wiki-publikation. Publiceringsproceduren finns i [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Släpps

`master` är stabil och `dev` är integration. Stanna kvar på din nuvarande filial om inte filialändringar är auktoriserade. Använd konventionella förpliktelser. Framgångsrik CI på `master` använder release-it för att fastställa versionen, uppdatera metadata och ändringslogg, skapa en tagg och publicera tillgångar. Bump inte manuellt versioner eller taggar. Enbart dokumentation kräver ingen spelutgåva.

Se [förvarsinstruktioner](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) och [riktlinjer för bidrag](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
