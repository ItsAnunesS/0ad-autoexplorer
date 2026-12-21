<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/hero.svg?v=a32f025258f1" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/download.svg?v=0057611fe125" width="180" alt="Stiahnite si"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/guide.svg?v=efbe23cf646a" width="180" alt="Prečítajte si príručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/issues.svg?v=72c38f5d6695" width="180" alt="Nahláste problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/contribute.svg?v=0779f4edcaa8" width="180" alt="Prispejte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/sk.svg" width="34" height="26" alt="Slovenčina" title="Slovenčina"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Jazyky">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/scout.svg?v=b396917a82b7" width="270" alt="Jeden skaut"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/squad.svg?v=ec42ee902522" width="270" alt="Pohybujte sa spolu"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/control.svg?v=98373fb4abfc" width="270" alt="Zostanete pod kontrolou"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer pridáva automatický prieskum pre vlastnenú kavalériu a prieskumné lode v **0 A.D. 0.28.0**. Pošlite jedného prieskumníka alebo vyberte niekoľko, aby ste ich preskúmali spolu. Tento nezávislý komunitný mod je licencovaný pod MIT.

## Začnite tu

| Dokumentácia | Účel |
| --- | --- |
| [Inštalácia](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-sk) | nainštalujte mod a povoľte jeho závislosti. |
| [Použitie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sk) | skúmajte sami, používajte jednotky a obnovte manuálne ovládanie. |
| [Automatické aktualizácie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-sk) | voliteľná integrácia spúšťača Linux Flatpak. |
| [Riešenie problémov](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sk) | chýbajúce príkazy, nekompatibilné mody a prerušený prieskum. |
| [Lokalizácia](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-sk) | preklady hier a preložené Wiki stránky. |
| [Vývoj](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk) | architektúra, testovanie, príspevky a vydania. |

## Podporované správanie

Preskúmať môže iba vlastnená kavaléria a lode s triedami `Ship` a `ScoutShip`. Obchodníci na koni, rybárske člny, obchodné lode, iné vojnové lode a zahraničné jednotky sú vylúčené. Zmiešané výbery vytvárajú samostatné pozemné a námorné jednotky a ponechajú nespôsobilé jednotky na ich existujúcich úlohách. Manuálne príkazy zrušia prieskum iba pre svojich príjemcov.

Pozemné čaty používajú hernú zostavu s uzavretými stĺpcami. Námorné čaty zdieľajú ciele prostredníctvom pôvodného pohybu lodí a čakajú alebo sa preskupujú, aby zostali spolu. Skauti sledujú už preskúmané hranice terénu bez toho, aby odhalili skryté informácie. Lode mieria na vodu hlbokú najmenej jeden meter s preskúmaným okrajom pobrežia vrátane prístupných morí, riek a jazier. Natívne vyhľadávanie ciest zvláda trasy a prekážky; zablokované ciele sa opakujú. Vlastnené liečiteľné jednotky a dedinčania sa môžu automaticky stiahnuť k najbližšiemu kompatibilnému vlastnému liečiteľovi so zdravím 30 % a pokračovať v predchádzajúcich úlohách na 85 %. Obidva limity aj funkcia sú konfigurovateľné. Prieskumníci počas obnovy prerušia prieskum a potom sa znova pridajú k svojmu tímu. Tri režimy smerovania, stav výberu a viditeľné oznámenia o objavení pomáhajú spravovať vyhľadávanie. Multiplayer zostáva neoverený a vyžaduje zodpovedajúce mody.

Pre aktívnych prieskumníkov je povolené automatické zbieranie pokladov. Člen jednotky zbiera neďaleko viditeľné truhlice, náklad a poklady vrakov lodí, ku ktorým sa môžu dostať domorodci, a potom sa znova pripojí k prieskumu. Zakázať zhromažďovanie v možnostiach AutoExplorer. Ozdobné vraky a obyčajné ložiská surovín nie sú poklady.

Pamäť poškodenia a viditeľné hodnotenie rizika nepriateľa pomáhajú prieskumníkom vyhnúť sa nebezpečným oblastiam a obchádzkam pokladov. Obe sú konfigurovateľné v možnostiach AutoExplorer. Ak neexistuje žiadny bezpečný známy cieľ, jednotka počká a zopakuje pokus namiesto ukončenia prieskumu.

Doplnkové trasy pomáhajú samostatným čatám pokryť rôzne oblasti. Pozemné a vodné jednotky sa koordinujú nezávisle pomocou svojich aktuálnych cieľov, koridorov trás a nedávneho pozorovaného pohybu. Koordinácia je predvolene povolená, s konfigurovateľnou pamäťou separácie a pokrytia; úzke priechody a obmedzené bezpečné hranice možno stále zdieľať.

## Jazyky dokumentácie

Angličtina je predvolená a kanonická dokumentácia. Selektor jazyka poskytuje rovnakých sedem tém dokumentácie v americkej angličtine a všetkých 27 prekladových jazykov podporovaných modom, vrátane britskej angličtiny. Edície Wiki používajú zoznam miestnych nastavení v `docs/wiki-locales.json`, porovnaný so skutočnými katalógmi modov. Stránky sa neprepínajú automaticky na základe vášho GitHubu alebo jazyka hry.

Nové preložené vydania boli vyrobené s automatickým prekladom a je potrebné, aby ich preskúmali plynule hovoriaci. Kontroly pokrytia a navigácie nepreukazujú jazykovú presnosť.

[Zverejnenia](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Zdrojový kód](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Nahlásiť problém](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
