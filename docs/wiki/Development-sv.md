<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/header.svg?v=6aec27a2baf9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/download.svg?v=9ad5b48a76b1" width="180" alt="Ladda ner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/guide.svg?v=fa7784eedbcb" width="180" alt="Läs guiden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/issues.svg?v=4f8d63a188c4" width="180" alt="Rapportera ett problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/contribute.svg?v=abccaccf0789" width="180" alt="Bidra"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/se.svg" width="34" height="26" alt="Svenska" title="Svenska"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Språk">🌐</a></p>

<!-- presentation:end -->

# Utveckling

Använd Node.js 24 och Python 3. Föredrar Docker för reproducerbara lokala kontroller. Moden har inga npm runtime-beroenden; releaseverktyg är fästa utvecklingsberoenden.

## Arkitektur

| Väg | Ansvar |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Kommandosynlighet, val av valbart kavalleri och scoutskepp och lokaliserade verktygstips |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministisk routing, squads, annullering och betrodda GUI-tillståndsfrågor |
| `mod/l10n/` | Inbyggda gettext-kataloger och mall |
| `updater/` | Valfri extern Flatpak launcher updater |
| `tests/` | Enhets-, paketerings-, uppdaterings-, lokaliserings- och Wiki-kontroller; engångsmotorsonder |
| `docs/wiki/` | Granskade Wiki-sidkällor, inklusive alla språkversioner som stöds |

Återanvänd inbyggda rörelse-API:er. Kavalleriet använder inhemska formationer; fartyg använder nollbildningen och infödd distribuerad grupprörelse. Dela upp blandade urval i oberoende land- och maringrupper. Använd varje fartygsrörelseklassfrigång och minst en meter vatten vid kända destinationsprover; inspektera aldrig dolda strandlinjeprover. Native pathfinding validerar faktiska rutter. Behåll en delad spelartimer och bevara sparad kavalleritillstånd.

 Håll routing deterministisk, serialiserbar tillstånd och bearbetningsbegränsad. Inspektera inte dold terräng, utfärda inte kommandon till främmande enheter eller inför exekvering av nedladdad värdkod.

## Obligatoriska kontroller

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Simuleringsändringar kräver också ett riktigt 0 A.D. 0.28.0-test när det är tillgängligt. `tests/naval-probe.js` driver tre faktiska scoutfartyg på `scenarios/treasure_islands`, kontrollerar vattenmål, sammanhållning, prospekteringsframsteg, separation från kavalleri, oförändrade fiskeorder och partiell manuell avbokning. Ladda den efter runtime-komponenten i en engångstestmod och använd en isolerad XDG-profil; installera aldrig sonder i produktionsmoden. Engångssonder får inte skickas. Kör lokaliseringssonder när du ändrar den inbyggda lokaliseringsintegrationen. Anteckna vad som gick och vad som inte kunde springa.

## Varje kodändring

Lägg till meningsfulla automatiserade tester för ändrat beteende eller kontrakt, inklusive regressionstäckning för korrigeringar. Uppdatera den berörda befintliga dokumentationen och relevanta engelska Wiki-sidor i samma ändring. Uppdatera även deras översatta motsvarigheter i alla språk som stöds. Detta krav gäller även för interna ändringar: dokumentera relevanta kontrakt, begränsningar eller verifieringsförfaranden. Kodgranskning måste inkludera tester, befintlig dokumentation och Wiki-uppdateringar. Wiki-lokalmanifestet måste matcha spelkatalogerna; tester kontrollerar även tekniska exempel och språknavigering.

Huvudarkivet lagrar Wiki-källor för granskning. Efter att stabila förändringar når `master`, publicerar en underhållare dessa sidor till Wikis separata Git-förråd och verifierar live-sidorna. Behandla inte redigeringar av enbart källkod som en färdig Wiki-publikation. Publiceringsproceduren finns i [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Släpps

`master` är stabil och `dev` är integration. Stanna kvar på din nuvarande filial om inte filialändringar är auktoriserade. Använd Conventional Commits. Framgångsrik CI på `master` använder release-it för att fastställa versionen, uppdatera metadata och ändringslogg, skapa en tagg och publicera tillgångar. Bump inte manuellt versioner eller taggar. Enbart dokumentation kräver ingen spelutgåva.

Se [förvarsinstruktioner](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) och [riktlinjer för bidrag](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Dokumentationsdesign

Dokumentationsbilder och översatta READMEs genereras från språkmanifestet, lokaliserad kopia och Wiki-innehåll. Kör dokumentationsgeneratorn efter att ha redigerat dessa källor; validering avvisar inaktuella utdata. Granska alla språk när du byter korttext eller navigering.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
