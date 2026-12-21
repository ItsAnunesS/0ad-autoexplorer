<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/header.svg?v=25f76994f641" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg?v=4eed2a6cafae" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg?v=2b5f4d352587" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg?v=d07e82f07406" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg?v=eb58d7974d14" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

# Použití

## Jeden zvěd

Vyberte jednu vlastněnou jezdeckou jednotku nebo skautskou loď a klikněte na **AUTO**. Popisek je **Automaticky prozkoumávat**. Kavalérie prozkoumává zemi; Průzkumné lodě zkoumají vodu. Ostatní třídy lodí jsou vyloučeny. Zvědové používají pasivní postoj a jejich předchozí postoj se obnoví, když se průzkum zastaví.

## Tým

Vyberte několik vhodných jednotek a jednou klikněte na **AUTO**. Popisek je **Automaticky prozkoumávat jako skupina**. Jedna aktivace vytvoří jízdní četu a samostatnou námořní četu, když jsou vybrány oba typy. Každý oddíl sdílí své vlastní cíle, přeskupuje se, když je daleko od sebe, a čeká na své členy.

Kavalérie používá formaci hry s uzavřeným sloupcem. Lodě nemohou používat pozemní formace, takže námořní jednotky využívají přesun skupin domorodých lodí ke společným cílům. Samostatné aktivace vytvářejí nezávislé čety. Pěchota, civilisté, obchodníci na koních, rybářské čluny, obchodní lodě, jiné válečné lodě a cizí jednotky si zachovávají své stávající úkoly.

## Zastavit nebo přesměrovat

Klikněte znovu na **AUTO**, když vybrané způsobilé jednotky již prozkoumávají. Popisek se změní na **Zastavit automatický průzkum**. Normální ruční příkazy také zruší průzkum pro své příjemce. Velení jednomu členu ponechá zbytek této skupiny a ostatní skupiny aktivní.

## Limity

Mod nikdy neodhalí skrytý terén ani nečte skryté hloubky vody nebo vlastnictví nepřátel. Námořní cíle potřebují alespoň jeden metr vody a již prozkoumanou rezervu, která odpovídá povolení pohybu lodí. Moře, dostupné řeky a jezera se kvalifikují; toto je vodní filtr, ne detektor slané vody. Lodě nikdy neprozkoumají zemi a kavalérie nikdy neprozkoumá vodu.

Nativní hledání cest si poradí s pobřežím, překážkami a propojenými trasami. Nedosažitelné cíle jsou dočasně blokovány a je zkoušen jiný cíl. Mod se nenalodí, nevyloží, neloví ani neobchoduje automaticky, nezaručuje úplné pokrytí ani nezaručuje přežití zvěda. Průzkumná loď již může přepravovat cestující; průzkum je nemění.

Pokud se průzkumník neočekávaně zastaví, viz [Odstraňování problémů](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-cs).

## Automatické obnovení

Otevřete nativní možnosti hry a vyberte kategorii AutoExplorer. Obnova je ve výchozím nastavení povolena pro vlastní uzdravitelné jednotky a vesničany, včetně jednotek, které neprovádějí průzkum. Při nebo pod 30 % zdraví jednotka běží k nejbližšímu kompatibilnímu léčiteli a čeká v dosahu léčení. Léčitel zachovává své normální chování; mod nikdy neukradne spojeneckého léčitele ani nenahradí ruční příkazy léčitele.

Při 85% zdraví jednotka pokračuje ve frontě uložených rozkazů, jako je shromáždění, budova, pohyb nebo boj. Místo toho se průzkumník připojí k původnímu týmu. Změňte obě procenta nebo zakažte obnovu v možnostech. Limit obnovení musí překročit limit ústupu; neplatné kombinace používají 30 % a 85 %.

Bez léčitele, když dojde k poškození, jednotka zachovává své aktuální rozkazy. Pokud jeho léčitel po zahájení ústupu zmizí, hledá jiného; pokud žádný nezůstane, počká, dokud nebude k dispozici nebo zadáte ruční příkaz. Ruční příkaz zruší obnovu a má prioritu po dobu deseti sekund. Obnova reaguje na události poškození a povolení funkce; neustále neprohledává nečinné armády. Nativní hledání cest stále určuje, zda je léčitel dosažitelný. Zotavení nemůže zaručit přežití.

## Režimy a stav průzkumu

Tlačítko režimu cyklicky prochází celým vybraným aktivním oddílem těmito režimy. Výběr jednoho člena družstva změní toto družstvo; samostatné pozemní a námořní čety zůstávají oddělené. Kategorie možností nastavuje výchozí nastavení pro nové čety.

