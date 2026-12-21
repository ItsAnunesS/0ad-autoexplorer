<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

> Kezdeti automatizált fordítás. Továbbra is szükség van a folyékony beszélők véleményére.

# Hibaelhárítás

## Hiányzik a AUTO gomb

Ellenőrizze, hogy a Auto Explorer engedélyezve van-e az alapjáték után, indítsa újra, és válassza ki a saját lovasságot. A lovas kereskedők és a nem lovas katonák nem tartoznak ide. A vegyes kijelölések megjelenítik a parancsot, ha megfelelő lovasság van jelen. A jelvényt lefordíthatják a játék nyelvére.

## Nem kompatibilis vagy hiányzik a mod

Használja a 0 A.D. 0.28.0-t. Engedélyezze együtt az alapjátékot és a Auto Explorer-t. Kézi telepítés esetén ellenőrizze, hogy a `local-autoscout/mod.json` létezik-e közvetlenül a felhasználói mod könyvtárában. Töltse le a megfelelő kiadást a függőségi metaadatok módosítása helyett.

## A felderítő szünetet tart vagy megáll

Egy osztag várhat az átcsoportosításra, egy blokkolt tagra vagy egy útvonalra. A kézi parancs törli a feltárást a címzettek számára. A teljes feltárás vagy az elérhető célpontok hiánya megállíthatja. A víz és az elszigetelt területek nem járnak be. A várható viselkedésért lásd a [Használat](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu) részt.

Ha a felfedezés ismételten leáll a hozzáférhető feltáratlan terület és a kézi parancsok hiánya ellenére, jelentse a térképet, a játékot és a mod verziót, a kiválasztott egységeket, a reprodukálási lépéseket és a vonatkozó naplókat. Ne feltételezze, hogy minden megállásnak ugyanaz az oka.

## Az Updater kihagy egy kiadást

Mentés után zárd be a játékot, majd futtasd a `--check` vagy a `--update` fájlt. Ellenőrizze a csatlakozást és a játékkompatibilitást. A 0.2.0-s verziójú gazdagépfrissítőt manuálisan újra kell telepíteni, mielőtt elfogadná a fordítási katalógusokat. A sikertelen frissítések megőrzik a telepített modot. Lásd: [Automatikus frissítések](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-hu).

## Egérpozíció vagy grafikai problémák

Ez a mod nem konfigurálja a kijelző méretezését, az ablakmódot, az illesztőprogramokat vagy a GPU kiválasztását. Ezek a problémák külön játék- és asztali diagnosztikát igényelnek. Jelentse a platformot, a játék verzióját, a megjelenítési módot, a felbontást, a méretezést, valamint azt, hogy a probléma a Auto Explorer letiltása esetén is előfordul-e. Ne cserélje le a grafikus beállításokat mod hibaelhárítási parancsikonként.

## Naplók és támogatás

A szabványos Linux Flatpak profilon a rönkök általában `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` alatt vannak. Az egyéni útvonalak eltérőek lehetnek. Megosztás előtt tekintse át a naplókat, és távolítsa el a személyes adatokat. A reprodukálható jelentésekhez használja a [probléma sablonokat](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose).
