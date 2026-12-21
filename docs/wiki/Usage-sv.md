<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/header.svg?v=6aec27a2baf9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/download.svg?v=9ad5b48a76b1" width="180" alt="Ladda ner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/guide.svg?v=fa7784eedbcb" width="180" alt="Läs guiden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/issues.svg?v=4f8d63a188c4" width="180" alt="Rapportera ett problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/contribute.svg?v=abccaccf0789" width="180" alt="Bidra"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/se.svg" width="34" height="26" alt="Svenska" title="Svenska"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Språk">🌐</a></p>

<!-- presentation:end -->

# Användning

## En scout

Välj en ägd kavallerienhet eller scoutskepp och klicka på **AUTO**. Verktygstipset är **Utforska automatiskt**. Kavalleri utforskar land; Scoutfartyg utforskar vatten. Andra fartygsklasser är undantagna. Scouterna använder ett passivt ställningstagande och deras tidigare ställning återställs när utforskningen slutar.

## Ett lag

Välj flera kvalificerade enheter och klicka på **AUTO** en gång. Verktygstipset är **Utforska automatiskt som grupp**. En aktivering skapar en kavallerigrupp och en separat maringrupp när båda typerna väljs. Varje lag delar sina egna destinationer, omgrupperar när de är vitt åtskilda och väntar på sina medlemmar.

Kavalleri använder spelets slutna kolumnformation. Fartyg kan inte använda landformationer, så marina trupper använder inhemska fartygsgruppers förflyttning mot gemensamma destinationer. Separata aktiveringar skapar oberoende lag. Infanteri, civila, beridna handlare, fiskebåtar, handelsfartyg, andra krigsfartyg och utländska enheter behåller sina befintliga uppgifter.

## Stoppa eller omdirigera

Klicka på **AUTO** igen när de valda kvalificerade enheterna redan utforskar. Verktygstipset blir **Avsluta automatisk utforskning**. Normala manuella kommandon avbryter också utforskning för sina mottagare. Att befalla en medlem lämnar resten av den truppen och andra grupper aktiva.

## Gränser

Modden avslöjar aldrig dold terräng eller läser av dolda vattendjup eller fiendens ägande. Naval destinationer behöver minst en meter vatten och en redan utforskad marginal som matchar fartygens rörelsefrigång. Hav, tillgängliga floder och sjöar kvalificerar sig; detta är ett vattenfilter, inte en saltvattendetektor. Fartyg utforskar aldrig land och kavalleri utforskar aldrig vatten.

Native pathfinding hanterar kustlinjer, hinder och anslutna rutter. Otillgängliga destinationer blockeras tillfälligt och ett annat mål prövas. Modden går inte ombord, lossar, fiskar eller handlar automatiskt, garanterar inte fullständig täckning eller garanterar en scouts överlevnad. Ett scoutfartyg kan redan transportera passagerare; utforskning förändrar dem inte.

Om en scout slutar oväntat, se [Felsökning](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sv).

## Automatisk återställning

Öppna de inbyggda spelalternativen och välj kategorin AutoExplorer. Återställning är aktiverat som standard för ägda läkbara trupper och bybor, inklusive enheter som inte utforskar. Vid eller under 30 % hälsa springer en enhet mot närmaste kompatibla egna healer och väntar inom läkningsintervallet. Healern behåller sitt normala beteende; modden stjäl aldrig en allierad healer eller ersätter en healers manuella order.

Vid 85 % hälsa återupptar enheten sin sparade orderkö, som att samlas, bygga, förflytta sig eller strida. En upptäcktsresande ansluter sig till sin ursprungliga trupp istället. Ändra båda procentsatserna eller inaktivera återställning i alternativen. Resumegränsen måste överskrida reträttgränsen; ogiltiga kombinationer använder 30 % och 85 %.

Utan en healer när skada uppstår, håller enheten sina nuvarande order. Om dess helare försvinner efter att reträtten har börjat, söker den en annan; om ingen finns kvar, väntar den tills en blir tillgänglig eller du ger en manuell beställning. Ett manuellt kommando avbryter återställningen och har prioritet i tio sekunder. Återställning reagerar på skadehändelser och aktiverar funktionen; den söker inte kontinuerligt av lediga arméer. Native pathfinding avgör fortfarande om en healer är nåbar. Återhämtning kan inte garantera överlevnad.

## Utforskningslägen och status

