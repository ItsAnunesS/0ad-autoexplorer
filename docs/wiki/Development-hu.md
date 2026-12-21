<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

> Kezdeti automatizált fordítás. Továbbra is szükség van a folyékony beszélők véleményére.

# Fejlődés

Használja a Node.js 24-t és a Python 3-t. A reprodukálható helyi ellenőrzésekhez előnyben részesítse a Docker-t. A modnak nincsenek npm futásidejű függőségei; kiadási eszközök rögzített fejlesztési függőségek.

## Építészet

| Útvonal | Felelősség |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Parancsok láthatósága, lovasság kiválasztása és natív lokalizált eszköztippek |
| `mod/simulation/components/zz_local_autoscout.js` | Determinisztikus útválasztás, csoportok, törlés és megbízható grafikus felület állapotlekérdezések |
| `mod/l10n/` | Natív gettext katalógusok és sablonok |
| `updater/` | Opcionális külső Flatpak indító frissítő |
| `tests/` | Egység-, csomagolás-, frissítő-, lokalizációs és Wiki-ellenőrzések; eldobható motorszondák |
| `docs/wiki/` | Áttekintett Wiki-oldalforrások, beleértve az összes támogatott nyelvi kiadást |

Használja újra a natív mozgási és formációs API-kat. Legyen determinisztikus az útválasztás, az állapot szerializálható és a feldolgozás korlátozott. Ne vizsgálja meg a rejtett terepet, ne adjon ki parancsokat idegen egységeknek, és ne vezesse be a letöltött gazdagép kód végrehajtását.

## Kötelező ellenőrzések

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

A szimulációs változtatásokhoz valódi 0 A.D. 0.28.0 tesztre is szükség van, ha elérhető. Az eldobható szondákat nem szabad szállítani. Futtasson lokalizációs vizsgálatokat a natív lokalizációs integráció módosításakor. Jegyezze fel, mi ment át és mi nem futott.

## Minden kódváltás

Adjon hozzá értelmes automatizált teszteket a megváltozott viselkedéshez vagy szerződéshez, beleértve a javítások regressziós lefedettségét. Frissítse az érintett meglévő dokumentációt és a vonatkozó angol Wiki oldalakat ugyanabban a változtatásban. Frissítse lefordított megfelelőit is minden támogatott nyelven. Ez a követelmény a belső változtatásokra is vonatkozik: dokumentálja a vonatkozó szerződéseket, korlátozásokat vagy ellenőrzési eljárásokat. A kódellenőrzésnek tartalmaznia kell a teszteket, a meglévő dokumentációt és a Wiki frissítéseit. A Wiki területi beállításjegyzékének meg kell egyeznie a játékkatalógusokkal; a tesztek a műszaki példákat és a nyelvi navigációt is ellenőrzik.

A fő adattár a Wiki-forrásokat tárolja áttekintés céljából. Miután a stabil változások elérik a `master`-t, egy karbantartó közzéteszi ezeket az oldalakat a Wiki különálló Git-tárában, és ellenőrzi az élő oldalakat. Ne kezelje a csak forrásból származó szerkesztéseket befejezett Wiki-kiadványként. A közzétételi eljárás a [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md) fájlban található.

## Kiadások

A `master` stabil, a `dev` pedig integráció. Maradjon a jelenlegi fiókjában, hacsak nincs engedélyezve a fiókváltás. Használjon hagyományos kötelezettségvállalásokat. A `master` sikeres CI-je a release-it segítségével határozza meg a verziót, frissíti a metaadatokat és a változásnaplót, létrehoz egy címkét, és közzéteszi az eszközöket. Ne érintse meg kézzel a kiadási verziókat vagy címkéket. A csak dokumentációs commitokhoz nem szükséges a játék kiadása.

Lásd a [tárhelyre vonatkozó utasításokat](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) és a [hozzájárulási irányelveket](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

<!-- documentation-tooling:start -->

## Dokumentációs tervezés

A dokumentációs vizualizációk és a lefordított READMEs a területi beállításjegyzékből, a lokalizált másolatból és a Wiki tartalomból jön létre. A források szerkesztése után futtassa a dokumentáció-generátort; az érvényesítés elutasítja az elavult kimenetet. Tekintse át az összes nyelvet, amikor módosítja a kártya szövegét vagy a navigációt.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
