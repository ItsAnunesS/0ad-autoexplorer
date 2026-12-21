<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/header.svg?v=40b3b6c05935" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/download.svg?v=0057611fe125" width="180" alt="Stiahnite si"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/guide.svg?v=efbe23cf646a" width="180" alt="Prečítajte si príručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/issues.svg?v=72c38f5d6695" width="180" alt="Nahláste problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/sk/contribute.svg?v=0779f4edcaa8" width="180" alt="Prispejte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-sk"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/sk.svg" width="34" height="26" alt="Slovenčina" title="Slovenčina"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

# Použitie

## Jeden skaut

Vyberte jednu vlastnenú jazdeckú jednotku alebo skautskú loď a kliknite na **AUTO**. Popis je **Automaticky preskúmavať**. Kavaléria skúma krajinu; Prieskumné lode skúmajú vodu. Ostatné triedy lodí sú vylúčené. Skauti používajú pasívny postoj a ich predchádzajúci postoj sa obnoví, keď sa prieskum zastaví.

## Skupina

Vyberte niekoľko vhodných jednotiek a kliknite raz na **AUTO**. Popis je **Automaticky preskúmavať v skupine**. Jedna aktivácia vytvorí kavalériu a samostatnú námornú čatu, keď sú vybraté oba typy. Každá jednotka zdieľa svoje vlastné destinácie, preskupuje sa, keď je oddelená, a čaká na svojich členov.

Kavaléria využíva hernú formáciu s uzavretým stĺpcom. Lode nemôžu používať pozemné formácie, takže námorné jednotky využívajú pohyb pôvodných skupín lodí smerom k spoločným cieľom. Samostatné aktivácie vytvárajú nezávislé čaty. Pechota, civilisti, obchodníci na koni, rybárske člny, obchodné lode, iné vojnové lode a cudzie jednotky si zachovávajú svoje existujúce úlohy.

## Zastaviť alebo presmerovať

Keď už vybrané vhodné jednotky skúmajú, znova kliknite na **AUTO**. Popis sa zmení na **Zastaviť automatický prieskum**. Normálne manuálne príkazy tiež zrušia prieskum pre svojich príjemcov. Velenie jednému členovi ponechá zvyšok tohto tímu a ostatné tímy aktívne.

## Limity

Mod nikdy neodhaľuje skrytý terén ani nečíta skryté hĺbky vody alebo nepriateľské vlastníctvo. Námorné destinácie potrebujú aspoň jeden meter vody a už preskúmanú rezervu zodpovedajúcu povolenej výške pohybu lodí. Moria, prístupné rieky a jazerá sa kvalifikujú; toto je vodný filter, nie detektor slanej vody. Lode nikdy nepreskúmajú pevninu a kavaléria nikdy neskúma vodu.

Natívne vyhľadávanie ciest zvláda pobrežia, prekážky a prepojené trasy. Nedosiahnuteľné destinácie sú dočasne zablokované a skúša sa iný cieľ. Mod sa nenaloďuje, nevykladá, neloví ani neobchoduje automaticky, nezaručuje úplné pokrytie ani nezaručuje prežitie skauta. Skautská loď už môže prepravovať cestujúcich; prieskum ich nezmení.

Ak sa prieskumník neočakávane zastaví, pozrite si časť [Riešenie problémov](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-sk).

## Automatické obnovenie

Otvorte natívne možnosti hry a vyberte kategóriu AutoExplorer. Obnova je štandardne povolená pre vlastnené vyliečiteľné jednotky a dedinčanov, vrátane jednotiek, ktoré neskúmajú. Pri alebo pod 30 % zdravia jednotka beží k najbližšiemu kompatibilnému vlastnému liečiteľovi a čaká v dosahu liečenia. Liečiteľ si zachováva svoje normálne správanie; mod nikdy neukradne spojeneckého liečiteľa ani nenahradí manuálne príkazy liečiteľa.

