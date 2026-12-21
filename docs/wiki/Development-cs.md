<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/download.svg" width="180" alt="Stáhnout"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/guide.svg" width="180" alt="Přečtěte si příručku"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/issues.svg" width="180" alt="Nahlásit problém"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/cs/contribute.svg" width="180" alt="Přispějte"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cz.svg" width="34" height="26" alt="Čeština" title="Čeština"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Jazyky">🌐</a></p>

<!-- presentation:end -->

> Počáteční automatický překlad. Stále je zapotřebí kontrola plynulými řečníky.

# Vývoj

Použijte Node.js 24 a Python 3. Upřednostněte Docker pro reprodukovatelné místní kontroly. Mod nemá žádné závislosti na npm runtime; release tools jsou připnuté vývojové závislosti.

## Architektura

| Cesta | Odpovědnost |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Viditelnost velení, výběr kavalérie a nativní lokalizované popisky |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministické směrování, čety, zrušení a důvěryhodné dotazy na stav GUI |
| `mod/l10n/` | Nativní katalogy gettext a šablona |
| `updater/` | Volitelný externí aktualizátor spouštěče Flatpak |
| `tests/` | Kontrola jednotek, balení, aktualizace, lokalizace a Wiki; jednorázové motorové sondy |
| `docs/wiki/` | Zkontrolované zdroje Wiki stránek, včetně všech podporovaných edic národního prostředí |

Znovu použijte nativní rozhraní API pro pohyb a formaci. Udržujte směrování deterministické, stavové serializovatelné a zpracování omezené. Nekontrolujte skrytý terén, nevydávejte příkazy cizím jednotkám ani nezavádějte spouštění staženého hostitelského kódu.

## Požadované kontroly

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Změny simulace také vyžadují skutečný test 0 A.D. 0.28.0, pokud je k dispozici. Jednorázové sondy se nesmí dodávat. Při změně integrace nativní lokalizace spusťte lokalizační sondy. Zaznamenejte, co prošlo a co nemohlo běžet.

## Každá změna kódu

Přidejte smysluplné automatizované testy pro změněné chování nebo smlouvu, včetně regresního pokrytí pro opravy. Stejnou změnou aktualizujte dotčenou stávající dokumentaci a příslušné anglické stránky Wiki. Aktualizujte také jejich přeložené protějšky v každém podporovaném národním prostředí. Tento požadavek platí také pro vnitřní změny: zdokumentujte příslušné smlouvy, omezení nebo ověřovací postupy. Kontrola kódu musí zahrnovat testy, existující dokumentaci a aktualizace Wiki. Manifest národního prostředí Wiki musí odpovídat katalogům her; testy také prověřují technické příklady a jazykovou navigaci.

Hlavní úložiště uchovává zdroje Wiki pro kontrolu. Poté, co stabilní změny dosáhnou `master`, správce publikuje tyto stránky do samostatného úložiště Git Wiki a ověří aktivní stránky. Nepovažujte úpravy pouze za zdroj za dokončenou publikaci Wiki. Postup publikace je v [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Vydání

`master` je stabilní a `dev` je integrační. Zůstaňte na své aktuální pobočce, pokud nejsou povoleny změny pobočky. Použijte konvenční závazky. Úspěšná CI na `master` používá release-it k určení verze, aktualizaci metadat a changelogu, vytvoření tagu a publikování datových zdrojů. Nenarážejte ručně na verze nebo značky. Závazky pouze pro dokumentaci nevyžadují vydání hry.

Viz [pokyny k úložišti](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) a [pokyny pro příspěvky](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Návrh dokumentace

Vizuály dokumentace a přeložené READMEs jsou generovány z manifestu národního prostředí, lokalizované kopie a obsahu Wiki. Po úpravě těchto zdrojů spusťte generátor dokumentace; validace odmítne zastaralý výstup. Při změně textu karty nebo navigace zkontrolujte každý jazyk.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
