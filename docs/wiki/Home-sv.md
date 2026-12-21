<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/hero.svg?v=289a8b7d9426" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/download.svg?v=9ad5b48a76b1" width="180" alt="Ladda ner"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/guide.svg?v=fa7784eedbcb" width="180" alt="Läs guiden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/issues.svg?v=4f8d63a188c4" width="180" alt="Rapportera ett problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/contribute.svg?v=abccaccf0789" width="180" alt="Bidra"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/se.svg" width="34" height="26" alt="Svenska" title="Svenska"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Språk">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/scout.svg?v=c25dd9145c06" width="270" alt="En scout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/squad.svg?v=77cd1c8f6e25" width="270" alt="Flytta ihop"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sv"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sv/control.svg?v=292f147209e0" width="270" alt="Du behåller kontrollen"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer lägger till automatisk utforskning av ägda kavalleri- och scoutfartyg i **0 A.D. 0.28.0**. Skicka en scout eller välj flera att utforska tillsammans. Denna oberoende community-mod är licensierad under MIT.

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

Endast ägt kavalleri och fartyg med både klasserna `Ship` och `ScoutShip` kan utforska. Beridna handlare, fiskebåtar, handelsfartyg, andra örlogsfartyg och utländska enheter är undantagna. Blandade urval skapar separata land- och sjölag och lämnar otillåtna enheter på sina befintliga uppgifter. Manuella kommandon avbryter utforskning endast för sina mottagare.

Landslag använder spelets slutna kolumnformation. Naval squads delar destinationer genom inhemska fartygsrörelser och väntar eller omgrupperar sig för att stanna tillsammans. Scouterna följer redan utforskade terränggränser utan att avslöja dold information. Fartyg riktar sig mot vatten på minst en meter djupt med en utforskad strandlinje, inklusive tillgängliga hav, floder och sjöar. Native pathfinding hanterar rutter och hinder; blockerade destinationer försöks igen. Ägda läkbara trupper och bybor kan automatiskt dra sig tillbaka till närmaste kompatibla egna healer med 30 % hälsa och återuppta sina tidigare uppgifter vid 85 %. Både gränser och funktionen är konfigurerbara. Utforskare pausar utforskningen under återhämtningen och går sedan med i sitt lag igen. Tre ruttlägen, urvalsstatus och synliga upptäcktsmeddelanden hjälper till att hantera scouting. Multiplayer förblir ovaliderad och kräver matchande mods.

Automatisk skattinsamling är aktiverad för aktiva utforskare. En gruppmedlem samlar i närheten synliga kistor, laster och skeppsvrakskatter som inhemska rörelser kan nå, och går sedan med i utforskningen igen. Inaktivera insamling i AutoExplorer-alternativ. Prydnadsvrak och vanliga resursfyndigheter är inga skatter.

Skademinne och synlig fienderiskbedömning hjälper upptäcktsresande att undvika farliga områden och skattomvägar. Båda är konfigurerbara i AutoExplorer-alternativ. Om ingen säker känd destination finns, väntar truppen och försöker igen istället för att avsluta utforskningen.

Kompletterande rutter hjälper separata grupper att täcka olika områden. Land- och vattengrupper koordinerar oberoende med hjälp av sina nuvarande destinationer, ruttkorridorer och nyligen observerade rörelser. Koordinering är aktiverat som standard, med konfigurerbart separations- och täckningsminne; smala passager och begränsade säkra gränser kan fortfarande delas.

## Dokumentationsspråk

Engelska är standarddokumentationen och kanonisk dokumentation. Språkväljaren tillhandahåller samma sju dokumentationsämnen på amerikansk engelska och alla 27 översättningsspråk som stöds av modden, inklusive brittisk engelska. Wiki-utgåvor använder lokallistan i `docs/wiki-locales.json`, kontrollerad mot de faktiska modkatalogerna. Sidor växlar inte automatiskt baserat på ditt GitHub- eller spelspråk.

Nya översatta utgåvor producerades med automatiserad översättning och måste granskas av flytande talare. Täcknings- och navigeringskontroller bevisar inte språklig noggrannhet.

[Releases](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Källkod](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Rapportera ett problem](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
