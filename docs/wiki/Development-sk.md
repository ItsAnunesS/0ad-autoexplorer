<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/header.svg?v=40b3b6c05935" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/download.svg?v=0057611fe125" width="180" alt="Stiahnite si"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/guide.svg?v=efbe23cf646a" width="180" alt="Prečítajte si príručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/issues.svg?v=72c38f5d6695" width="180" alt="Nahláste problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/contribute.svg?v=0779f4edcaa8" width="180" alt="Prispejte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/sk.svg" width="34" height="26" alt="Slovenčina" title="Slovenčina"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

# Rozvoj

Použite Node.js 24 a Python 3. Pre reprodukovateľné lokálne kontroly uprednostnite Docker. Mod nemá žiadne závislosti od npm runtime; nástroje na uvoľnenie sú pripnuté vývojové závislosti.

## Architektúra

| Cesta | Zodpovednosť |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Viditeľnosť velenia, vhodný výber kavalérie a skautskej lode a natívne lokalizované popisky |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministické smerovanie, čaty, zrušenie a dôveryhodné dotazy na stav GUI |
| `mod/l10n/` | Natívne katalógy gettext a šablóna |
| `updater/` | Voliteľný externý aktualizátor spúšťača Flatpak |
| `tests/` | Kontrola jednotiek, balenia, aktualizácie, lokalizácie a Wiki; jednorazové motorové sondy |
| `docs/wiki/` | Skontrolované zdroje stránok Wiki, vrátane všetkých podporovaných vydaní miestnych nastavení |

Opätovne použite natívne rozhrania API na pohyb. Kavaléria využíva pôvodné formácie; lode využívajú nulovú formáciu a natívny distribuovaný skupinový pohyb. Rozdelenie zmiešaných výberov do nezávislých pozemných a námorných skupín. Použiť vzdialenosť každej triedy pohybu lode a aspoň jeden meter vody v známych vzorkách určenia; nikdy nekontrolujte skryté vzorky pobrežia. Natívne vyhľadávanie ciest overuje skutočné trasy. Ponechajte si jeden zdieľaný časovač hráča a zachovajte uložený stav kavalérie.

 Udržujte smerovanie deterministické, stavové serializovateľné a spracovanie obmedzené. Nekontrolujte skrytý terén, nevydávajte príkazy cudzím jednotkám ani nezavádzajte spustenie prevzatého kódu hostiteľa.

## Požadované kontroly

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Zmeny simulácie tiež vyžadujú skutočný test 0 A.D. 0.28.0, ak je k dispozícii. `tests/naval-probe.js` prevádzkuje tri skutočné skautské lode na `scenarios/treasure_islands`, kontroluje vodné ciele, súdržnosť, pokrok v prieskume, oddelenie od kavalérie, nezmenené rybárske príkazy a čiastočné manuálne zrušenie. Načítajte ho po runtime komponente v jednorazovom testovacom režime a použite izolovaný XDG profil; nikdy neinštalujte sondy do výrobného modu. Jednorazové sondy sa nesmú odosielať. Pri zmene integrácie natívnej lokalizácie spustite lokalizačné sondy. Zaznamenajte, čo prešlo a čo sa nepodarilo spustiť.

## Každá zmena kódu

Pridajte zmysluplné automatizované testy pre zmenené správanie alebo zmluvu, vrátane regresného pokrytia pre opravy. Tou istou zmenou aktualizujte dotknutú existujúcu dokumentáciu a príslušné anglické stránky Wiki. Aktualizujte aj ich preložené náprotivky v každom podporovanom jazyku. Táto požiadavka sa vzťahuje aj na interné zmeny: dokumentujte príslušné zmluvy, obmedzenia alebo overovacie postupy. Kontrola kódu musí zahŕňať testy, existujúcu dokumentáciu a aktualizácie Wiki. Lokálny manifest Wiki sa musí zhodovať s katalógmi hier; testy tiež kontrolujú technické príklady a jazykovú navigáciu.

