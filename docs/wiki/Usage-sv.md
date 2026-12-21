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
