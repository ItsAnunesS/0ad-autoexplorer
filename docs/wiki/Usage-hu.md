<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

> Kezdeti automatizált fordítás. Továbbra is szükség van a folyékony beszélők véleményére.

# Használat

## Egy felderítő

Válasszon ki egy saját lovassági egységet, és kattintson a **AUTO** elemre. Az eszköztipp **Automatikus felderítés**. Az egység az ismert terep határain kutat hozzáférhető földet, és passzív álláspontot alkalmaz. A feltárás leállításakor visszaáll korábbi helyzete.

## Egy osztag

Válasszon ki több saját lovassági egységet, és kattintson egyszer a **AUTO** elemre. Az eszköztipp **Automatikus felderítés csapatként**. Megosztják a célokat, és a játék zárt oszlopos formációját használják. A szélesen elkülönülő tagok összegyűlnek, mielőtt folytatnák, és az osztag várja tagjait.

A külön aktiválások külön osztagokat hoznak létre. A vegyes kiválasztás csak a jogosult lovasságot érinti. Gyalogságot, civileket, kereskedőket és külföldi egységeket nem küldenek felfedezésre.

## Leállítás vagy átirányítás

Kattintson ismét a **AUTO** elemre, amikor a kiválasztott lovasság már felfedezi. Az eszköztipp **Automatikus felderítés leállítása** lesz. A normál kézi parancsok a címzettek automatikus feltárását is törlik. Egy tag parancsnoklása nem törli az osztag többi tagját.

## Korlátok

A mod nem tár fel feltáratlan terepeket, nem vizsgálja meg a rejtett ellenségeket, és nem garantálja a felderítő túlélését. Elkerüli az ismert ellenséges területet, ideiglenes útválasztási kudarcok után megpróbál egy másik célpontot, és megáll, ha nem marad megfelelő kutatási cél. Nem száll be egységekre és nem lép át vízen.

Ha egy felderítő váratlanul leáll, lásd a [Hibaelhárítás](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-hu) részt.
