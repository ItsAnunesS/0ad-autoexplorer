[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Slovenčina](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-sk) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Počiatočný automatický preklad. Stále je potrebná kontrola plynule rečníkom.

# Rozvoj

Použite Node.js 24 a Python 3. Pre reprodukovateľné lokálne kontroly uprednostňujte Docker. Mod nemá žiadne závislosti od npm runtime; nástroje na uvoľnenie sú pripnuté vývojové závislosti.

## Architektúra

| Cesta | Zodpovednosť |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Viditeľnosť velenia, výber kavalérie a natívne lokalizované popisky |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministické smerovanie, čaty, zrušenie a dôveryhodné dotazy na stav GUI |
| `mod/l10n/` | Natívne katalógy gettext a šablóna |
| `updater/` | Voliteľný externý aktualizátor spúšťača Flatpak |
| `tests/` | Kontrola jednotiek, balenia, aktualizácie, lokalizácie a Wiki; jednorazové motorové sondy |
| `docs/wiki/` | Skontrolované zdroje stránok Wiki, vrátane všetkých podporovaných vydaní miestnych nastavení |

Opätovne použite natívne API pre pohyb a formáciu. Udržujte smerovanie deterministické, stavové serializovateľné a spracovanie obmedzené. Nekontrolujte skrytý terén, nevydávajte príkazy cudzím jednotkám ani nezavádzajte spustenie prevzatého kódu hostiteľa.

## Požadované kontroly

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Zmeny simulácie tiež vyžadujú skutočný test 0 A.D. 0.28.0, ak je k dispozícii. Jednorazové sondy sa nesmú odosielať. Pri zmene integrácie natívnej lokalizácie spustite lokalizačné sondy. Zaznamenajte, čo prešlo a čo sa nepodarilo spustiť.

## Každá zmena kódu

Pridajte zmysluplné automatizované testy pre zmenené správanie alebo zmluvu, vrátane regresného pokrytia pre opravy. Tou istou zmenou aktualizujte dotknutú existujúcu dokumentáciu a príslušné anglické stránky Wiki. Aktualizujte aj ich preložené náprotivky v každom podporovanom jazyku. Táto požiadavka sa vzťahuje aj na interné zmeny: dokumentujte príslušné zmluvy, obmedzenia alebo overovacie postupy. Kontrola kódu musí zahŕňať testy, existujúcu dokumentáciu a aktualizácie Wiki. Lokálny manifest Wiki sa musí zhodovať s katalógmi hier; testy tiež kontrolujú technické príklady a jazykovú navigáciu.

Hlavné úložisko ukladá zdroje Wiki na kontrolu. Keď stabilné zmeny dosiahnu `master`, správca zverejní tieto stránky do samostatného úložiska Git Wiki a overí aktívne stránky. Nepovažujte úpravy iba za zdroj za dokončenú publikáciu Wiki. Postup zverejnenia je v [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Vydania

`master` je stabilný a `dev` je integračný. Zostaňte na svojej aktuálnej pobočke, pokiaľ nebudú povolené zmeny pobočky. Použite konvenčné záväzky. Úspešné CI na `master` používa release-it na určenie verzie, aktualizáciu metadát a protokolu zmien, vytvorenie značky a zverejnenie aktív. Nenarážajte manuálne verzie alebo značky. Záväzky len s dokumentáciou nevyžadujú vydanie hry.

Pozrite si [pokyny k úložisku](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) a [pokyny pre príspevky](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
