<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/header.svg?v=25f76994f641" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg?v=4eed2a6cafae" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg?v=2b5f4d352587" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg?v=d07e82f07406" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg?v=eb58d7974d14" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

# Vývoj

Použijte Node.js 24 a Python 3. Upřednostněte Docker pro reprodukovatelné místní kontroly. Mod nemá žádné závislosti na npm runtime; release tools jsou připnuté vývojové závislosti.

## Architektura

| Cesta | Odpovědnost |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Viditelnost velení, výběr vhodného kavalerie a průzkumné lodi a nativní lokalizované popisky |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministické směrování, čety, zrušení a důvěryhodné dotazy na stav GUI |
| `mod/l10n/` | Nativní katalogy gettext a šablona |
| `updater/` | Volitelný externí aktualizátor spouštěče Flatpak |
| `tests/` | Kontrola jednotek, balení, aktualizace, lokalizace a Wiki; jednorázové motorové sondy |
| `docs/wiki/` | Zkontrolované zdroje Wiki stránek, včetně všech podporovaných edic národního prostředí |

Znovu použijte nativní rozhraní API pro pohyb. Kavalérie používá přirozené formace; lodě používají nulovou formaci a nativní distribuovaný skupinový pohyb. Rozdělte smíšené výběry do nezávislých pozemních a námořních skupin. Použijte každou třídu pohybu lodi a alespoň jeden metr vody ve vzorcích známého určení; nikdy nekontrolujte skryté vzorky pobřeží. Nativní hledání cest ověřuje skutečné trasy. Udržujte jeden sdílený časovač hráče a zachovejte uložený stav kavalérie.

 Udržujte směrování deterministické, stavové serializovatelné a zpracování omezené. Nekontrolujte skrytý terén, nevydávejte příkazy cizím jednotkám ani nezavádějte spouštění staženého hostitelského kódu.

## Požadované kontroly

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Změny simulace také vyžadují skutečný test 0 A.D. 0.28.0, pokud je k dispozici. `tests/naval-probe.js` provozuje tři skutečné skautské lodě na `scenarios/treasure_islands`, kontroluje vodní cíle, soudržnost, postup průzkumu, oddělení od kavalérie, nezměněné příkazy k rybolovu a částečné ruční zrušení. Načtěte jej po runtime komponentě v jednorázovém testovacím modu a použijte izolovaný profil XDG; nikdy neinstalujte sondy do produkčního modu. Jednorázové sondy se nesmí dodávat. Při změně integrace nativní lokalizace spusťte lokalizační sondy. Zaznamenejte, co prošlo a co nemohlo běžet.

## Každá změna kódu

Přidejte smysluplné automatizované testy pro změněné chování nebo smlouvu, včetně regresního pokrytí pro opravy. Stejnou změnou aktualizujte dotčenou stávající dokumentaci a příslušné anglické stránky Wiki. Aktualizujte také jejich přeložené protějšky v každém podporovaném národním prostředí. Tento požadavek platí také pro vnitřní změny: zdokumentujte příslušné smlouvy, omezení nebo ověřovací postupy. Kontrola kódu musí zahrnovat testy, existující dokumentaci a aktualizace Wiki. Manifest národního prostředí Wiki musí odpovídat katalogům her; testy také prověřují technické příklady a jazykovou navigaci.

