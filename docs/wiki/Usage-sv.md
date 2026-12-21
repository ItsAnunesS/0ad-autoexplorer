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