Lägesknappen växlar hela den valda aktiva truppen genom dessa lägen. Att välja en gruppmedlem ändrar den truppen; separata land- och sjölag förblir åtskilda. Alternativkategorin anger standard för nya lag.

| Läge | Rutningspreferens |
| --- | --- |
| Balanserad | närliggande gränser vägda av omgivande outforskat utrymme. |
| I närheten | närmaste kända gräns för att täcka det omgivande området först. |
| Långt avstånd | mer kända gränser för att utöka scoutingen tidigare. |

Lägen ändrar destinationspreferenser, inte rörelsehastighet, sikt eller terrängbehörighet. Kavalleri stannar fortfarande på land och scoutskepp på vatten. Verktygstipset för AUTO rapporterar att man utforskar, omgrupperar, undviker fara, väntar på en annan rutt eller att gränsen inte kan nås. En helande ikon rapporterar att man drar sig tillbaka, återhämtar sig hälsa eller väntar på en healer för utvalda återhämtande enheter.

## Upptäcktsmeddelanden

Aktiva upptäcktsresande kan rapportera mat, fisk, trä, sten, metall och synliga fiendens samhällscentra i lokal chatt, med kartkoordinater. Inaktivera dessa meddelanden i alternativen för AutoExplorer. Endast enheter som för närvarande är synliga i en utforskares vision kvalificerar sig; immiga och dolda enheter inspekteras inte. Meddelanden är lokala för spelaren, inte meddelanden som skickas till motståndare.

Den första skanningen fastställer en baslinje. Efterföljande skanningar körs varannan simuleringssekund, slår samman resurser av samma slag inom 128-meters rutnätsceller, prioriterar fiendens centra och avger högst ett meddelande var femtonde sekund. Upptäckter under nedkylningen slås samman utan en fördröjd översvämning. Rekordet är begränsat till 1 024 områden per spelare. Meddelanden betyder första observation av aktiva utforskare, inte nödvändigtvis en resurs som spelaren aldrig har sett förut.

## Skattsamling

Aktiva upptäcktsresande samlar automatiskt in synliga skatter i närheten, inklusive resurskistor, flytande last och samlarbara skeppsvrak. Detta är aktiverat som standard och kan inaktiveras i AutoExplorer-alternativen. Objekt måste ha den ursprungliga skattkomponenten; dekorativa vrak, gruvor, skogar och vanliga samlarbara resurser kvalificerar inte.

En kvalificerad medlem samlar in medan resten av truppen väntar. Den närmast nåbara skatten och samlaren väljs tillsammans, med deterministiska enhets-ID-kopplingar. Kavalleri- och maringrupper håller separata mål och reserverar skatter för att undvika att skicka flera egna trupper till samma belöning. Samlingen använder spelets inhemska förmåga, tid och belöning. Inga resurser skapas direkt av modden.

Endast neutrala eller egna skatter som för närvarande är synliga i en upptäcktsresandes vision, högst 64 meter bort, kvalificerar sig. Fientligt territorium är uteslutet. Native rörelser nåbarhet håller kavalleri på land och fartyg på farbart vatten, inklusive insamling från kanten av ett stort vrak när det kan nås. Synlighet kontrolleras före målmetadata. AUTO-verktygstipset visar insamlingsstatus.

Efter insamling, ett tagna eller försvunna mål, eller avbokning, återupptar truppen scoutingen och omgrupperar om det behövs. Manuella kommandon, healer-återhämtning och inhemsk flykt har prioritet. Om du inaktiverar samlingen avslutas aktiva omvägar. Sökningar körs en gång per simuleringssekund per aktiv grupp med den befintliga utforskningstimern. En avstängd omväg överges efter tio sekunder utan framsteg, eller trettio sekunder totalt; misslyckade mål väntar sextio sekunder innan ett nytt försök, med högst 128 inträde för nya försök per lag.

## Fararminne och synliga hot

Öppna AutoExplorer-alternativen för att konfigurera de två oberoende säkerhetsåtgärderna. Båda är aktiverade som standard. Skademinne registrerar där en aktiv upptäcktsresande skadades, även om angriparen var gömd; den hittar aldrig den angriparen. Land- och vattenminnen är åtskilda. Ny skada fräschar upp området. Om du inaktiverar minnet rensas dess poster.

| Inställning | Standard | Tillåtna värden |
| --- | --- | --- |
| Skada minneslängd | 120 sekunder | 15 till 600 sekunder |
| Skadeområdes radie | 48 meter | 16 till 128 meter |
| Extra fiendens attackavståndsmarginal | 24 meter | 8 till 64 meter |