Hlavné úložisko ukladá zdroje Wiki na kontrolu. Keď stabilné zmeny dosiahnu `master`, správca zverejní tieto stránky do samostatného úložiska Git Wiki a overí aktívne stránky. Nepovažujte úpravy iba za zdroj za dokončenú publikáciu Wiki. Postup zverejnenia je v [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Vydania

`master` je stabilný a `dev` je integračný. Zostaňte na svojej aktuálnej pobočke, pokiaľ nebudú povolené zmeny pobočky. Použite Conventional Commits. Úspešné CI na `master` používa release-it na určenie verzie, aktualizáciu metadát a protokolu zmien, vytvorenie značky a zverejnenie aktív. Nenarážajte manuálne verzie alebo značky. Záväzky len s dokumentáciou nevyžadujú vydanie hry.

Pozrite si [pokyny k úložisku](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) a [pokyny pre príspevky](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Zmluvy o obnove a objavení

`mod/simulation/components/zz_local_recovery.js` zabalí natívne zdravotné upozornenia a overí príkazy synchronizovaných nastavení. AI hráčov to neovplyvní, kým ich vlastný príkaz nastavení neumožní obnovenie. Obnova používa samostatný zdieľaný 500-milisekundový časovač hráča, kým existujú čakajúce alebo obnovujúce sa jednotky, s maximálne 32 novými kandidátmi na kolo. Kompatibilní vlastní liečitelia sú zoradení podľa ID entity pre deterministické vzdialenosti. Uložené natívne fronty objednávok sú hlboké kópie; vlastníctvo, smrť, posádka, manuálne zrušenie a odchod formácie musia zachovať hranice kontroly. Úplne vyliečené jednotky zostávajú spôsobilé na dokončenie obnovy, aj keď ich prirodzené zdravie hlási ako nevyliečiteľné.

`mod/gui/options/zz_local_autoexplorer_options.js` pridá jednu kategóriu pred zmrazením natívnych možností. `mod/gui/session/zz_local_recovery.js` synchronizuje preferencie prostredníctvom sieťových príkazov, pridáva používateľské rozhranie režimu a stavu obnovy a prekladá kompletné správy. Simulačný kód nikdy nesmie priamo čítať miestne preferencie. Opakované prehrávanie nezverejňuje príkazy preferencií.

`mod/simulation/components/zz_local_scout_notifications.js` sa dotazuje na blízke identity, ale pred kontrolou metadát entity skontroluje skutočnú viditeľnosť. Bunky zdrojov a limity upozornení sú serializovateľné stavy prehrávača. Zisťovanie je informatívne a nemôže riadiť smerovanie v skrytom stave. `tests/recovery.test.cjs` pokrýva obnovu, obnovenie, manuálnu prioritu, overenie, serializáciu, režimy a súkromie zisťovania. `tests/recovery-probe.js` kontroluje skutočný ústup liečiteľa, natívne liečenie a automatické obnovenie objednávky na `random/mainland` v izolovanom profile. Udržujte sondy mimo archívov vydaní.

## Obchádzky za pokladmi

`mod/simulation/components/zz_local_treasures.js` opätovne používa zdieľaný prieskumný časovač a natívnu zbierku pokladov. Priestorové dopyty vracajú ID pokladov v okolí; aktuálna viditeľnosť musí predchádzať všetkým čítaniam cieľových komponentov. Kompatibilita natívneho zberateľa, dostupnosť pohybu, neutrálne alebo vlastné vlastníctvo a známe územie obmedzujú kandidátov. Identifikátory entít deterministicky prerušujú vzdialenosti. Skupinové rezervácie zabraňujú duplicitným vlastným úlohám bez zlučovania pozemných a vodných jednotiek.

Stav pokladu a ohraničené termíny opakovania sú jednoducho serializovateľné skupinové polia. Po zozbieraní zaraďte do frontu natívnu zastávku, aby ste zabránili tomu, aby predvolené reťazenie pokladov v hre obchádzalo overený výber. Zrušenie nikdy nesmie zastaviť ručne ovládaného, ​​cudzieho, liečiaceho sa alebo utekajúceho zberateľa. Zodpovedajúce nastavenia GUI sú synchronizované príkazy a staré nastavenia bez označenia pokladu ponechajú zber povolený.

`tests/treasures.test.cjs` pokrýva výber, súkromie, dosiahnuteľnosť, koordináciu tímu, rezervácie, prerušenie, opakovanie a uložený stav. `tests/treasure-probe.js` beží na `scenarios/treasure_islands` v izolovanom profile, kontroluje dve kavalérie a dve skautské lode, zbiera kov, plávajúci náklad a vrak, overuje domorodé odmeny a potvrdzuje obnovený prieskum. Nikdy neposielajte sondy.

## Pozorované nebezpečenstvo a hodnotenie trasy

`mod/simulation/components/zz_local_scout_risk.js` zabalí natívne zmeny stavu bez čítania entít útočníka. Iba aktívni vlastnení prieskumníci zaznamenávajú svoju vlastnú pozíciu poškodenia. Záznamy obyčajného hráča používajú 32-metrové bunky špecifické pre doménu, časy platnosti simulácie, limit 64 záznamov a deterministické vysťahovanie. Nastavenia sú overené synchronizované príkazy; staré nastavenia bez rizikových polí získajú zdokumentované predvolené hodnoty.

Zdieľaný časovač prieskumu obnovuje viditeľné snímky hrozieb raz za sekundu. Natívne priestorové dopyty pokrývajú 192 metrov okolo aktívnych prieskumníkov; skutočná viditeľnosť musí predchádzať čítaniu všetkých nepriateľských komponentov. Vlastníctvo nepriateľa, zdravie, podporované škodlivé útoky, kompatibilita s natívnymi útokmi, rozsah a stopy definujú maximálne 64 kruhov na doménu. Nezisťujte skryté pozície útočníkov ani nenasledujte zahmlených nepriateľov. Rizikové snímky a pamäť musia prežiť serializáciu.

Čisté kruhové a segmentové testy overia každý člen tímu navrhnutý rovný koridor. Útek von je povolený, keď je už v kruhu; nebezpečné destinácie zostávajú vylúčené. Odhalená čata si môže vybrať preskúmaný prechodný únikový bod bez toho, aby vyžadovala hranicu. Blokované jednotky si zachovávajú automatizáciu a opakujú raz za sekundu. Výber pokladu, aktívne zhromažďovanie a preskupovanie musia používať rovnaké kontroly trasy pri zachovaní manuálnej, liečebnej a natívnej priority vyhýbania sa. Prirodzené hľadanie cesty sa môže ohýbať okolo prekážok; ide skôr o filtrovanie trasových bodov než o náhradný hľadač cesty.

`tests/risk.test.cjs` pokrýva hranice viditeľnosti, vlastníctvo, kompatibilitu s útokmi, stopy, prekročenie trasy, únik, čakanie, expiráciu, štátne limity, serializáciu a prerušenie pokladu. `tests/risk-probe.js` beží na `random/mainland` v izolovanom profile 0 AD 0.28.0. Používa dve kavalérie a skutočnú nepriateľskú obrannú vežu, kontroluje natívnu detekciu, bezpečné destinácie jednotiek alebo čakanie, pamäť poškodenia, expiráciu a čiastočné manuálne zrušenie. Nikdy neposielajte sondy.

## Doplnkové zmluvy o trase

`mod/simulation/components/zz_local_scout_coordination.js` vytvára prechodné preferencie pre jednotlivé domény z aktívnych pohraničných destinácií a aktuálnych pozícií iných vlastnených jednotiek. Liečenie, vyhýbanie sa, preskupovanie, poklad, blokovaní, invalidní a zahraniční členovia nesmú mať živé hraničné nároky. Rezervácie presného cieľa sa počítajú nezávisle pre pôdu a vodu. Duplicitné rezervácie sa nesmú stratiť, keď jeden tím preplánuje.

Zdieľaný časovač prieskumu vzorkuje aktuálne pozície prieskumu raz za sekundu do 48-metrových buniek špecifických pre skupinu. Stav hráča obsahuje najviac 256 jednoduchých záznamov pokrytia, deterministické ukončenie platnosti a vysťahovanie a čas nasledujúcej vzorky. Zachovať uložený stav; staré nastavenia bez koordinačných polí používajú zdokumentované predvolené hodnoty. Vypnutím koordinácie sa vymaže pokrytie a jeho vzorový termín.

Hraničný plánovač uplatňuje koordináciu až po kontrole viditeľnosti, terénu, vlastníctva, zablokovanej cesty a rizík. Aktuálny tlak na cieľ a trasu je silnejší ako nedávny tlak na pokrytie. Rovné chodby sa porovnávajú po orezaní ich prvých 32 metrov. Preferencie nikdy nespôsobia nespôsobilosť jediného bezpečného kandidáta. Únikové cesty obchádzajú koordináciu. Prepočítajte predvoľby len pre nové destinácie bez zavádzania ďalších časovačov alebo prepisovania aktívneho pohybu.

`tests/coordination.test.cjs` pokrýva oddelenie, križovanie koridorov, vlastníctvo, izoláciu domény, pozorované pokrytie, expiráciu, serializáciu, ohraničený stav, pozastavené nároky, manuálne zrušenie, obmedzené alternatívy a deaktivované nastavenia. `tests/coordination-probe.js` beží na `scenarios/treasure_islands` v izolovanom profile 0 AD 0.28.0. Začína dve pozemné a dve námorné jednotky, kontroluje odlišný stav skupiny, oddelené cieľové oblasti, postup prieskumu, pokrytie a manuálne uvoľnenie nárokov. Nikdy neposielajte sondy.

<!-- documentation-tooling:start -->

## Návrh dokumentácie

Vizuály dokumentácie a preložené READMEs sa generujú z manifestu miestneho nastavenia, lokalizovanej kópie a obsahu Wiki. Po úprave týchto zdrojov spustite generátor dokumentácie; validácia odmietne zastaraný výstup. Pri zmene textu karty alebo navigácie skontrolujte každý jazyk.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
