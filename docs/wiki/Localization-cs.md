<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/header.svg?v=25f76994f641" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg?v=4eed2a6cafae" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg?v=2b5f4d352587" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg?v=d07e82f07406" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg?v=eb58d7974d14" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

> Počáteční automatický překlad. Stále je zapotřebí kontrola plynulými řečníky.

# Lokalizace

## Ve hře

Text příkazu za běhu používá `translateWithContext("Auto Explorer", "Complete English message")`. Hra vybere aktivní národní prostředí a poskytne anglickou záložní verzi. Individuální, skupinové a zastavovací akce jsou samostatné kompletní zprávy; přeložené fragmenty se nesmí spojovat do gramatických vět.

`mod/l10n/` obsahuje katalogy pro všech 27 překladových lokalit dodávaných v podporovaném sestavení 0 A.D. 0.28.0. Zdrojem je americká angličtina. Počáteční překlady vyžadují kontrolu plynulými mluvčími. Název modu a metadata zůstávají v angličtině, protože selektor modu zobrazuje metadata doslovně. Výstup CLI aktualizátoru hostitele také zůstává anglický.

Po změně zdrojových zpráv:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Před ověřením aktualizujte každý soubor PO v cílovém jazyce. Kontroly odmítají zastaralé šablony, chybějící nebo zastaralé zprávy, prázdné překlady, duplicitní položky a nejasné položky. `msgfmt --check` poskytuje další kontrolu syntaxe gettextu, pokud je k dispozici. Nativní GUI sonda kontroluje skutečné načítání slovníku a nouzové řešení; nedokazuje to jazykovou kvalitu.

## Na Wiki

Anglické stránky používají názvy bez přípon, přičemž vstupním bodem je `Home`. Každé další podporované národní prostředí má kompletní sadu stránek s příponou národního prostředí, například `Installation-pt-BR` a `Installation-ja`. Wiki pokrývá americkou angličtinu a každé národní prostředí s katalogem PO v `mod/l10n/`, včetně britské angličtiny. `docs/wiki-locales.json` zaznamenává názvy v nativním jazyce a stabilní přípony stránek. Na sdíleném postranním panelu jsou nejprve zobrazena anglická témata, poté následují vstupní body jazyka.

Každá stránka s obsahem odkazuje na své anglické vydání a na výběr jazyka tématu na stránce Jazyky. Tento selektor odkazuje přímo na stejné téma v každém jazyce. GitHub hostí samostatné stránky; tento projekt poskytuje explicitní navigaci namísto automatické detekce národního prostředí. Překlady Wiki jsou udržovány jako Markdown, nezávisle na textu zprávy PO ve hře, přičemž podporované sady národního prostředí se musí shodovat.

Při přidávání národního prostředí modu aktualizujte manifest národního prostředí Wiki, přeložte všech sedm témat dokumentace a aktualizujte navigaci na stránce, selektor jazyka a postranní panel. Wiki testy porovnávají pokrytí se skutečnými katalogy modů, ověřují cíle a technické příklady a odmítají chybějící edice národního prostředí. Při změně stránky aktualizujte před publikováním každý existující překlad. Počáteční automatizované překlady vyžadují kontrolu plynulými mluvčími; automatické kontroly ověřují strukturu a pokrytí, nikoli význam nebo terminologii.

Zdroj a pokyny k publikaci: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Obnova, režimy a objevy

Kategorie nativních voleb, stav prozkoumání, popisky režimů, stav obnovy a oznámení o zjišťování používají stejné kontextové katalogy jako příkaz prozkoumání. Zachovejte pojmenované zástupné symboly souřadnic přesně při překladu oznámení. Konfigurační klíče, identifikátory síťových příkazů a stavové kódy simulace zůstávají v angličtině; nejsou to štítky orientované na uživatele.
