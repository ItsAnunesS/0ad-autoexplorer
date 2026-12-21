[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting) | [Svenska](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sv) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting)

> Initial automatisk översättning. Granskning av flytande talare behövs fortfarande.

# Felsökning

## Knappen AUTO saknas

Kontrollera att Auto Explorer är aktiverat efter basspelet, starta om och välj ägt kavalleri. Beridna handlare och icke-kavalleri är undantagna. Blandade val visar kommandot när berättigat kavalleri är närvarande. Märket kan vara översatt till ditt spelspråk.

## Inkompatibel eller saknad mod

Använd 0 A.D. 0.28.0. Aktivera basspelet och Auto Explorer tillsammans. För manuella installationer, bekräfta att `local-autoscout/mod.json` finns direkt under din användarmodskatalog. Ladda ner den matchande versionen istället för att ändra dess beroendemetadata.

## Scout pausar eller stannar

En trupp kan vänta på omgruppering, en blockerad medlem eller en rutt. En manuell order avbryter utforskningen för dess mottagare. Fullständig utforskning eller brist på tillgängliga destinationer kan stoppa det. Vatten och isolerade områden korsas inte. Se [Användning](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv) för förväntat beteende.

Om utforskningen avbryts upprepade gånger trots tillgänglig outforskad mark och inga manuella kommandon, rapportera kartan, spel- och modversioner, valda enheter, reproduktionssteg och relevanta loggar. Anta inte att varje stopp har samma orsak.

## Updater hoppar över en version

Stäng spelet efter att du har sparat och kör sedan `--check` eller `--update`. Kontrollera anslutning och spelkompatibilitet. En v0.2.0-värduppdatering behöver manuell ominstallation innan den kan acceptera översättningskataloger. Misslyckade uppdateringar bevarar den installerade moden. Se [Automatiska uppdateringar](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sv).

## Musens position eller grafikproblem

Denna mod konfigurerar inte bildskärmsskalning, fönsterläge, drivrutiner eller val av GPU. Dessa problem kräver separat spel- och skrivbordsdiagnos. Rapportera din plattform, spelversion, visningsläge, upplösning, skalning och om problemet också uppstår med Auto Explorer inaktiverat. Byt inte ut grafikinställningar som en genväg för mod-felsökning.

## Loggar och support

På standardprofilen Linux Flatpak är loggarna vanligtvis under `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Anpassade vägar kan skilja sig åt. Granska loggar innan du delar dem och ta bort personlig information. Använd [problemmallarna](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) för reproducerbara rapporter.