Hlavní úložiště uchovává zdroje Wiki pro kontrolu. Poté, co stabilní změny dosáhnou `master`, správce publikuje tyto stránky do samostatného úložiště Git Wiki a ověří aktivní stránky. Nepovažujte úpravy pouze za zdroj za dokončenou publikaci Wiki. Postup publikace je v [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Vydání

`master` je stabilní a `dev` je integrační. Zůstaňte na své aktuální pobočce, pokud nejsou povoleny změny pobočky. Použijte Conventional Commits. Úspěšná CI na `master` používá release-it k určení verze, aktualizaci metadat a changelogu, vytvoření tagu a publikování datových zdrojů. Nenarážejte ručně na verze nebo značky. Závazky pouze pro dokumentaci nevyžadují vydání hry.

Viz [pokyny k úložišti](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) a [pokyny pro příspěvky](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Smlouvy o obnově a zjišťování

`mod/simulation/components/zz_local_recovery.js` obaluje nativní oznámení o stavu a ověřuje příkazy synchronizovaných nastavení. Hráči AI nejsou ovlivněni, dokud jejich vlastní příkaz nastavení neumožní obnovu. Obnova používá samostatný sdílený 500 milisekundový časovač hráče, zatímco existují čekající nebo obnovující se jednotky, s maximálně 32 novými kandidáty na kolo. Kompatibilní vlastní léčitelé jsou seřazeny podle ID entity pro deterministické vzdálenosti. Uložené fronty nativních objednávek jsou hluboké kopie; vlastnictví, smrt, obsazení posádkou, ruční zrušení a odchod formace musí zachovat hranice kontroly. Plně vyléčené jednotky zůstávají způsobilé k dokončení obnovy, i když je přirozené zdraví hlásí jako neléčitelné.

`mod/gui/options/zz_local_autoexplorer_options.js` přidá jednu kategorii před zmrazením nativních voleb. `mod/gui/session/zz_local_recovery.js` synchronizuje předvolby prostřednictvím síťových příkazů, přidává uživatelské rozhraní pro režim a stav obnovení a překládá kompletní zprávy. Simulační kód nesmí nikdy přímo číst místní preference. Opakované přehrávání neodesílá příkazy předvoleb.

`mod/simulation/components/zz_local_scout_notifications.js` se dotazuje na blízké identity, ale před kontrolou metadat entity zkontroluje skutečnou viditelnost. Buňky zdrojů a limity oznámení jsou serializovatelný stav přehrávače. Zjišťování je informační a nemůže řídit směrování ve skrytém stavu. `tests/recovery.test.cjs` pokrývá obnovu, obnovení, manuální prioritu, ověřování, serializaci, režimy a soukromí zjišťování. `tests/recovery-probe.js` kontroluje skutečný ústup léčitele, nativní léčení a automatické obnovení objednávky na `random/mainland` v izolovaném profilu. Udržujte sondy mimo archivy vydání.

## Objížďky pokladů

`mod/simulation/components/zz_local_treasures.js` znovu využívá sdílený průzkumný časovač a nativní sbírku pokladů. Prostorové dotazy vracejí ID pokladů v okolí; aktuální viditelnost musí předcházet všem čtením cílové komponenty. Nativní kompatibilita sběratelů, dosažitelnost pohybu, neutrální nebo vlastní vlastnictví a známé území omezují kandidáty. ID entit deterministicky přerušují vzdálenosti. Rezervace pro jednotlivé skupiny zabraňují duplicitě vlastních úkolů bez slučování pozemních a vodních čet.

Stav pokladu a omezené termíny opakování jsou obyčejná serializovatelná skupinová pole. Po shromáždění zařaďte do fronty nativní zastávku, abyste zabránili tomu, aby výchozí řetězení pokladů v okolí obešlo ověřený výběr. Zrušení nesmí nikdy zastavit ručně ovládaného, ​​cizího, uzdravujícího se nebo prchajícího sběratele. Odpovídající nastavení GUI jsou synchronizované příkazy a stará nastavení bez příznaku pokladu ponechávají kolekci povolenou.

`tests/treasures.test.cjs` pokrývá výběr, soukromí, dosažitelnost, koordinaci týmu, rezervace, přerušení, opakování a uložený stav. `tests/treasure-probe.js` běží na `scenarios/treasure_islands` v izolovaném profilu, kontroluje dvě kavalérie a dvě průzkumné lodě, sbírá kov, plovoucí náklad a vrak, ověřuje domorodé odměny a potvrzuje obnovený průzkum. Nikdy neposílejte sondy.

## Pozorované nebezpečí a vyhodnocení trasy

`mod/simulation/components/zz_local_scout_risk.js` zabalí nativní změny stavu bez čtení entit útočníka. Pouze aktivní průzkumníci zaznamenávají své vlastní poškození. Záznamy prostého hráče používají 32metrové buňky specifické pro doménu, dobu platnosti simulace, limit 64 záznamů a deterministické vystěhování. Nastavení jsou ověřené synchronizované příkazy; stará nastavení bez rizikových polí obdrží dokumentované výchozí hodnoty.

Časovač sdíleného průzkumu aktualizuje viditelné snímky hrozeb jednou za sekundu. Nativní prostorové dotazy pokrývají 192 metrů kolem aktivních průzkumníků; skutečná viditelnost musí předcházet všem čtením nepřátelských komponent. Vlastnictví nepřátel, zdraví, podporované škodlivé útoky, kompatibilita nativních útoků, dosah a stopy definují maximálně 64 kruhů na doménu. Neptejte se na skryté pozice útočníka ani nesledujte zamlžené nepřátele. Rizikové snímky a paměť musí přežít serializaci.

Čisté kruhové a segmentové testy ověřují přímý koridor navržený každým členem družstva. Útěk ven je povolen, když je již uvnitř kruhu; nebezpečné destinace zůstávají vyloučeny. Odkrytá četa si může vybrat prozkoumaný přechodný únikový bod, aniž by vyžadovala hranici. Blokované jednotky si zachovají automatizaci a opakují to jednou za sekundu. Výběr pokladu, aktivní shromažďování a přeskupování musí používat stejné kontroly trasy při zachování priority manuální, léčení a nativního úniku. Přirozené hledání cesty se může ohýbat kolem překážek; jedná se spíše o filtrování navigačních bodů než o náhradní hledání cesty.

`tests/risk.test.cjs` pokrývá hranice viditelnosti, vlastnictví, kompatibilitu s útoky, stopy, překročení trasy, útěk, čekání, vypršení platnosti, omezení stavu, serializaci a přerušení pokladu. `tests/risk-probe.js` běží na `random/mainland` v izolovaném profilu 0 AD 0.28.0. Využívá dvě kavalérie a skutečnou nepřátelskou obrannou věž, kontroluje nativní detekci, bezpečné cíle čety nebo čekání, paměť poškození, expiraci a částečné manuální zrušení. Nikdy neposílejte sondy.

## Doplňkové smlouvy o trase

`mod/simulation/components/zz_local_scout_coordination.js` vytváří přechodné preference pro jednotlivé domény z aktivních hraničních destinací a aktuálních pozic jiných vlastněných jednotek. Léčení, vyhýbání se, přeskupování, poklad, zablokovaní, invalidní a cizí členové nesmí mít živé hraniční nároky. Rezervace přesného cíle se počítají nezávisle pro zemi a vodu. Při přeplánování jednoho týmu se nesmí ztratit duplicitní rezervace.

Sdílený časovač průzkumu vzorkuje aktuální pozice průzkumu jednou za sekundu do skupinově specifických 48metrových buněk. Stav hráče obsahuje nanejvýš 256 záznamů o prostém pokrytí, deterministické vypršení platnosti a vystěhování a čas dalšího vzorku. Zachovat uložený stav; stará nastavení bez koordinačních polí používají zdokumentované výchozí hodnoty. Deaktivace koordinace vymaže pokrytí a jeho vzorový termín.

Hraniční plánovač aplikuje koordinaci pouze po kontrole viditelnosti, terénu, vlastnictví, zablokované cesty a rizik. Aktuální tlak na cíl a trasu je silnější než nedávný tlak na pokrytí. Rovné chodby se porovnávají po oříznutí jejich prvních 32 metrů. Preference nikdy nezpůsobí nezpůsobilost jediného bezpečného kandidáta. Koordinace obcházení únikových cest. Přepočítávejte předvolby pouze pro nové destinace, aniž byste zaváděli další časovače nebo přepisovali aktivní pohyb.

`tests/coordination.test.cjs` pokrývá oddělení, křížení koridorů, vlastnictví, izolaci domény, sledované pokrytí, vypršení platnosti, serializaci, omezený stav, pozastavené nároky, ruční zrušení, omezené alternativy a zakázaná nastavení. `tests/coordination-probe.js` běží na `scenarios/treasure_islands` v izolovaném profilu 0 AD 0.28.0. Začíná to se dvěma pozemními a dvěma námořními četami, kontroluje odlišný stav skupiny, oddělené cílové oblasti, postup průzkumu, pokrytí a ruční uvolnění nároků. Nikdy neposílejte sondy.

<!-- documentation-tooling:start -->

## Návrh dokumentace

Vizuály dokumentace a přeložené READMEs jsou generovány z manifestu národního prostředí, lokalizované kopie a obsahu Wiki. Po úpravě těchto zdrojů spusťte generátor dokumentace; validace odmítne zastaralý výstup. Při změně textu karty nebo navigace zkontrolujte každý jazyk.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
