<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/hero.svg?v=d9c393cb58ed" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg?v=3d9412dd4422" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg?v=25e18372c64f" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg?v=1b3cba49489a" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg?v=27176cfe01f7" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Nyelvek">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/scout.svg?v=0b479505aea3" width="270" alt="Egy felderítő"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/squad.svg?v=475562aee7aa" width="270" alt="Mozogjanak együtt"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/control.svg?v=756dd23761b0" width="270" alt="Marad az irányítás"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

A Auto Explorer a **0 A.D. 0.28.0** lovasság és felderítőhajók automatikus felderítését teszi lehetővé. Küldj egy felderítőt, vagy válassz ki többet, hogy együtt fedezd fel őket. Ez a független közösségi mód az MIT licenccel rendelkezik.

## Kezdje itt

| Dokumentáció | Cél |
| --- | --- |
| [Telepítés](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-hu) | telepítse a modot, és engedélyezze a függőségeit. |
| [Használat](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu) | fedezze fel egyedül, használjon osztagokat, és folytassa a kézi vezérlést. |
| [Automatikus frissítések](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-hu) | opcionális Linux Flatpak indító integráció. |
| [Hibaelhárítás](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-hu) | hiányzó parancsok, inkompatibilis modok és megszakadt felfedezés. |
| [Lokalizáció](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-hu) | játékfordítások és lefordított Wiki-oldalak. |
| [Fejlesztés](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu) | architektúra, tesztelés, hozzájárulások és kiadások. |

## Támogatott viselkedés

Csak a saját lovasság és a `Ship` és `ScoutShip` osztályú hajók fedezhetik fel. A lovas kereskedők, halászhajók, kereskedelmi hajók, egyéb hadihajók és külföldi egységek nem tartoznak ide. A vegyes kiválasztások külön szárazföldi és haditengerészeti osztagokat hoznak létre, és nem jogosult egységeket hagynak a meglévő feladataiknál. A kézi parancsok csak a címzettjeik számára szakítják meg a felfedezést.

A szárazföldi osztagok a játék zárt oszlopos formációját használják. A haditengerészeti osztagok a bennszülött hajómozgások révén megosztják az úti célokat, és várnak, vagy újra csoportosulnak, hogy együtt maradjanak. A felderítők követik a már feltárt terephatárokat anélkül, hogy rejtett információkat fednének fel. A hajók legalább egy méter mély vizet céloznak meg feltárt partvonallal, beleértve a hozzáférhető tengereket, folyókat és tavakat. A natív útkeresés kezeli az útvonalakat és az akadályokat; a blokkolt célállomásokat újra megpróbálja. A saját gyógyítható csapatok és a falusiak automatikusan visszavonulhatnak a legközelebbi kompatibilis saját gyógyítóhoz 30%-os életerővel, és 85%-nál folytathatják korábbi feladataikat. Mind a korlátok, mind a szolgáltatás konfigurálható. A felfedezők a felépülés alatt szüneteltetik a felfedezést, majd újra csatlakoznak a csapatukhoz. Három útválasztási mód, a kiválasztási állapot és a látható felderítési megjegyzések segítik a felderítés kezelését. A többjátékos érvényesítetlen marad, és megfelelő modokra van szükség.

Az automatikus kincsgyűjtés engedélyezve van az aktív felfedezők számára. Az osztag tagja összegyűjti a közelben látható ládákat, rakományokat és hajóroncs-kincseket, amelyeket a bennszülött mozgás elérhet, majd újra csatlakozik a felfedezéshez. A gyűjtés letiltása az AutoExplorer beállításaiban. A dekoratív roncsok és a közönséges nyersanyaglerakódások nem kincsek.

A sérülésmemória és a látható ellenséges kockázat felmérése segít a felfedezőknek elkerülni a veszélyes területeket és a kincses kitérőket. Mindkettő konfigurálható az AutoExplorer beállításaiban. Ha nincs ismert biztonságos úti cél, az osztag vár, és újra próbálkozik, ahelyett, hogy befejezné a felfedezést.

A kiegészítő útvonalak segítenek a külön osztagoknak különböző területeket lefedni. A szárazföldi és vízi osztagok egymástól függetlenül koordinálják jelenlegi úti céljaikat, útvonali folyosóikat és a közelmúltban megfigyelt mozgásokat. A koordináció alapértelmezés szerint engedélyezve van, konfigurálható elválasztási és lefedettségi memóriával; a szűk átjárók és a korlátozott biztonságos határok továbbra is megoszthatók.

## Dokumentációs nyelvek

Az angol az alapértelmezett és kanonikus dokumentáció. A nyelvválasztó ugyanazt a hét dokumentációs témát kínálja az amerikai angol nyelven, és a mod által támogatott mind a 27 fordítási területet, beleértve a brit angolt is. A Wiki-kiadások a `docs/wiki-locales.json` nyelvterület-listát használják, összevetve a tényleges modkatalógusokkal. Az oldalak nem váltanak automatikusan a GitHub vagy a játék nyelve alapján.

Az új lefordított kiadások automatikus fordítással készültek, és folyékonyan beszélőknek ellenőrizniük kell. A lefedettség és a navigáció ellenőrzése nem bizonyítja a nyelvi pontosságot.

[Kiadások](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Forráskód](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Hiba bejelentése](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
