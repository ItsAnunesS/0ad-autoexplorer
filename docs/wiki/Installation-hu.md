<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg?v=3872ac275067" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg?v=3d9412dd4422" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg?v=25e18372c64f" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg?v=1b3cba49489a" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg?v=27176cfe01f7" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

# Telepítés

Használja a **0 A.D. 0.28.0**. Pontosan ezt a játékfüggőséget rögzíti; ne módosítsa a függőséget a kompatibilitási ellenőrzések megkerüléséhez.

1. Töltse le a `.pyromod` csomagot a [legfrissebb](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) verzióból.
2. Nyissa meg a 0 A.D. segítségével a csomag telepítéséhez.
3. A modkezelőben engedélyezze a **0 A.D. Empires Ascendant**, majd a **Auto Explorer** beállítást.
4. Mentse el a konfigurációt, és indítsa újra a játékot.
5. Indítson egyjátékos meccset, válasszon ki egy lovasságot vagy egy felderítőhajót, és keresse meg a **AUTO** parancsot. A címke és az eszköztipp a játék nyelvét követi.

A cserkészhajók elérhetők a dokkból a falu fázisában; konkrét nevük a civilizációtól függ. Más hajóosztályok nem kapnak automatikus felderítést.

## Kézi telepítés

Bontsa ki a csomagot a `local-autoscout` fájlba a felhasználói mod könyvtárában. Ennek a mappának közvetlenül kell tartalmaznia a `mod.json` elemet, további beágyazott mappa nélkül.

| Platform | Tipikus címtár |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Az egyéni XDG útvonalak és a hordozható telepítések eltérőek lehetnek. Ne másoljon fájlokat a játék rendszertelepítésébe. Mentse el a mérkőzést, és zárja be a játékot, mielőtt lecserélne egy telepített modot.

A mod letiltásához törölje a Auto Explorer kijelölését a modkezelőben, majd mentse, majd indítsa újra. A moddal létrehozott mentéseket és visszajátszásokat egy kompatibilis verzió engedélyezésével kell megnyitni.

Következő: [Használat](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu) vagy [Automatikus frissítések](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-hu).
