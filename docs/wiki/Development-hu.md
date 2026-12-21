<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg?v=3872ac275067" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg?v=3d9412dd4422" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg?v=25e18372c64f" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg?v=1b3cba49489a" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg?v=27176cfe01f7" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

# Fejlődés

Használja a Node.js 24-et és a Python 3-at. A reprodukálható helyi ellenőrzésekhez előnyben részesítse a Dockert. A modnak nincsenek npm futásidejű függőségei; kiadási eszközök rögzített fejlesztési függőségek.

## Építészet

| Útvonal | Felelősség |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Parancsok láthatósága, jogosult lovasság és cserkészhajó kiválasztása, valamint natív lokalizált eszköztippek |
| `mod/simulation/components/zz_local_autoscout.js` | Determinisztikus útválasztás, csoportok, törlés és megbízható grafikus felület állapotlekérdezések |
| `mod/l10n/` | Natív gettext katalógusok és sablonok |
| `updater/` | Opcionális külső Flatpak indító frissítő |
| `tests/` | Egység-, csomagolás-, frissítő-, lokalizációs és Wiki-ellenőrzések; eldobható motorszondák |
| `docs/wiki/` | Áttekintett Wiki-oldalforrások, beleértve az összes támogatott nyelvi kiadást |

Használja újra a natív mozgás API-kat. A lovasság bennszülött alakulatokat használ; a hajók a nullalakítást és a natív elosztott csoportmozgást használják. A vegyes szelekciókat felosztja független szárazföldi és tengeri csoportokra. Használjon minden hajómozgási osztályt és legalább egy méter vizet az ismert rendeltetési mintákon; soha ne vizsgálja meg a rejtett partvonal mintákat. A natív útkeresés érvényesíti a tényleges útvonalakat. Tartson egy megosztott játékos időzítőt, és őrizze meg a mentett lovassági állapotot.

 Legyen determinisztikus az útválasztás, az állapot szerializálható és a feldolgozás korlátozott. Ne vizsgálja meg a rejtett terepet, ne adjon ki parancsokat idegen egységeknek, és ne vezesse be a letöltött gazdagép kód végrehajtását.

## Kötelező ellenőrzések

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

A szimulációs változtatásokhoz valós 0 A.D. 0.28.0 teszt is szükséges, ha elérhető. A `tests/naval-probe.js` három tényleges felderítőhajót üzemeltet a `scenarios/treasure_islands`-n, ellenőrzi a vízi célokat, a kohéziót, a feltárás előrehaladását, a lovasságtól való elszakadást, a változatlan halászati ​​parancsokat és a részleges kézi törlést. Töltse be a futásidejű összetevő után egy eldobható tesztmódba, és használjon izolált XDG-profilt; soha ne telepítsen szondákat a gyártási módba. Az eldobható szondákat nem szabad szállítani. Futtasson lokalizációs vizsgálatokat a natív lokalizációs integráció módosításakor. Jegyezze fel, mi ment át és mi nem futott.

## Minden kódváltás

Adjon hozzá értelmes automatizált teszteket a megváltozott viselkedéshez vagy szerződéshez, beleértve a javítások regressziós lefedettségét. Frissítse az érintett meglévő dokumentációt és a vonatkozó angol Wiki oldalakat ugyanabban a változtatásban. Frissítse lefordított megfelelőit is minden támogatott nyelven. Ez a követelmény a belső változtatásokra is vonatkozik: dokumentálja a vonatkozó szerződéseket, korlátozásokat vagy ellenőrzési eljárásokat. A kódellenőrzésnek tartalmaznia kell a teszteket, a meglévő dokumentációt és a Wiki frissítéseit. A Wiki területi beállításjegyzékének meg kell egyeznie a játékkatalógusokkal; a tesztek a műszaki példákat és a nyelvi navigációt is ellenőrzik.

A fő adattár a Wiki-forrásokat tárolja áttekintés céljából. Miután a stabil változások elérik a `master`-t, egy karbantartó közzéteszi ezeket az oldalakat a Wiki különálló Git-tárában, és ellenőrzi az élő oldalakat. Ne kezelje a csak forrásból származó szerkesztéseket befejezett Wiki-kiadványként. A közzétételi eljárás a [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md) fájlban található.

## Kiadások

A `master` stabil, a `dev` pedig integráció. Maradjon a jelenlegi fiókjában, hacsak nincs engedélyezve a fiókváltás. Használja a Conventional Commits-t. A `master` sikeres CI-je a release-it segítségével határozza meg a verziót, frissíti a metaadatokat és a változásnaplót, létrehoz egy címkét, és közzéteszi az eszközöket. Ne érintse meg kézzel a kiadási verziókat vagy címkéket. A csak dokumentációs commitokhoz nem szükséges a játék kiadása.

