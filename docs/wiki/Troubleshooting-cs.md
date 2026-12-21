<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/header.svg?v=25f76994f641" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg?v=4eed2a6cafae" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg?v=2b5f4d352587" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg?v=d07e82f07406" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg?v=eb58d7974d14" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

# Odstraňování problémů

## Chybí tlačítko AUTO

Zkontrolujte, zda je Auto Explorer povoleno po základní hře, restartu a výběru vlastněné kavalérie nebo skautské lodi. Ostatní lodě, obchodníci na koních a nejezdecké pozemní jednotky jsou vyloučeny. Smíšené výběry zobrazí příkaz, když jsou přítomni způsobilí průzkumníci. Odznak může být přeložen do vašeho herního jazyka.

## Nekompatibilní nebo chybějící mod

Použijte 0 A.D. 0.28.0. Aktivujte základní hru a Auto Explorer společně. V případě ruční instalace se ujistěte, že `local-autoscout/mod.json` existuje přímo v adresáři uživatelských modů. Stáhněte si odpovídající verzi namísto změny metadat závislosti.

## Scout se zastaví nebo zastaví

Jednotka může čekat na přeskupení, zablokovaného člena nebo trasu. Ruční objednávka zruší průzkum pro své příjemce. Může to zastavit úplný průzkum nebo nedostatek dostupných destinací. Kavalérie nemůže překročit vodu. Průzkumné lodě vyžadují dostatečně hlubokou vodu s prozkoumaným okrajem poblíž svých cílů a nemohou překročit pevninu mezi odpojenými moři nebo jezery. Námořní četa může také čekat na pomalejšího člena. Očekávané chování viz [Užití](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-cs).

Pokud se průzkum opakovaně zastaví i přes dostupnou neprozkoumanou zemi a bez ručních příkazů, nahlaste mapu, verzi hry a modu, vybrané jednotky, kroky reprodukce a příslušné protokoly. Nepředpokládejte, že každá zastávka má stejnou příčinu.

## Updater přeskočí vydání

Po uložení hru zavřete a poté spusťte `--check` nebo `--update`. Zkontrolujte konektivitu a kompatibilitu her. Aktualizátor hostitele v0.2.0 potřebuje ruční přeinstalaci, než bude moci přijímat překladové katalogy. Neúspěšné aktualizace zachovají nainstalovaný mod. Viz [Automatické aktualizace](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-cs).

## Problémy s pozicí myši nebo grafikou

Tento mod nekonfiguruje měřítko zobrazení, režim okna, ovladače ani výběr GPU. Tyto problémy vyžadují samostatnou diagnostiku hry a plochy. Nahlaste svou platformu, verzi hry, režim zobrazení, rozlišení, škálování a zda k problému dochází také při vypnutém Auto Explorer. Nenahrazujte nastavení grafiky jako zástupce pro řešení problémů s modem.

## Protokoly a podpora

Na standardním profilu Linux Flatpak jsou protokoly obvykle pod `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Vlastní cesty se mohou lišit. Zkontrolujte protokoly před jejich sdílením a odstraňte osobní údaje. Pro reprodukovatelné zprávy použijte [šablony problému](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose).

## Zraněná jednotka neustupuje ani se neobnovuje

Zkontrolujte možnosti AutoExplorer, prahové hodnoty zdraví a zda vlastní léčitel může léčit tuto jednotku. Manuální příkazy potlačí ústup na deset sekund. Obnova nezačne bez kompatibilního léčitele. Využívá nativní běh a hledání cest, takže nedosažitelný nebo zaneprázdněný léčitel může oddálit léčení. Pokud během zotavování zmizí všichni léčitelé, jednotka čeká; vydat příkaz k okamžitému převzetí kontroly. Uložená práce se obnoví až po nastavené prahové hodnotě obnovy. Zakázání obnovení obnoví uložené úlohy.

## Příliš mnoho upozornění nebo neočekávané průzkumné trasy

V možnostech AutoExplorer zakažte oznámení o zjišťování nebo vyberte jiný výchozí režim. Příkaz mode mění aktivní četu dohromady; jeho popis zobrazuje aktuální preference. Dálkové směrování upřednostňuje vzdálenější známé hranice a nemůže překročit zakázaný terén nebo odhalit skryté informace.

## Truhla nebo vrak se nesbírají

Povolte automatické sbírání pokladů v možnostech AutoExplorer a aktivujte průzkum. Pouze skutečné přírodní poklady se kvalifikují; dekorační vrak lodi nebo obyčejný záloh na suroviny nelze tímto způsobem vybrat. Cíl musí být aktuálně viditelný, neutrální nebo vlastněný v dosahu hledání, mimo nepřátelské území a dosažitelný pro původní třídu pohybu tohoto průzkumníka. Truhla přes vodu potřebuje dosažitelný námořní sběrač; kavalérie nemůže překročit moře.

Jednotka obnovující zdraví nebo vyhýbající se nebezpečí nesbírá. Jiná vlastní četa si již může zarezervovat cíl. Zablokované cesty vypršely a počkejte šedesát sekund, než to zopakují. Soutěžící hráč může sbírat stejný poklad jako první; nativní zpracování odměn zabraňuje duplicitním odměnám.

## Průzkumníci čekají na bezpečnější cestu

Zkontrolujte, zda v okolí nejsou viditelné ozbrojené nepřátele nebo nedávné poškození průzkumníka. Jednotka zůstane během čekání aktivní a pokus zopakuje poté, co se hrozba přesune, skryje se nebo vyprší platnost zapamatované oblasti. Truhla může být dosažitelná, ale odmítnuta, protože její cesta překračuje nebezpečí. Nativní ruční příkazy vždy okamžitě převezmou kontrolu.

Možnosti AutoExplorer nezávisle deaktivují paměť poškození a viditelné vyhýbání se nepříteli. Výchozí paměť je 120 sekund a 48 metrů; viditelní nepřátelé získají vzdálenost 24 metrů za dostřel zbraní a vyčištěnou stopu. V případě potřeby snižte tyto hodnoty pro úzké průchody. Zakázání paměti vymaže její záznamy. Obnova na léčitele má prioritu a není přesměrována těmito bezpečnostními opatřeními pro průzkum.

## Jednotky stále sdílejí trasu nebo oblast

Vytvořte samostatné aktivace průzkumu; jednotky aktivované společně patří ke stejnému týmu v oblasti pohybu. Pozemní a vodní čety se koordinují odděleně. Pokud chcete silnější oddělení oblastí, zvyšte požadované oddělení nebo paměť pokrytí v možnostech AutoExplorer.

Funkce preferuje doplňkové destinace a koridory bez vyhrazení výhradního území. Úzké průchody, omezené bezpečné hranice, přirozené hledání cest a bezpečnostní úniky se mohou stále překrývat. Pohybující se četa přijme aktualizované preference při výběru dalšího cíle. Pozastavené čety zveřejňují aktuální nároky, zatímco již pozorované pozice zůstávají v paměti pokrytí až do vypršení platnosti. Zakázání doplňkových tras vymaže tuto paměť a obnoví předchozí předvolby směrování.