So zdravím 85% jednotka pokračuje vo svojom uloženom rade príkazov, ako je zhromažďovanie, budovanie, pohyb alebo boj. Prieskumník sa namiesto toho pripojí k pôvodnému tímu. Zmeňte obe percentá alebo zakážte obnovenie v možnostiach. Limit obnovenia musí prekročiť limit ústupu; neplatné kombinácie používajú 30 % a 85 %.

Bez liečiteľa, keď dôjde k poškodeniu, jednotka zachováva svoje aktuálne rozkazy. Ak po začatí ústupu jeho liečiteľ zmizne, hľadá iného; ak žiadny nezostane, počká, kým nebude k dispozícii, alebo zadáte manuálny príkaz. Manuálny príkaz zruší obnovenie a má prioritu na desať sekúnd. Obnova reaguje na udalosti poškodenia a zapnutie funkcie; neustále nekontroluje nečinné armády. Natívne hľadanie cesty stále určuje, či je liečiteľ dosiahnuteľný. Zotavenie nemôže zaručiť prežitie.

## Režimy a stav prieskumu

Tlačidlo režimu cyklicky prechádza celým vybraným aktívnym tímom cez tieto režimy. Výber jedného člena družstva zmení toto družstvo; samostatné pozemné a námorné jednotky zostávajú oddelené. Kategória možností nastavuje predvolenú hodnotu pre nové jednotky.

| Režim | Preferencia smerovania |
| --- | --- |
| Vyvážený | blízke hranice zaťažené okolitým neprebádaným priestorom. |
| V blízkosti | najbližšia známa hranica, aby najprv pokryla okolitú oblasť. |
| Veľká vzdialenosť | vzdialenejšie známe hranice, aby sa skauting rozšíril skôr. |

Režimy menia preferenciu cieľa, nie rýchlosť pohybu, viditeľnosť alebo vhodnosť terénu. Kavaléria stále zostáva na súši a skautské lode na vode. Popis nástroja AUTO hlási skúmanie, preskupovanie, vyhýbanie sa nebezpečenstvu, čakanie na inú trasu alebo žiadnu dosiahnuteľnú hranicu. Ikona liečenia informuje o ústupe, obnove zdravia alebo čakaní na liečiteľa pre vybrané zotavujúce sa jednotky.

## Oznámenia o objavení

Aktívni prieskumníci môžu hlásiť jedlo, ryby, drevo, kameň, kov a viditeľné nepriateľské občianske centrá v miestnom chate so súradnicami mapy. Zakážte tieto upozornenia v možnostiach AutoExplorer. Kvalifikujú sa iba entity aktuálne viditeľné vo vízii prieskumníka; zahmlené a skryté entity sa nekontrolujú. Oznámenia sú miestne pre hráča, nie správy odoslané súperom.

Prvý sken vytvorí základnú líniu. Následné skenovanie prebieha každé dve simulačné sekundy, spája zdroje rovnakého druhu v rámci 128-metrových mriežkových buniek, uprednostňuje nepriateľské centrá a vydáva maximálne jedno upozornenie každých pätnásť sekúnd. Objavy počas cooldownu sa zlúčia bez oneskorenej záplavy. Rekord je obmedzený na 1 024 oblastí na hráča. Oznámenia znamenajú prvé pozorovanie aktívnymi prieskumníkmi, nie nevyhnutne zdroj, ktorý hráč nikdy predtým nevidel.

## Zbierka pokladov

Aktívni prieskumníci automaticky zbierajú blízke viditeľné poklady, vrátane truhlíc so surovinami, plávajúceho nákladu a zberateľských vrakov lodí. Toto je predvolene povolené a možno ho vypnúť v možnostiach AutoExplorer. Objekty musia mať zložku natívneho pokladu; dekoratívne vraky, bane, lesy a bežné zberné zdroje nespĺňajú podmienky.

