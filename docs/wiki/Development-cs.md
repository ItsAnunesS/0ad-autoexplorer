[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Čeština](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-cs) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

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
