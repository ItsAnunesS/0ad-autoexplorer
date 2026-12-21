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

## Återställnings- och upptäcktskontrakt

`mod/simulation/components/zz_local_recovery.js` lindar inbyggda hälsomeddelanden och validerar synkroniserade inställningskommandon. AI-spelare är opåverkade tills deras eget inställningskommando möjliggör återställning. Recovery använder en separat delad 500 millisekunders spelartimer medan väntande eller återhämtande enheter finns, med högst 32 nya kandidater per tur. Kompatibla egna healers sorteras efter enhets-ID för deterministiska distansband. Sparade inbyggda beställningsköer är djupa kopior; ägande, dödsfall, garnisonering, manuell annullering och formationsavgång måste bevara kontrollgränserna. Fullständigt läkta enheter förblir kvalificerade att slutföra återhämtningen även om infödda hälsa rapporterar dem som oläkbara.

`mod/gui/options/zz_local_autoexplorer_options.js` lägger till en kategori innan inbyggda alternativ fryses. `mod/gui/session/zz_local_recovery.js` synkroniserar inställningar genom nätverkskommandon, lägger till läge och återställningsstatus UI och översätter fullständiga meddelanden. Simuleringskod får aldrig läsa lokala inställningar direkt. Uppspelning på nytt lägger inte upp preferenskommandon.

`mod/simulation/components/zz_local_scout_notifications.js` frågar efter närliggande identiteter men kontrollerar faktisk synlighet innan enhetens metadata inspekteras. Resursceller och meddelandegränser är serialiserbara spelartillstånd. Upptäckt är informativt och kan inte köra routing i dold tillstånd. `tests/recovery.test.cjs` täcker återställning, återupptagande, manuell prioritet, validering, serialisering, lägen och sekretess för upptäckt. `tests/recovery-probe.js` kontrollerar verklig healerretreat, infödd healing och automatiskt återupptagande av order på `random/mainland` i en isolerad profil. Håll undersökningar borta från utgivningsarkiv.

## Skattomvägar

`mod/simulation/components/zz_local_treasures.js` återanvänder den delade scoutingtimern och inhemska skattsamlingen. Rumsliga frågor returnerar närliggande skatt-ID; aktuell synlighet måste föregå alla målkomponentavläsningar. Inbyggd samlarkompatibilitet, rörelsenärbarhet, neutralt eller eget ägande och känt territorium begränsar kandidater. Entitets-ID:n bryter avståndsband deterministiskt. Reservationer per grupp förhindrar dubbletter av egna uppdrag utan att slå samman land- och vattenlag.

Skatttillstånd och begränsade återförsöksdeadlines är vanliga gruppfält som kan serialiseras. Ställ ett inbyggt stopp i kö efter insamling för att förhindra att spelets standardkedjning av närliggande skatter kringgår validerat urval. Avbokning får aldrig stoppa en manuellt styrd, främmande, helande eller flyende samlare. Matchande GUI-inställningar är synkroniserade kommandon och gamla inställningar utan en skattflagga håller samlingen aktiverad.

`tests/treasures.test.cjs` täcker urval, integritet, nåbarhet, truppkoordination, reservationer, avbrott, omförsök och sparat tillstånd. `tests/treasure-probe.js` körs på `scenarios/treasure_islands` i en isolerad profil, kontrollerar två kavalleri- och två scoutfartyg, samlar metall, flytande last och ett vrak, verifierar inhemska belöningar och bekräftar återupptagen utforskning. Skicka aldrig sonder.

## Observerad fara och ruttbedömning

`mod/simulation/components/zz_local_scout_risk.js` omsluter inhemska hälsoförändringar utan att läsa angriparentiteter. Endast aktiva upptäcktsresande registrerar sin egen skadeposition. Vanliga spelarposter använder domänspecifika 32-metersceller, simuleringsförfallotider, en 64-postgräns och deterministisk vräkning. Inställningar är validerade synkroniserade kommandon; gamla inställningar utan riskfält får de dokumenterade standardinställningarna.

