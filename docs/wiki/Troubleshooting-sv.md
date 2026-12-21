<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/header.svg?v=6aec27a2baf9" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/download.svg?v=9ad5b48a76b1" width="180" alt="Ladda ner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/guide.svg?v=fa7784eedbcb" width="180" alt="Läs guiden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/issues.svg?v=4f8d63a188c4" width="180" alt="Rapportera ett problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/contribute.svg?v=abccaccf0789" width="180" alt="Bidra"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/se.svg" width="34" height="26" alt="Svenska" title="Svenska"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Språk">🌐</a></p>

<!-- presentation:end -->

# Felsökning

## Knappen AUTO saknas

Kontrollera att Auto Explorer är aktiverat efter basspelet, starta om och välj ägt kavalleri eller ett scoutskepp. Andra fartyg, beridna handlare och landenheter som inte är kavalleri är undantagna. Blandade val visar kommandot när kvalificerade scouter är närvarande. Märket kan vara översatt till ditt spelspråk.

## Inkompatibel eller saknad mod

Använd 0 A.D. 0.28.0. Aktivera basspelet och Auto Explorer tillsammans. För manuella installationer, bekräfta att `local-autoscout/mod.json` finns direkt under din användarmodskatalog. Ladda ner den matchande versionen istället för att ändra dess beroendemetadata.

## Scout pausar eller stannar

En trupp kan vänta på omgruppering, en blockerad medlem eller en rutt. En manuell beställning avbryter utforskningen för dess mottagare. Fullständig utforskning eller brist på tillgängliga destinationer kan stoppa det. Kavalleri kan inte korsa vatten. Scoutfartyg kräver tillräckligt djupt vatten med en utforskad marginal nära sina mål och kan inte korsa land mellan frånkopplade hav eller sjöar. En marin trupp kan också vänta på en långsammare medlem. Se [Användning](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv) för förväntat beteende.

Om utforskningen avbryts upprepade gånger trots tillgänglig outforskad mark och inga manuella kommandon, rapportera kartan, spel- och modversioner, valda enheter, reproduktionssteg och relevanta loggar. Anta inte att varje stopp har samma orsak.

## Updater hoppar över en version

Stäng spelet efter att du har sparat och kör sedan `--check` eller `--update`. Kontrollera anslutning och spelkompatibilitet. En v0.2.0-värduppdatering behöver manuell ominstallation innan den kan acceptera översättningskataloger. Misslyckade uppdateringar bevarar den installerade moden. Se [Automatiska uppdateringar](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sv).

## Musens position eller grafikproblem

Denna mod konfigurerar inte bildskärmsskalning, fönsterläge, drivrutiner eller val av GPU. Dessa problem kräver separat spel- och skrivbordsdiagnos. Rapportera din plattform, spelversion, visningsläge, upplösning, skalning och om problemet också uppstår med Auto Explorer inaktiverat. Byt inte ut grafikinställningar som en genväg för mod-felsökning.

## Loggar och support

På standard Linux Flatpak-profilen är loggar vanligtvis under `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Anpassade vägar kan skilja sig åt. Granska loggar innan du delar dem och ta bort personlig information. Använd [problemmallar](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) för reproducerbara rapporter.

## En skadad enhet drar sig inte tillbaka eller återupptas inte

Kontrollera alternativen för AutoExplorer, hälsotrösklarna och om en egen healer kan läka den enheten. Manuella kommandon undertrycker reträtt i tio sekunder. Återhämtningen börjar inte utan en kompatibel healer. Den använder native running och pathfinding, så en onåbar eller upptagen healer kan fördröja läkningen. Om alla healers försvinner under återhämtningen, väntar enheten; utfärda ett order om att ta kontroll omedelbart. Sparat arbete återupptas först efter den konfigurerade återställningströskeln. Om du inaktiverar återställningen återupptas sparade uppgifter.

## För många meddelanden eller oväntade utforskningsvägar

Inaktivera upptäcktsmeddelanden eller välj ett annat standardläge i AutoExplorer-alternativen. Modekommandot ändrar en aktiv trupp tillsammans; dess verktygstips visar aktuella inställningar. Långdistansrutt gynnar längre kända gränser och kan inte korsa förbjuden terräng eller avslöja dold information.

## En kista eller vrak samlas inte upp

Aktivera automatisk skattinsamling i AutoExplorer-alternativ och aktivera utforskning. Endast faktiska inhemska skatter kvalificerar sig; ett dekorativt skeppsvrak eller vanlig resursdeposition kan inte samlas in på detta sätt. Målet måste för närvarande vara synligt, neutralt eller ägt, inom sökradien, utanför fiendens territorium och nåbart av den upptäcktsresandes inhemska rörelseklass. En kista över vattnet behöver en nåbar sjösamlare; kavalleri kan inte ta sig över havet.

En enhet som återställer hälsa eller undviker fara samlar inte in. En annan egen trupp kan redan reservera målet. Stannade vägar timeout och vänta sextio sekunder innan du försöker igen. En konkurrerande spelare kan samla samma skatt först; Inbyggd belöningshantering förhindrar dubbletter av belöningar.

## Utforskare väntar på en säkrare rutt

Kontrollera om det finns synliga beväpnade fiender i närheten eller nya upptäcktsskador. Truppen förblir aktiverad medan den väntar och försöker igen efter att ett hot har flyttats, blivit dolt eller ett minnesvärt område upphör. En kista kan nås men avvisas eftersom dess väg korsar fara. Inbyggda manuella kommandon tar alltid kontroll omedelbart.

AutoExplorer-alternativ inaktiverar självständigt skademinne och synligt fiendeundvikande. Minnet är som standard 120 sekunder och 48 meter; synliga fiender får en marginal på 24 meter bortom vapenräckvidden plus fotavtryck. Sänk dessa värden för smala passager om så önskas. Om du inaktiverar minnet rensas dess poster. Återhämtning till en healer behåller prioritet och omdirigeras inte av dessa utforskningsskydd.

## Squads delar fortfarande en rutt eller område

Skapa separata utforskningsaktiveringar; enheter som aktiveras tillsammans tillhör samma trupp per rörelsedomän. Land- och vattenpatruller koordinerar separat. Öka önskad separation eller täckningsminne i AutoExplorer-alternativen om du vill ha starkare områdesseparation.

Funktionen föredrar kompletterande destinationer och korridorer utan att reservera exklusivt territorium. Smala passager, begränsade säkra gränser, inhemsk vägsökning och säkerhetsutrymningar kan fortfarande överlappa varandra. En rörlig trupp antar uppdaterade preferenser vid nästa destinationsval. Pausade squads släpper live anspråk, medan positioner som redan observerats finns kvar i täckningsminnet tills det löper ut. Om du inaktiverar kompletterande rutter rensas minnet och de tidigare ruttinställningarna återställs.