Synlig riskbedömning tar hänsyn till fiendens enheter och beväpnade strukturer som kan skada den upptäcktsresande, inklusive enskilda soldater, grupper, torn och fästningar. Förmågan att endast fånga och endast slakta räknas inte. Undvikningsradien inkluderar vapenavstånd, enhets- och strukturstorlekar och den konfigurerade marginalen. Rörliga eller nyligen dolda hot omvärderas varje simuleringssekund; dolda fiendens positioner följs aldrig.

Utforskare avvisar destinationer och raka waypointsegment som korsar farocirklar. Om de redan är utsatta letar laget först efter en utåtriktad väg till utforskad terräng. Om ingen säker känd rutt är tillgänglig, rapporterar AUTO-verktygstipset att den väntar på en säkrare rutt. Utforskningen förblir aktiverad och försöker igen en gång per sekund när hot flyttas eller minnen försvinner. Skattomvägar och omgruppering använder samma riskkontroller.

Manuella kommandon och healeråterställning behåller prioritet och deras inhemska rörelsebeteende. Skyddsåtgärderna gäller för utforskning, inte för order du ger manuellt eller för healers reträttväg. Ändra tröskelvärdena eller inaktivera antingen skyddet om en smal passage förblir blockerad. Ändring av minneslängden påverkar nya skadeposter; radien gäller även för befintliga poster.

Riskkontroller använder för närvarande synliga fiender inom 192 meter från aktiva upptäcktsresande, upp till 64 hotområden per rörelsedomän och högst 64 minns skadade områden per spelare. Skadeplatser slås samman i 32-metersceller. Kontrollerna är konservativa heuristik för val av waypoint. Native pathfinding hanterar fortfarande terräng och hinder och kan böja en rutt; dessa kontroller garanterar inte överlevnad eller förutsäger osynliga förstärkningar.

## Kompletterande trupprutter

Starta utforskning separat för varje lag du vill koordinera. Enheter som aktiveras tillsammans förblir en trupp per rörelsedomän. Olika landslag föredrar olika områden; marin squads koordinerar med andra marin squads oberoende. Funktionen är aktiverad som standard i AutoExplorer-alternativen.

| Inställning | Standard | Tillåtna värden |
| --- | --- | --- |
| Önskad prospekteringsseparering | 96 meter | 48 till 240 meter |
| Senaste täckningsminne | 90 sekunder | 15 till 300 sekunder |

Nya destinationer föredrar områden borta från andra lags mål och raka vägkorridorer. Nyligen besökta positioner av andra lag får en mindre preferens för undvikande. En trupp straffar inte sin egen spår. De första 32 metrarna av varje planerad korridor är exkluderade från korridorjämförelse, vilket gör att grupper kan lämna samma bas. Mål påverkar fortfarande områdesvalet där.

Dessa är preferenser snarare än exklusiva territorier. Om bara en säker gräns eller smal passage är tillgänglig, kan trupper dela på den istället för att stanna. Befintliga ruttlägen gäller fortfarande. Koordination delar inte upp en trupp, slår ihop grupper, avslöjar inte dold terräng eller garanterar ingen överlappning. Native pathfinding kan kurva runt hinder och använda delade passager.

Farokontroller, inhemsk evasion, healer recovery och manuella kommandon behåller prioritet. Utsatta trupper ignorerar koordination när de flyr. Squads som pausar för helande, omgruppering, fara eller insamling av skatter släpper sina gränsanspråk; nyligen observerad täckning kvarstår tills den löper ut. Skattägande och samlingsreservationer behåller sitt befintliga beteende.

Inaktivera kompletterande rutter för att ta bort områdes- och korridorpreferenser och rensa täckningsminne. Det äldre undvikandet av exakta destinationer kvarstår. Ändringar gäller när nästa destination planeras, utan att ständigt avbryta rörliga trupper. Ändringar i täckningslängden påverkar nya eller uppdaterade prover. Separationsändringar påverkar nästa destinationsval.

Täckning samplar verkligt ägda utforskarpositioner en gång per simuleringssekund i 48-metersceller, med högst 256 poster per spelare och en separat gruppidentitet i varje post. Utgångna poster försvinner automatiskt. Täckningsminnet registrerar observerade positioner, inte obesökta destinationer. Koordination läser aldrig fiendens metadata eller dold terräng.
