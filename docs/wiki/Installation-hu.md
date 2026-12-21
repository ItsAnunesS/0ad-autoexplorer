[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation) | [Magyar](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-hu) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation)

> Kezdeti automatizált fordítás. Továbbra is szükség van a folyékony beszélők véleményére.

# Telepítés

Használja a **0 A.D. 0.28.0**-t. Pontosan ezt a játékfüggőséget rögzíti; ne módosítsa a függőséget a kompatibilitási ellenőrzések megkerüléséhez.

1. Töltse le a `.pyromod` csomagot a [legújabb kiadás](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) oldaláról.
2. Nyissa meg a 0 A.D. segítségével a csomag telepítéséhez.
3. A modkezelőben engedélyezze a **0 A.D. Empires Ascendant**, majd a **Auto Explorer** beállítást.
4. Mentse el a konfigurációt, és indítsa újra a játékot.
5. Indítson egyjátékos meccset, válassza ki a lovasságot, és keresse meg a **AUTO** parancsot. A címke és az eszköztipp a játék nyelvét követi.

## Kézi telepítés

Bontsa ki a csomagot a `local-autoscout` fájlba a felhasználói mod könyvtárában. Ennek a mappának közvetlenül tartalmaznia kell a `mod.json`-t, további beágyazott mappa nélkül.

| Platform | Tipikus címtár |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Az egyéni XDG útvonalak és a hordozható telepítések eltérőek lehetnek. Ne másoljon fájlokat a játék rendszertelepítésébe. Mentse el a mérkőzést, és zárja be a játékot, mielőtt lecserélne egy telepített modot.

A mod letiltásához törölje a Auto Explorer jelet a modkezelőben, majd mentse el, majd indítsa újra. A moddal létrehozott mentéseket és visszajátszásokat egy kompatibilis verzió engedélyezésével kell megnyitni.

Következő: [Használat](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu) vagy [Automatikus frissítések](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-hu).