Lásd a [tárhelyre vonatkozó utasításokat](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) és a [hozzájárulási irányelveket](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Helyreállítási és felfedezési szerződések

A `mod/simulation/components/zz_local_recovery.js` becsomagolja a natív állapotértesítéseket, és ellenőrzi a szinkronizált beállítási parancsokat. A mesterséges intelligencia lejátszóit mindaddig nem érinti, amíg saját beállítási parancsuk nem teszi lehetővé a helyreállítást. A Recovery külön megosztott, 500 ezredmásodperces időzítőt használ, miközben léteznek függőben lévő vagy helyreállító egységek, körönként legfeljebb 32 új jelölttel. A kompatibilis saját gyógyítók entitásazonosító szerint vannak rendezve a determinisztikus távolsági kapcsolatokhoz. A mentett natív rendelési sorok mély másolatok; A tulajdonjognak, a halálnak, a helyőrségnek, a kézi törlésnek és az alakulat elhagyásának meg kell őriznie az ellenőrzési határokat. A teljesen gyógyult egységek továbbra is jogosultak a felépülés befejezésére, még akkor is, ha a natív állapot szerint nem gyógyíthatóak.

A `mod/gui/options/zz_local_autoexplorer_options.js` hozzáfűz egy kategóriát, mielőtt a natív opciók lefagynak. A `mod/gui/session/zz_local_recovery.js` hálózati parancsokon keresztül szinkronizálja a beállításokat, hozzáadja a módot és a helyreállítási állapotú felhasználói felületet, és lefordítja a teljes üzeneteket. A szimulációs kód soha nem olvashatja közvetlenül a helyi beállításokat. A visszajátszás lejátszása nem tesz közzé preferenciális parancsokat.

A `mod/simulation/components/zz_local_scout_notifications.js` lekérdezi a közeli identitásokat, de az entitás metaadatainak vizsgálata előtt ellenőrzi a tényleges láthatóságot. Az erőforráscellák és az értesítési korlátok sorosozható lejátszóállapotok. A felfedezés tájékoztató jellegű, és nem képes a rejtett állapotú útválasztást előidézni. A `tests/recovery.test.cjs` magában foglalja a helyreállítást, az újraindítást, a kézi prioritást, az érvényesítést, a sorosítást, a módokat és a felderítési adatvédelmet. A `tests/recovery-probe.js` ellenőrzi a valódi gyógyító visszavonulását, a natív gyógyulást és az automatikus rendelés-újraindítást a `random/mainland`-n egy elszigetelt profilban. Tartsa távol a szondákat a kiadási archívumoktól.

## Kincses kitérők

A `mod/simulation/components/zz_local_treasures.js` újrafelhasználja a megosztott felderítési időzítőt és a natív kincsgyűjteményt. A térbeli lekérdezések közeli kincsazonosítókat adnak vissza; Az aktuális láthatóságnak meg kell előznie minden célkomponens olvasását. A natív gyűjtők kompatibilitása, a mozgás elérhetősége, a semleges vagy saját tulajdonjog és az ismert terület korlátozza a jelölteket. Az entitásazonosítók determinisztikusan megszakítják a távolsági kapcsolatokat. A csoportonkénti foglalások megakadályozzák a saját feladatok megkettőzését a szárazföldi és vízi osztagok összevonása nélkül.

A kincses állapot és a korlátozott újrapróbálkozási határidők sima sorozható csoportmezők. Gyűjtés után állítson sorba egy natív megállót, hogy megakadályozza, hogy a játék alapértelmezett közeli kincsek láncolása megkerülje az érvényesített kijelölést. A törlés soha nem állíthatja meg a kézi vezérlésű, idegen, gyógyuló vagy menekülő gyűjtőt. Az egyező grafikus felhasználói felület beállításai szinkronizált parancsok és régi beállítások kincsjelző nélkül, a gyűjtés engedélyezve marad.

A `tests/treasures.test.cjs` kiterjed a kiválasztásra, a magánéletre, az elérhetőségre, a csapatkoordinációra, a foglalásokra, a megszakításokra, az újrapróbálkozásokra és a mentett állapotra. A `tests/treasure-probe.js` a `scenarios/treasure_islands`-n elszigetelt profilban fut, két lovasságot és két felderítőhajót ellenőrzi, fémet, lebegő rakományt és egy roncsot gyűjt össze, ellenőrzi a natív jutalmakat, és megerősíti a feltárás folytatását. Soha ne szállítson szondákat.

## Megfigyelt veszély és útvonal felmérése

A `mod/simulation/components/zz_local_scout_risk.js` a natív állapotváltozásokat a támadó entitások beolvasása nélkül csomagolja. Csak az aktív felfedezők rögzítik saját sebzési pozíciójukat. A sima játékos rekordok tartományspecifikus 32 méteres cellákat, szimulációs lejárati időt, 64 rekordos korlátot és determinisztikus kilakoltatást használnak. A beállítások érvényesített szinkronizált parancsok; a kockázati mezők nélküli régi beállítások megkapják a dokumentált alapértelmezett értékeket.

A megosztott feltárási időzítő másodpercenként egyszer frissíti a látható fenyegetés-pillanatképeket. A natív térbeli lekérdezések 192 métert fednek le az aktív felfedezők körül; a tényleges láthatóságnak meg kell előznie minden ellenséges komponens olvasását. Az ellenség tulajdonjoga, állapota, támogatott károsító támadások, natív támadáskompatibilitás, hatótávolság és lábnyomok domainenként legfeljebb 64 kört határoznak meg. Ne kérdezzen le rejtett támadói pozíciókat, és ne kövessen elködösített ellenségeket. A kockázati pillanatképeknek és a memóriának túl kell élnie a sorozatosítást.

A tiszta kör- és szakasztesztek minden osztagtag által javasolt egyenes folyosót igazolják. Kifelé menekülés megengedett, ha már egy körön belül van; a nem biztonságos úticélok továbbra is kizártak. Egy kitett osztag választhat egy feltárt köztes menekülési pontot anélkül, hogy határra lenne szüksége. A blokkolt osztagok megtartják az automatizálást, és másodpercenként egyszer próbálkoznak újra. A kincsek kiválasztásának, az aktív gyűjtésnek és az újracsoportosításnak ugyanazt az útvonal-ellenőrzést kell használnia, miközben megőrzi a kézi, gyógyító és natív kijátszási prioritást. A natív útkeresés az akadályok körül görbülhet; ez inkább útpont szűrés, mint csereútkereső.

A `tests/risk.test.cjs` lefedi a láthatósági határokat, a tulajdonjogot, a támadásokkal való kompatibilitást, a lábnyomokat, az útvonalkeresztezéseket, a menekülést, a várakozást, a lejáratot, az állapotkorlátokat, a sorozatosítást és a kincsek megszakítását. A `tests/risk-probe.js` a `random/mainland`-n fut, elszigetelt 0 A.D. 0.28.0 profilban. Két lovasságot és egy tényleges ellenséges védelmi tornyot használ, ellenőrzi a natív észlelést, a biztonságos osztag célpontjait vagy a várakozást, a memória sérülését, a lejáratot és a részleges kézi törlést. Soha ne szállítson szondákat.

## Kiegészítő útvonalszerződések

A `mod/simulation/components/zz_local_scout_coordination.js` átmeneti tartományonkénti útvonalbeállításokat épít fel más tulajdonban lévő osztagok aktív határ menti úticéljaiból és jelenlegi pozícióiból. A gyógyító, kitérő, átcsoportosító, kincses, blokkolt, érvénytelen és külföldi tagok nem tarthatnak igényt élő határra. A pontos rendeltetési hely foglalásait a rendszer egymástól függetlenül számítja a szárazföldre és a vízre. A duplikált foglalásokat nem szabad elveszíteni, amikor egy osztag újratervez.

A megosztott feltárási időzítő másodpercenként egyszer mintát vesz a tényleges felderítési pozíciókból csoportspecifikus 48 méteres cellákba. A játékos állapota legfeljebb 256 sima lefedettségi rekordot, determinisztikus lejáratot és kilakoltatást, valamint a következő mintaidőt tartalmaz. Mentett állapot megőrzése; a koordinációs mezők nélküli régi beállítások a dokumentált alapértékeket használják. A koordináció letiltása törli a lefedettséget és a mintahatáridőt.

A határtervező csak a láthatóság, a terep, a tulajdonjog, az útlezárás és a kockázati ellenőrzések után alkalmazza a koordinációt. Az élő cél- és útvonalnyomás erősebb, mint a legutóbbi lefedettség nyomása. Az egyenes folyosókat az első 32 méter levágása után hasonlítják össze. A preferenciák soha nem teszik alkalmatlanná az egyetlen biztonságos jelöltet. A menekülési útvonalak elkerülik a koordinációt. Csak az új úti célokhoz számolja újra a beállításokat, extra időzítők bevezetése vagy az aktív mozgás felülbírálása nélkül.

A `tests/coordination.test.cjs` lefedi az elválasztást, a keresztező folyosókat, a tulajdonjogot, a domain elkülönítését, a megfigyelt lefedettséget, a lejáratot, a sorozatosítást, a korlátozott állapotot, a szüneteltetett követeléseket, a kézi törlést, a korlátozott alternatívákat és a letiltott beállításokat. A `tests/coordination-probe.js` a `scenarios/treasure_islands`-n fut, elszigetelt 0 A.D. 0.28.0 profilban. Két szárazföldi és két haditengerészeti osztagot indít, ellenőrzi a különböző csoportok állapotát, az elkülönített célterületeket, a feltárás előrehaladását, a lefedettséget és a kézi követelés-felszabadítást. Soha ne szállítson szondákat.

<!-- documentation-tooling:start -->

## Dokumentációs tervezés

A dokumentációs vizualizációk és a lefordított READMEs a területi beállításjegyzékből, a lokalizált másolatból és a Wiki tartalomból jön létre. A források szerkesztése után futtassa a dokumentáció-generátort; az érvényesítés elutasítja az elavult kimenetet. Tekintse át az összes nyelvet, amikor módosítja a kártya szövegét vagy a navigációt.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