Jeden oprávnený člen zbiera, zatiaľ čo zvyšok tímu čaká. Najbližšie dosiahnuteľný poklad a zberateľ sa vyberú spoločne s deterministickými väzbami medzi entitou a ID. Kavaléria a námorné jednotky si držia oddelené ciele a rezervujú si poklady, aby sa vyhli posielaniu viacerých vlastných jednotiek za rovnakú odmenu. Zbierka využíva natívne schopnosti, čas a odmenu hry. Mod nevytvára žiadne zdroje priamo.

Kvalifikujú sa iba neutrálne alebo vlastné poklady, ktoré sú momentálne viditeľné vo výhľade prieskumníka, maximálne 64 metrov ďaleko. Nepriateľské územie je vylúčené. Prirodzená dostupnosť pohybu udržuje kavalériu na súši a lode na splavnej vode, vrátane zberu z okraja veľkého vraku, keď je dosiahnuteľný. Viditeľnosť sa kontroluje pred cieľovými metadátami. Nápoveda AUTO zobrazuje stav zbierky.

Po zhromaždení, získanom alebo zmiznutom cieli, alebo zrušení, jednotka pokračuje v prieskume a v prípade potreby sa preskupuje. Manuálne príkazy, zotavenie liečiteľa a natívny únik majú prednosť. Zakázanie zberu ukončí aktívne obchádzky. Vyhľadávanie prebieha raz za sekundu simulácie na aktívny tím pomocou existujúceho časovača prieskumu. Zablokovaná obchádzka sa ukončí po desiatich sekundách bez postupu alebo celkovo po tridsiatich sekundách; neúspešné ciele čakajú 60 sekúnd pred opakovaným pokusom, s maximálne 128 pokusmi na čatu.

## Nebezpečná pamäť a viditeľné hrozby

Otvorte možnosti AutoExplorer a nakonfigurujte dve nezávislé ochrany. Obe sú predvolene povolené. Poškodenie pamäťových záznamov, kde bol aktívny prieskumník zranený, aj keď bol útočník skrytý; nikdy nenájde toho útočníka. Spomienky na zem a vodu sú oddelené. Nové poškodenie osviežuje oblasť. Vypnutím pamäte sa vymažú jej záznamy.

| Nastavenie | Predvolené | Povolené hodnoty |
| --- | --- | --- |
| Trvanie pamäte poškodenia | 120 sekúnd | 15 až 600 sekúnd |
| Polomer oblasti poškodenia | 48 metrov | 16 až 128 metrov |
| Extra rozsah nepriateľského útoku | 24 metrov | 8 až 64 metrov |

Hodnotenie viditeľného rizika zohľadňuje nepriateľské jednotky a ozbrojené štruktúry, ktoré môžu poškodiť tohto prieskumníka, vrátane jednotlivých vojakov, skupín, veží a pevností. Schopnosti len zajatia a zabitia sa nepočítajú. Polomer vyhýbania zahŕňa dostrel zbrane, veľkosť jednotiek a štruktúry a nakonfigurovaný okraj. Pohybujúce sa alebo novo skryté hrozby sa prehodnocujú každú sekundu simulácie; skryté nepriateľské pozície sa nikdy nesledujú.

Prieskumníci odmietajú ciele a priame úseky trasových bodov, ktoré prekračujú nebezpečné kruhy. Ak je už odkrytý, tím najprv hľadá vonkajšiu cestu do preskúmaného terénu. Ak nie je k dispozícii žiadna bezpečná známa trasa, nápoveda AUTO oznámi, že čaká na bezpečnejšiu trasu. Prieskum zostáva povolený a opakuje sa raz za sekundu, keď sa hrozby presunú alebo vyprší platnosť spomienok. Obchádzky pokladov a preskupovanie využívajú rovnaké kontroly rizika.

Manuálne príkazy a zotavenie liečiteľa si zachovávajú prioritu a svoje prirodzené pohybové správanie. Záruky sa vzťahujú na prieskum, nie na príkazy, ktoré dávate manuálne alebo na ústupovú cestu liečiteľa. Ak zostane úzky priechod zablokovaný, zmeňte prahové hodnoty alebo deaktivujte niektorú z bezpečnostných opatrení. Zmena trvania pamäte ovplyvňuje nové záznamy o škodách; polomer platí aj pre existujúce záznamy.

