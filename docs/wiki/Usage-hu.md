<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg?v=3872ac275067" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg?v=3d9412dd4422" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg?v=25e18372c64f" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg?v=1b3cba49489a" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg?v=27176cfe01f7" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

# Használat

## Egy felderítő

Válasszon ki egy saját lovassági egységet vagy felderítőhajót, és kattintson a **AUTO** elemre. Az eszköztipp **Automatikus felderítés**. A lovasság feltárja a földet; A cserkészhajók a vizet fedezik fel. Egyéb hajóosztályok kizárva. A felderítők passzív álláspontot használnak, és a felfedezés leállításakor visszaállítják korábbi álláspontjukat.

## Egy osztag

Válasszon ki több alkalmas egységet, és kattintson egyszer a **AUTO** elemre. Az eszköztipp **Automatikus felderítés csapatként**. Egy aktiválás egy lovas osztagot és egy külön tengeri osztagot hoz létre, ha mindkét típust kiválasztja. Mindegyik osztag megosztja a saját úti célját, újra csoportosul, ha széles körben elkülönül, és várja a tagjait.

A lovasság a játék zárt oszlopos formációját használja. A hajók nem használhatnak szárazföldi alakulatokat, ezért a haditengerészeti osztagok natív hajócsoportokat használnak a közös célpontok felé. A külön aktiválások független osztagokat hoznak létre. Gyalogság, civilek, lovas kereskedők, halászhajók, kereskedelmi hajók, egyéb hadihajók és külföldi egységek megtartják meglévő feladataikat.

## Leállítás vagy átirányítás

Kattintson ismét a **AUTO** elemre, amikor a kiválasztott jogosult egységek már felfedezik. Az eszköztipp **Automatikus felderítés leállítása** lesz. A normál kézi parancsok a címzettek feltérképezését is megszakítják. Az egyik tag parancsnoklása az osztag többi részét és a többi osztagot aktívan hagyja.

## Korlátok

A mod soha nem tár fel rejtett terepet, és nem olvassa be a rejtett vízmélységeket vagy az ellenség tulajdonjogát. A haditengerészeti célpontoknak legalább egy méter vízre van szükségük, és a hajók mozgási távolságának megfelelő, már feltárt sávra. Tengerek, hozzáférhető folyók és tavak minősülnek; ez egy vízszűrő, nem egy sósvíz-érzékelő. A hajók soha nem fedezik fel a szárazföldet, a lovasság pedig soha nem kutatja a vizet.

A natív útkeresés kezeli a partvonalakat, az akadályokat és a kapcsolódó útvonalakat. Az elérhetetlen célállomásokat ideiglenesen blokkolja, és másik célpontot próbál ki. A mod nem száll be, nem rak ki, nem horgászik vagy kereskedik automatikusan, nem garantálja a teljes lefedettséget, és nem garantálja a felderítő túlélését. Egy cserkészhajó már szállíthat utasokat; a feltárás nem változtat rajtuk.

Ha a felderítő váratlanul leáll, lásd a [Hibaelhárítás](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-hu) részt.
