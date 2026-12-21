<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

> Počáteční automatický překlad. Stále je zapotřebí kontrola plynulými řečníky.

# Odstraňování problémů

## Chybí tlačítko AUTO

Zkontrolujte, zda je Auto Explorer povoleno po základní hře, restartu a výběru vlastněné kavalérie. Jízdní obchodníci a nejezdci jsou vyloučeni. Smíšené výběry zobrazují příkaz, když je přítomna způsobilá kavalerie. Odznak může být přeložen do vašeho herního jazyka.

## Nekompatibilní nebo chybějící mod

Použijte 0 A.D. 0.28.0. Aktivujte základní hru a Auto Explorer společně. V případě ruční instalace se ujistěte, že `local-autoscout/mod.json` existuje přímo v adresáři uživatelských modů. Stáhněte si odpovídající verzi namísto změny metadat závislosti.

## Scout se zastaví nebo zastaví

Jednotka může čekat na přeskupení, zablokovaného člena nebo trasu. Ruční rozkaz zruší průzkum pro své příjemce. Může to zastavit úplný průzkum nebo nedostatek dostupných destinací. Vodou a izolovanými oblastmi se neprochází. Očekávané chování viz [Užití](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-cs).

Pokud se průzkum opakovaně zastaví i přes dostupnou neprozkoumanou zemi a bez ručních příkazů, nahlaste mapu, verzi hry a modu, vybrané jednotky, kroky reprodukce a příslušné protokoly. Nepředpokládejte, že každá zastávka má stejnou příčinu.

## Updater přeskočí vydání

Po uložení hru zavřete a poté spusťte `--check` nebo `--update`. Zkontrolujte konektivitu a kompatibilitu her. Aktualizátor hostitele v0.2.0 potřebuje ruční přeinstalaci, než bude moci přijímat překladové katalogy. Neúspěšné aktualizace zachovají nainstalovaný mod. Viz [Automatické aktualizace](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-cs).

## Problémy s pozicí myši nebo grafikou

Tento mod nekonfiguruje měřítko zobrazení, režim okna, ovladače ani výběr GPU. Tyto problémy vyžadují samostatnou diagnostiku hry a plochy. Nahlaste svou platformu, verzi hry, režim zobrazení, rozlišení, škálování a zda se problém vyskytuje také při vypnutém Auto Explorer. Nenahrazujte nastavení grafiky jako zástupce pro řešení problémů s modem.

## Protokoly a podpora

Na standardním profilu Linux Flatpak jsou protokoly obvykle pod `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Vlastní cesty se mohou lišit. Zkontrolujte protokoly před jejich sdílením a odstraňte osobní údaje. Pro reprodukovatelné zprávy použijte [šablony problému](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose).
