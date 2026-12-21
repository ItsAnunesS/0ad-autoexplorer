<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/header.svg?v=bfb28f0fd337" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/download.svg?v=528f3d1e895e" width="180" alt="downloaden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/guide.svg?v=26bfe38b312e" width="180" alt="Lees de handleiding"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/issues.svg?v=d4f25769c663" width="180" alt="Een probleem melden"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/nl/contribute.svg?v=a9935621f336" width="180" alt="Draag bij"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-nl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/nl.svg" width="34" height="26" alt="Nederlands" title="Nederlands"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Talen">🌐</a></p>

<!-- presentation:end -->

# Installatie

Gebruik **0 A.D. 0.28.0**. Releases bepalen deze exacte spelafhankelijkheid; bewerk de afhankelijkheid niet om compatibiliteitscontroles te omzeilen.

1. Download het `.pyromod`-pakket van de [nieuwste release](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Open het met 0 A.D. om het pakket te installeren.
3. Schakel in de mod-manager **0 A.D. Empires Ascendant** en vervolgens **Auto Explorer** in.
4. Sla de configuratie op en start het spel opnieuw.
5. Start een wedstrijd voor één speler, selecteer eigen cavalerie of een verkenningsschip en zoek naar de opdracht **AUTO**. Het label en de tooltip volgen de speltaal.

In de dorpsfase zijn verkenningsschepen beschikbaar vanaf de kade; hun specifieke namen zijn afhankelijk van de beschaving. Andere scheepsklassen krijgen geen automatische verkenning.

## Handmatige installatie

Pak het pakket uit in `local-autoscout` onder de map met gebruikersmods. Die map moet `mod.json` rechtstreeks bevatten, zonder een andere geneste map.

| Platform | Typische map |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Aangepaste XDG-paden en draagbare installaties kunnen verschillen. Kopieer geen bestanden naar de systeeminstallatie van de game. Sla je match op en sluit het spel voordat je een geïnstalleerde mod vervangt.

Om de mod uit te schakelen, deselecteert u Auto Explorer in de mod-manager, slaat u deze op en start u opnieuw op. Opgeslagen bestanden en herhalingen die met de mod zijn gemaakt, moeten worden geopend met een compatibele versie ingeschakeld.

Vervolgens: [Gebruik](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-nl) of [Automatische updates](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-nl).
