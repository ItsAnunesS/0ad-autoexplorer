<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/hero.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/download.svg" width="180" alt="Ladda ner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/guide.svg" width="180" alt="Läs guiden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/issues.svg" width="180" alt="Rapportera ett problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/contribute.svg" width="180" alt="Bidra"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/se.svg" width="34" height="26" alt="Svenska" title="Svenska"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Språk">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/scout.svg" width="270" alt="En scout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/squad.svg" width="270" alt="Flytta ihop"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/control.svg" width="270" alt="Du behåller kontrollen"></a>
</p>

<!-- presentation:end -->

> Initial automatisk översättning. Granskning av flytande talare behövs fortfarande.

# Auto Explorer Wiki

Auto Explorer lägger till automatisk utforskning för ägt kavalleri i **0 A.D. 0.28.0**. Skicka en kavallerienhet för att scouta eller skicka flera tillsammans som en trupp. Detta är en oberoende community-mod, licensierad under MIT.

## Börja här

| Dokumentation | Syfte |
| --- | --- |
| [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-sv) | installera moden och aktivera dess beroenden. |
| [Användning](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv) | utforska ensam, använd squads och återuppta manuell kontroll. |
| [Automatiska uppdateringar](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sv) | valfri Linux Flatpak launcher integration. |
| [Felsökning](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sv) | saknade kommandon, inkompatibla moddar och avbruten utforskning. |
| [Lokalisering](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-sv) | spelöversättningar och översatta Wiki-sidor. |
| [Utveckling](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv) | arkitektur, testning, bidrag och releaser. |

## Beteende som stöds

Endast ägt kavalleri kan utforska. Monterade handlare är undantagna. Blandade urval skickar endast kavalleri; andra enheter håller sina order. Medlemmar av en aktivering flyttar tillsammans och omgrupperar sig vid behov. Manuella order avbryter utforskningen endast för de enheter som tar emot dem.

Utforskning följer redan utforskade terränggränser utan att avslöja dold information. Vatten, otillgänglig terräng och fiendens aktivitet kan förhindra fullständig utforskning. Multiplayer har inte validerats; deltagare skulle behöva samma simuleringsmod.

## Dokumentationsspråk

Engelska är standarddokumentationen och kanonisk dokumentation. Språkväljaren tillhandahåller samma sju dokumentationsämnen på amerikansk engelska och alla 27 översättningsspråk som stöds av modden, inklusive brittisk engelska. Wiki-utgåvor använder lokallistan i `docs/wiki-locales.json`, kontrollerad mot de faktiska modkatalogerna. Sidor växlar inte automatiskt baserat på ditt GitHub eller spelspråk.

Nya översatta utgåvor producerades med automatiserad översättning och måste granskas av flytande talare. Täcknings- och navigeringskontroller bevisar inte språklig noggrannhet.

[Releases](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Källkod](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Rapportera ett problem](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
