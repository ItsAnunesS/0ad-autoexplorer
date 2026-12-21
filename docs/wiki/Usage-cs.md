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
