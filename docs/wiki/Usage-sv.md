<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/download.svg" width="180" alt="Ladda ner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/guide.svg" width="180" alt="Läs guiden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/issues.svg" width="180" alt="Rapportera ett problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/contribute.svg" width="180" alt="Bidra"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/se.svg" width="34" height="26" alt="Svenska" title="Svenska"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Språk">🌐</a></p>

<!-- presentation:end -->

> Initial automatisk översättning. Granskning av flytande talare behövs fortfarande.

# Användning

## En scout

Välj en ägd kavallerienhet och klicka på **AUTO**. Verktygstipset är **Utforska automatiskt**. Enheten utforskar tillgänglig mark längs gränsen till känd terräng och använder en passiv hållning. Dess tidigare hållning återställs när utforskningen upphör.

## Ett lag

Välj flera ägda kavallerienheter och klicka på **AUTO** en gång. Verktygstipset är **Utforska automatiskt som grupp**. De delar destinationer och använder spelets stängda kolumnformation. Vit skilda medlemmar samlas innan de fortsätter, och truppen väntar på sina medlemmar.

Separata aktiveringar skapar separata lag. Ett blandat urval påverkar endast berättigat kavalleri. Infanteri, civila, handlare och utländska enheter skickas inte på upptäcktsfärd.

## Stoppa eller omdirigera

Klicka på **AUTO** igen när det valda kavalleriet redan utforskar. Verktygstipset blir **Avsluta automatisk utforskning**. Normala manuella order avbryter också automatisk utforskning för sina mottagare. Att befalla en medlem avbryter inte resten av truppen.

## Gränser

Modden avslöjar inte outforskad terräng, inspekterar inte gömda fiender eller garanterar en scouts överlevnad. Den undviker känt fientligt territorium, försöker en annan destination efter tillfälliga routingfel och stoppar när inget lämpligt utforskningsmål finns kvar. Den går inte ombord på enheter eller korsar vatten.

Om en scout slutar oväntat, se [Felsökning](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sv).
