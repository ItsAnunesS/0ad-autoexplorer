<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/hero.svg?v=471c7b182090" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg?v=4eed2a6cafae" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg?v=2b5f4d352587" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg?v=d07e82f07406" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg?v=eb58d7974d14" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Jazyky">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/scout.svg?v=ba407ed879af" width="270" alt="Jeden průzkumník"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/squad.svg?v=76aaf77e388e" width="270" alt="Pohybujte se společně"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/control.svg?v=a1e6fbec53da" width="270" alt="Zůstanete pod kontrolou"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer přidává automatický průzkum pro vlastní kavalérii a průzkumné lodě v **0 A.D. 0.28.0**. Pošlete jednoho průzkumníka nebo vyberte několik, abyste je společně prozkoumali. Tento nezávislý komunitní mod je licencován pod MIT.

## Začněte zde

| Dokumentace | Účel |
| --- | --- |
| [Instalace](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-cs) | nainstalujte mod a povolte jeho závislosti. |
| [Použití](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-cs) | prozkoumávejte sám, používejte čety a obnovte ruční ovládání. |
| [Automatické aktualizace](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-cs) | volitelná integrace spouštěče Linux Flatpak. |
| [Odstraňování problémů](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-cs) | chybějící příkazy, nekompatibilní mody a přerušený průzkum. |
| [Lokalizace](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-cs) | překlady her a přeložené stránky Wiki. |
| [Vývoj](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs) | architektura, testování, příspěvky a vydání. |

## Podporované chování

Prozkoumávat může pouze vlastněná kavalérie a lodě s třídami `Ship` a `ScoutShip`. Obchodníci na koni, rybářské čluny, obchodní lodě, jiné válečné lodě a zahraniční jednotky jsou vyloučeny. Smíšené výběry vytvářejí samostatné pozemní a námořní jednotky a nezpůsobilé jednotky ponechají na jejich stávajících úkolech. Ruční příkazy zruší průzkum pouze u svých příjemců.

Pozemní čety používají herní formaci s uzavřeným sloupcem. Námořní jednotky sdílejí cíle prostřednictvím původního pohybu lodí a čekají nebo se přeskupují, aby zůstaly pohromadě. Průzkumníci sledují již prozkoumané hranice terénu, aniž by odhalili skryté informace. Lodě míří na vodu hlubokou nejméně jeden metr s prozkoumaným okrajem pobřeží, včetně přístupných moří, řek a jezer. Nativní hledání cest řeší trasy a překážky; zablokované cíle se opakují. Vlastnění léčitelní vojáci a vesničané se mohou automaticky stáhnout k nejbližšímu kompatibilnímu vlastnímu léčiteli se zdravím 30 % a obnovit své předchozí úkoly na 85 %. Limity i funkce jsou konfigurovatelné. Průzkumníci během obnovy pozastaví průzkum a poté se znovu připojí ke své četě. Tři režimy směrování, stav výběru a viditelná upozornění na zjištění pomáhají spravovat vyhledávání. Multiplayer zůstává neověřený a vyžaduje odpovídající mody.

Aktivním průzkumníkům je povoleno automatické sbírání pokladů. Člen jednotky sbírá poblíž viditelné truhly, náklad a poklady z vraků lodí, na které se mohou domorodci dostat, a poté se znovu připojí k průzkumu. Zakázat shromažďování v možnostech AutoExplorer. Dekorativní vraky a běžná ložiska surovin nejsou poklady.

Paměť poškození a viditelné hodnocení nepřátelského rizika pomáhají průzkumníkům vyhnout se nebezpečným oblastem a objížďkám pokladů. Oba jsou konfigurovatelné v možnostech AutoExplorer. Pokud neexistuje žádný bezpečný známý cíl, tým místo ukončení průzkumu čeká a zkusí to znovu.

Doplňkové trasy pomáhají samostatným četám pokrýt různé oblasti. Pozemní a vodní jednotky se koordinují nezávisle pomocí svých aktuálních cílů, koridorů tras a nedávno pozorovaného pohybu. Koordinace je ve výchozím nastavení povolena s konfigurovatelnou pamětí separace a pokrytí; úzké průchody a omezené bezpečné hranice lze stále sdílet.

## Jazyky dokumentace

Angličtina je výchozí a kanonická dokumentace. Volič jazyka poskytuje stejných sedm témat dokumentace v americké angličtině a všech 27 překladových lokalit podporovaných modem, včetně britské angličtiny. Edice Wiki používají seznam lokalit v `docs/wiki-locales.json`, porovnaný se skutečnými katalogy modů. Stránky se automaticky nepřepínají podle vašeho GitHubu nebo jazyka hry.

Nové přeložené edice byly vytvořeny s automatickým překladem a vyžadují kontrolu plynulými mluvčími. Kontroly pokrytí a navigace neprokazují jazykovou přesnost.

[Zveřejnění](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Zdrojový kód](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Nahlásit problém](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
