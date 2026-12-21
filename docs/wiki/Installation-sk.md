<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/header.svg?v=40b3b6c05935" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/download.svg?v=0057611fe125" width="180" alt="Stiahnite si"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/guide.svg?v=efbe23cf646a" width="180" alt="Prečítajte si príručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/issues.svg?v=72c38f5d6695" width="180" alt="Nahláste problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/contribute.svg?v=0779f4edcaa8" width="180" alt="Prispejte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/sk.svg" width="34" height="26" alt="Slovenčina" title="Slovenčina"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

# Inštalácia

Použite **0 A.D. 0.28.0**. Vydania pripínajú presne túto závislosť hry; neupravujte závislosť, aby ste obišli kontroly kompatibility.

1. Stiahnite si balík `.pyromod` z [najnovšieho vydania](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Otvorte ho pomocou 0 A.D. a nainštalujte balík.
3. V správcovi mod povoľte **0 A.D. Empires Ascendant** a potom **Auto Explorer**.
4. Uložte konfiguráciu a reštartujte hru.
5. Začnite zápas pre jedného hráča, vyberte vlastnenú kavalériu alebo skautskú loď a vyhľadajte príkaz **AUTO**. Označenie a popis zodpovedajú jazyku hry.

Prieskumné lode sú dostupné z prístaviska vo fáze dediny; ich konkrétne názvy závisia od civilizácie. Ostatné triedy lodí nedostávajú automatický prieskum.

## Manuálna inštalácia

Rozbaľte balík do `local-autoscout` v adresári používateľských modov. Tento priečinok musí obsahovať priamo `mod.json` bez ďalšieho vnoreného priečinka.

| Platforma | Typický adresár |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Vlastné cesty XDG a prenosné inštalácie sa môžu líšiť. Nekopírujte súbory do systémovej inštalácie hry. Pred výmenou nainštalovaného modu si uložte zápas a zatvorte hru.

Ak chcete mod zakázať, zrušte výber Auto Explorer v správcovi modov a uložte a reštartujte. Uloženie a prehrávanie vytvorené pomocou modu by sa malo otvárať s povolenou kompatibilnou verziou.

Ďalej: [Použitie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sk) alebo [Automatické aktualizácie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sk).