| Režim | Preference směrování |
| --- | --- |
| Vyvážený | blízké hranice zatížené okolním neprozkoumaným prostorem. |
| V blízkosti | nejbližší známá hranice, aby nejprve pokryla okolní oblast. |
| Dlouhá vzdálenost | vzdálenější známé hranice, aby se skauting rozšířil dříve. |

Režimy mění preference cíle, nikoli rychlost pohybu, viditelnost nebo způsobilost terénu. Kavalérie stále zůstává na souši a skautské lodě na vodě. Nápověda AUTO hlásí prozkoumávání, přeskupování, vyhýbání se nebezpečí, čekání na jinou trasu nebo nedosažitelnou hranici. Ikona léčení hlásí ustupování, obnovování zdraví nebo čekání na léčitele pro vybrané zotavující se jednotky.

## Upozornění na zjištění

Aktivní průzkumníci mohou hlásit jídlo, ryby, dřevo, kámen, kov a viditelná nepřátelská občanská centra v místním chatu se souřadnicemi mapy. Zakažte tato upozornění v možnostech AutoExplorer. Kvalifikují se pouze entity aktuálně viditelné ve vizi průzkumníka; zamlžené a skryté entity nejsou kontrolovány. Oznámení jsou pro hráče místní, nikoli zprávy zasílané soupeřům.

První skenování stanoví základní linii. Následné skenování probíhá každé dvě simulační sekundy, spojuje zdroje stejného druhu v rámci 128metrových buněk mřížky, upřednostňuje nepřátelská centra a vydává maximálně jedno upozornění každých patnáct sekund. Objevy během cooldownu jsou sloučeny bez zpožděné záplavy. Rekord je omezen na 1 024 oblastí na hráče. Upozornění znamenají první pozorování aktivními průzkumníky, ne nutně zdroj, který hráč nikdy předtím neviděl.

## Sbírka pokladů

Aktivní průzkumníci automaticky sbírají nedaleké viditelné poklady, včetně truhlic se surovinami, plovoucího nákladu a sběratelských vraků lodí. Toto je ve výchozím nastavení povoleno a lze jej zakázat v možnostech AutoExplorer. Objekty musí mít složku nativní poklad; dekorativní vraky, doly, lesy a běžné sběrné zdroje nesplňují podmínky.

Jeden způsobilý člen sbírá, zatímco zbytek týmu čeká. Nejblíže dosažitelný poklad a sběratel se vybírají společně s deterministickými vazbami mezi entitou a ID. Kavalerie a námořní čety mají oddělené cíle a rezervují si poklady, aby se zabránilo posílání více vlastních čet za stejnou odměnu. Kolekce využívá nativní schopnosti, čas a odměnu hry. Žádné zdroje nevytváří přímo mod.

Kvalifikují se pouze neutrální nebo vlastní poklady, které jsou aktuálně viditelné v průzkumníkově vidění, maximálně 64 metrů daleko. Nepřátelské území je vyloučeno. Přirozená dosažitelnost pohybu udržuje kavalérii na souši a lodě na splavné vodě, včetně sběru z okraje velkého vraku, když je dosažitelný. Viditelnost se kontroluje před cílovými metadaty. Nápověda AUTO zobrazuje stav sbírky.

Po shromáždění, zabraném nebo zmizelém cíli nebo zrušení jednotka pokračuje ve vyhledávání a v případě potřeby se přeskupí. Prioritu mají manuální příkazy, zotavení léčitele a nativní únik. Zakázání sběru ukončí aktivní objížďky. Vyhledávání probíhá jednou za sekundu simulace na aktivní tým pomocí stávajícího časovače průzkumu. Zablokovaná objížďka je opuštěna po deseti sekundách bez postupu nebo po třiceti sekundách celkově; neúspěšné cíle čekají šedesát sekund, než se pokusí znovu, s maximálně 128 pokusy na četu.

## Nebezpečná paměť a viditelné hrozby

Otevřete možnosti AutoExplorer pro konfiguraci dvou nezávislých zabezpečení. Obojí je ve výchozím nastavení povoleno. Paměť poškození zaznamenává, kde byl zraněn aktivní průzkumník, i když byl útočník skrytý; nikdy toho útočníka nenajde. Paměť země a vody jsou oddělené. Nové poškození oblast osvěží. Zakázání paměti vymaže její záznamy.

| Nastavení | Výchozí | Povolené hodnoty |
| --- | --- | --- |
| Doba trvání paměti poškození | 120 sekund | 15 až 600 sekund |
| Poloměr oblasti poškození | 48 metrů | 16 až 128 metrů |
| Extra rozsah nepřátelského útoku | 24 metrů | 8 až 64 metrů |