Kontroly rizika využívajú aktuálne viditeľných nepriateľov do 192 metrov od aktívnych prieskumníkov, až 64 oblastí ohrozenia na doménu pohybu a maximálne 64 zapamätaných oblastí poškodenia na hráča. Miesta poškodenia sú zlúčené v 32-metrových celách. Kontroly sú konzervatívne heuristiky pre výber trasového bodu. Prirodzené hľadanie cesty stále zvláda terén a prekážky a môže ohýbať trasu; tieto kontroly nezaručujú prežitie ani nepredpovedajú neviditeľné posily.

## Doplnkové čaty

Začnite prieskum samostatne pre každý tím, ktorý chcete koordinovať. Spoločne aktivované jednotky zostávajú jednou čatou na doménu pohybu. Rôzne pozemné jednotky preferujú rôzne oblasti; námorné jednotky sa koordinujú s ostatnými námornými jednotkami nezávisle. Táto funkcia je predvolene povolená v možnostiach AutoExplorer.

| Nastavenie | Predvolené | Povolené hodnoty |
| --- | --- | --- |
| Požadované oddelenie prieskumu | 96 metrov | 48 až 240 metrov |
| Pamäť nedávneho pokrytia | 90 sekúnd | 15 až 300 sekúnd |

Nové destinácie uprednostňujú oblasti vzdialené od cieľov iných jednotiek a koridorov s priamymi trasami. Nedávne pozície navštívené inými jednotkami majú menšiu preferenciu vyhýbania sa. Jednotka netrestá svoju vlastnú stopu. Prvých 32 metrov každého plánovaného koridoru je vylúčených z porovnávania koridorov, čo umožňuje skupinám opustiť rovnakú základňu. Góly tam stále ovplyvňujú výber oblasti.

Sú to skôr preferencie ako exkluzívne územia. Ak je k dispozícii iba jedna bezpečná hranica alebo úzky priechod, čaty sa o to môžu podeliť namiesto zastavenia. Existujúce režimy smerovania stále platia. Koordinácia nerozdeľuje čatu, nezlučuje čaty, neodhaľuje skrytý terén ani nezaručuje nulové prekrývanie. Prirodzené hľadanie cesty sa môže otáčať okolo prekážok a využívať zdieľané priechody.

Kontroly nebezpečenstva, natívny únik, zotavenie liečiteľa a manuálne príkazy si zachovávajú prioritu. Exponované jednotky ignorujú koordináciu pri úteku. Jednotky, ktoré sa pozastavia kvôli liečeniu, preskupovaniu, nebezpečenstvu alebo zbieraniu pokladov, uvoľňujú svoje nároky na živé hranice; nedávno pozorované pokrytie zostáva do uplynutia platnosti. Vlastníctvo pokladov a rezervácie zbierky si zachovávajú svoje existujúce správanie.

Zakázaním doplnkových trás odstráňte preferencie oblasti a koridoru a vymažte pamäť pokrytia. Zostáva staršie vyhýbanie sa presnému cieľu. Zmeny sa prejavia pri plánovaní ďalšieho cieľa bez neustáleho prerušovania pohybujúcich sa jednotiek. Zmeny trvania pokrytia ovplyvňujú nové alebo obnovené vzorky. Zmeny separácie ovplyvňujú výber ďalšieho cieľa.

Pokrytie vzorky skutočne vlastnených pozícií prieskumníka raz za sekundu simulácie v 48-metrových bunkách, s maximálne 256 záznamami na hráča a samostatnou skupinovou identitou v každom zázname. Záznamy s uplynutou platnosťou automaticky zmiznú. Pamäť pokrytia zaznamenáva pozorované pozície, nie nenavštívené ciele. Koordinácia nikdy nečíta nepriateľské metadáta ani skrytý terén.