Den delade utforskningstimern uppdaterar ögonblicksbilder av synliga hot en gång per sekund. Inbyggda rumsliga frågor täcker 192 meter runt aktiva utforskare; faktisk synlighet måste föregå alla fiendens komponentläsningar. Fiendens ägande, hälsa, stödda skadliga attacker, inbyggd attackkompatibilitet, räckvidd och fotspår definierar högst 64 cirklar per domän. Fråga inte efter dolda angriparpositioner eller följ inte immiga fiender. Riskbilder och minne måste överleva serialisering.

Rena cirkel- och segmenttester validerar varje lagmedlems föreslagna raka korridor. Utåtgående flykt är tillåten när du redan är inne i en cirkel; osäkra destinationer förblir uteslutna. En exponerad trupp kan välja en utforskad mellanliggande flyktpunkt utan att behöva en gräns. Blockerade grupper behåller automatiseringen och försöker igen en gång per sekund. Val av skatter, aktiv insamling och omgruppering måste använda samma ruttkontroller samtidigt som man behåller prioritet för manuell, helande och inhemsk undanflykt. Native pathfinding kan kurva runt hinder; detta är waypointfiltrering snarare än en ersättningssökvägssökare.

`tests/risk.test.cjs` täcker synbarhetsgränser, ägande, attackkompatibilitet, fotspår, ruttkorsningar, flykt, väntan, utgång, tillståndsgränser, serialisering och skattavbrott. `tests/risk-probe.js` körs på `random/mainland` i en isolerad 0 A.D. 0.28.0-profil. Den använder två kavalleri och ett verkligt fiendeförsvarstorn, kontrollerar inhemsk upptäckt, säkra truppdestinationer eller väntan, skadar minnet, utgångsdatum och partiell manuell avbokning. Skicka aldrig sonder.

## Kompletterande ruttkontrakt

`mod/simulation/components/zz_local_scout_coordination.js` bygger övergående ruttpreferenser per domän från andra ägda truppers aktiva gränsdestinationer och nuvarande positioner. Helande, undandragande, omgruppering, skatter, blockerade, ogiltiga och utländska medlemmar får inte ha levande gränsanspråk. Reservationer för exakta destinationer räknas oberoende för land och vatten. Dubblettreservationer får inte gå förlorade när en grupp planerar om.

Den delade utforskningstimern samplar faktiska scoutingpositioner en gång per sekund till gruppspecifika 48-metersceller. Spelarstatus innehåller högst 256 vanliga täckningsposter, deterministiskt förfallodatum och vräkning, och nästa provtid. Bevara sparat tillstånd; gamla inställningar utan koordinationsfält använder de dokumenterade standardinställningarna. Om du inaktiverar koordinering rensas täckningen och dess exempeldeadline.

Gränsplaneraren tillämpar samordning endast efter kontroll av sikt, terräng, ägande, blockerad väg och riskkontroll. Mål- och rutttrycket är starkare än det senaste täckningstrycket. Raka korridorer jämförs efter trimning av sina första 32 meter. Preferenser gör aldrig den enda säkra kandidaten olämplig. Utrymningsvägar går förbi samordning. Beräkna om inställningarna endast för nya destinationer, utan att införa extra timers eller åsidosätta aktiv rörelse.

`tests/coordination.test.cjs` täcker separation, korridorer, äganderätt, domänisolering, observerad täckning, utgång, serialisering, begränsat tillstånd, pausade anspråk, manuell annullering, begränsade alternativ och inaktiverade inställningar. `tests/coordination-probe.js` körs på `scenarios/treasure_islands` i en isolerad 0 A.D. 0.28.0-profil. Den startar två land- och två sjöpatrupper, kontrollerar distinkt grupptillstånd, separerade destinationsområden, prospekteringsframsteg, täckning och manuell frigivning av anspråk. Skicka aldrig sonder.

<!-- documentation-tooling:start -->

## Dokumentationsdesign

Dokumentationsbilder och översatta READMEs genereras från språkmanifestet, lokaliserad kopia och Wiki-innehåll. Kör dokumentationsgeneratorn efter att ha redigerat dessa källor; validering avvisar inaktuella utdata. Granska alla språk när du byter korttext eller navigering.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