Hodnocení viditelného rizika bere v úvahu nepřátelské jednotky a ozbrojené struktury, které mohou poškodit tohoto průzkumníka, včetně jednotlivých vojáků, skupin, věží a pevností. Schopnosti pouze zajmout a zabít se nepočítají. Poloměr vyhýbání zahrnuje dostřel zbraně, velikost jednotek a struktury a nakonfigurovaný okraj. Pohybující se nebo nově skryté hrozby jsou přehodnocovány každou sekundu simulace; skryté nepřátelské pozice nejsou nikdy sledovány.

Průzkumníci odmítají cíle a přímé úseky navigačních bodů, které překračují nebezpečné kruhy. Pokud je již odkryt, tým nejprve hledá vnější cestu do prozkoumaného terénu. Pokud není k dispozici žádná bezpečná známá trasa, nápověda AUTO ohlásí, že čeká na bezpečnější trasu. Průzkum zůstává zapnutý a opakuje se jednou za sekundu, když se hrozby přesunou nebo vyprší platnost vzpomínek. Objížďky pokladů a přeskupování využívají stejné kontroly rizika.

Manuální příkazy a zotavení léčitele si zachovávají prioritu a své přirozené pohybové chování. Ochrany se vztahují na průzkum, nikoli na příkazy, které dáváte ručně, nebo na cestu k ústupu léčitelů. Změňte prahové hodnoty nebo deaktivujte kteroukoli ochranu, pokud úzký průchod zůstane zablokován. Změna doby trvání paměti ovlivní nové záznamy o poškození; poloměr platí i pro existující záznamy.

Kontroly rizika využívají aktuálně viditelné nepřátele do 192 metrů od aktivních průzkumníků, až 64 oblastí ohrožení na doménu pohybu a maximálně 64 zapamatovaných oblastí poškození na hráče. Místa poškození jsou sloučena do 32metrových cel. Kontroly jsou konzervativní heuristiky pro výběr navigačních bodů. Nativní hledání cest stále zvládá terén a překážky a může ohýbat trasu; tyto kontroly nezaručují přežití ani nepředpovídají neviditelné posily.

## Doplňkové cesty čety

Začněte průzkum samostatně pro každý tým, který chcete koordinovat. Jednotky aktivované společně zůstávají jednou četou na doménu pohybu. Různé pozemní jednotky preferují různé oblasti; námořní čety se koordinují s ostatními námořními četami nezávisle. Tato funkce je ve výchozím nastavení povolena v možnostech AutoExplorer.

| Nastavení | Výchozí | Povolené hodnoty |
| --- | --- | --- |
| Požadované oddělení průzkumu | 96 metrů | 48 až 240 metrů |
| Paměť nedávného pokrytí | 90 sekund | 15 až 300 sekund |

Nové destinace preferují oblasti daleko od cílů jiných jednotek a koridorů s přímými trasami. Nedávné pozice navštívené jinými četami dostávají menší preferenci vyhýbání se. Tým nepenalizuje svou vlastní stopu. Prvních 32 metrů každého plánovaného koridoru je vyloučeno z porovnání koridorů, což umožňuje skupinám opustit stejnou základnu. Cíle tam stále ovlivňují výběr oblasti.

Jde spíše o preference než o exkluzivní území. Pokud je k dispozici pouze jedna bezpečná hranice nebo úzký průchod, mohou se o ni jednotky místo zastavení podělit. Stávající režimy směrování stále platí. Koordinace nerozděluje četu, neslučuje čety, neodhaluje skrytý terén ani nezaručuje nulové překrývání. Nativní hledání cest může zatočit kolem překážek a používat sdílené průchody.

Kontroly nebezpečí, nativní úniky, zotavení léčitele a ruční příkazy si zachovávají prioritu. Odkryté jednotky při útěku ignorují koordinaci. Jednotky, které se zastaví kvůli léčení, přeskupování, nebezpečí nebo sbírání pokladů, uvolňují své nároky na živé hranice; nedávno pozorované pokrytí zůstává až do vypršení platnosti. Vlastnictví pokladu a rezervace sbírky si zachovávají své stávající chování.

Deaktivujte doplňkové trasy, abyste odstranili preference oblasti a koridoru a vyčistili paměť pokrytí. Starší přesné vyhýbání se cíli zůstává. Změny se projeví, když je plánován další cíl, bez neustálého přerušování pohybujících se jednotek. Změny trvání pokrytí ovlivňují nové nebo obnovené vzorky. Změny separace ovlivní volbu dalšího cíle.

Pokrytí vzorkuje skutečné pozice průzkumníka jednou za sekundu simulace ve 48metrových buňkách, s maximálně 256 záznamy na hráče a samostatnou skupinovou identitou v každém záznamu. Záznamy s prošlou platností automaticky zmizí. Paměť pokrytí zaznamenává pozorované pozice, nikoli nenavštívené cíle. Koordinace nikdy nečte nepřátelská metadata nebo skrytý terén.
