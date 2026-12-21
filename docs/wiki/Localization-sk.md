[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Slovenčina](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-sk) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization)

> Počiatočný automatický preklad. Stále je potrebná kontrola plynule rečníkom.

# Lokalizácia

## V hre

Text príkazu runtime používa `translateWithContext("Auto Explorer", "Complete English message")`. Hra vyberie aktívne miestne nastavenie a poskytne záložnú verziu v angličtine. Akcie jednotlivca, skupiny a akcie zastavenia sú samostatné úplné správy; preložené fragmenty sa nesmú spájať do gramatických viet.

`mod/l10n/` obsahuje katalógy pre všetkých 27 prekladových lokalít dodávaných v podporovanej zostave 0 A.D. 0.28.0. Zdrojom je americká angličtina. Počiatočné preklady si vyžadujú kontrolu odborníkmi, ktorí hovoria plynule. Názov modu a metadáta zostávajú v angličtine, pretože selektor modu zobrazuje metadáta doslovne. Výstup CLI aktualizátora hostiteľa tiež zostáva anglický.

Po zmene zdrojových správ:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Pred overením aktualizujte každý súbor PO v cieľovom jazyku. Kontroly odmietajú zastarané šablóny, chýbajúce alebo zastarané správy, prázdne preklady, duplicitné položky a nejasné položky. `msgfmt --check` poskytuje dodatočnú kontrolu syntaxe gettext, ak je k dispozícii. Natívna sonda GUI kontroluje skutočné načítanie slovníka a núdzový režim; nedokazuje to jazykovú kvalitu.

## Na Wiki

Anglické stránky používajú názvy bez prípon, pričom vstupným bodom je `Home`. Každé ďalšie podporované miestne nastavenie má kompletnú sadu stránok s príponou miestneho nastavenia, napríklad `Installation-pt-BR` a `Installation-ja`. Wiki pokrýva americkú angličtinu a každé miestne nastavenie s katalógom PO v `mod/l10n/` vrátane britskej angličtiny. `docs/wiki-locales.json` zaznamenáva názvy v rodnom jazyku a stabilné prípony stránok. Zdieľaný bočný panel obsahuje najskôr anglické témy, po ktorých nasledujú vstupné body jazyka.

Každá stránka s obsahom odkazuje na svoje anglické vydanie a na výber jazyka témy na stránke Jazyky. Tento selektor odkazuje priamo na rovnakú tému v každom jazyku. GitHub hosťuje samostatné stránky; tento projekt poskytuje explicitnú navigáciu namiesto automatickej detekcie miestneho nastavenia. Wiki preklady sú udržiavané ako Markdown, nezávisle od textu správy PO v hre, pričom podporované miestne nastavenia sa musia zhodovať.

Pri pridávaní miestneho nastavenia režimu aktualizujte manifest miestneho nastavenia Wiki, preložte všetkých sedem tém dokumentácie a aktualizujte navigáciu na stránke, selektor jazyka a bočný panel. Wiki testy porovnávajú pokrytie so skutočnými katalógmi modov, overujú destinácie a technické príklady a odmietajú chýbajúce vydania miestnych nastavení. Pri zmene stránky aktualizujte pred publikovaním každý existujúci preklad. Počiatočné automatizované preklady si vyžadujú kontrolu odborníkmi, ktorí hovoria plynule; automatizované kontroly overujú štruktúru a pokrytie, nie význam alebo terminológiu.

Zdroj a pokyny k publikácii: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
