<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/header.svg?v=25f76994f641" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg?v=4eed2a6cafae" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg?v=2b5f4d352587" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg?v=d07e82f07406" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg?v=eb58d7974d14" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

# Instalace

Použijte **0 A.D. 0.28.0**. Vydání připíná přesně tuto závislost hry; neupravujte závislost, abyste obešli kontroly kompatibility.

1. Stáhněte si balíček `.pyromod` z [poslední verze](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Otevřete jej pomocí 0 A.D. a nainstalujte balíček.
3. Ve správci modů povolte **0 A.D. Empires Ascendant** a poté **Auto Explorer**.
4. Uložte konfiguraci a restartujte hru.
5. Zahajte zápas pro jednoho hráče, vyberte vlastněnou kavalerii nebo skautskou loď a vyhledejte příkaz **AUTO**. Štítek a popis se řídí jazykem hry.

Průzkumné lodě jsou dostupné z doku ve fázi vesnice; jejich konkrétní jména závisí na civilizaci. Ostatní třídy lodí nedostávají automatický průzkum.

## Ruční instalace

Extrahujte balíček do `local-autoscout` v adresáři uživatelských modů. Tato složka musí obsahovat přímo `mod.json` bez další vnořené složky.

| Platforma | Typický adresář |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Vlastní cesty XDG a přenosné instalace se mohou lišit. Nekopírujte soubory do systémové instalace hry. Před výměnou nainstalovaného modu uložte zápas a zavřete hru.

Pro deaktivaci modu zrušte výběr Auto Explorer ve správci modů a uložte a restartujte. Uložení a přehrání vytvořená pomocí modu by měla být otevřena s povolenou kompatibilní verzí.

Další: [Použití](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-cs) nebo [Automatické aktualizace](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-cs).
