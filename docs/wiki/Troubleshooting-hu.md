<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg?v=3872ac275067" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg?v=3d9412dd4422" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg?v=25e18372c64f" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg?v=1b3cba49489a" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg?v=27176cfe01f7" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

# Hibaelhárítás

## Hiányzik a AUTO gomb

Ellenőrizze, hogy a Auto Explorer engedélyezve van-e az alapjáték után, indítsa újra, és válassza ki a saját lovasságot vagy egy felderítőhajót. Egyéb hajók, lovas kereskedők és nem lovassági szárazföldi egységek nem tartoznak ide. A vegyes kijelölések megjelenítik a parancsot, ha megfelelő felderítők vannak jelen. A jelvényt lefordíthatják a játék nyelvére.

## Nem kompatibilis vagy hiányzik a mod

Használja a 0 A.D. 0.28.0-t. Engedélyezze az alapjátékot és a Auto Explorer együttest. Kézi telepítés esetén ellenőrizze, hogy a `local-autoscout/mod.json` létezik-e közvetlenül a felhasználói mod könyvtárában. Töltse le a megfelelő kiadást a függőségi metaadatok módosítása helyett.

## A felderítő szünetet tart vagy megáll

Egy osztag várhat az átcsoportosításra, egy blokkolt tagra vagy egy útvonalra. A kézi rendelés törli a feltárást a címzettek számára. A teljes feltárás vagy az elérhető célpontok hiánya megállíthatja. A lovasság nem tud átkelni a vízen. A felderítőhajóknak kellően mély vízre van szükségük, feltárt határral a célpontjaik közelében, és nem tudnak átkelni a szárazföldön szétválasztott tengerek vagy tavak között. Egy haditengerészeti osztag is várhat egy lassabb tagra. A várható viselkedésért lásd a [Használat](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-hu) részt.

Ha a felfedezés ismételten leáll a hozzáférhető feltáratlan terület és a kézi parancsok hiánya ellenére, jelentse a térképet, a játékot és a mod verziót, a kiválasztott egységeket, a reprodukálási lépéseket és a vonatkozó naplókat. Ne feltételezze, hogy minden megállásnak ugyanaz az oka.

## Az Updater kihagy egy kiadást

Mentés után zárd be a játékot, majd futtasd a `--check` vagy `--update` fájlt. Ellenőrizze a csatlakozást és a játékkompatibilitást. A 0.2.0-s verziójú gazdagépfrissítőt manuálisan újra kell telepíteni, mielőtt elfogadná a fordítási katalógusokat. A sikertelen frissítések megőrzik a telepített modot. Lásd: [Automatikus frissítések](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-hu).

## Egérpozíció vagy grafikai problémák

Ez a mod nem konfigurálja a kijelző méretezését, az ablakmódot, az illesztőprogramokat vagy a GPU kiválasztását. Ezek a problémák külön játék- és asztali diagnosztikát igényelnek. Jelentse a platformot, a játék verzióját, a megjelenítési módot, a felbontást, a méretezést, és azt, hogy a probléma a Auto Explorer letiltása esetén is előfordul-e. Ne cserélje le a grafikus beállításokat mod hibaelhárítási parancsikonként.

## Naplók és támogatás

A szabványos Linux Flatpak profilon a naplók általában a `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` alatt találhatók. Az egyéni útvonalak eltérőek lehetnek. Megosztás előtt tekintse át a naplókat, és távolítsa el a személyes adatokat. A reprodukálható jelentésekhez használja a [probléma sablonokat](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose).

## A sebesült egység nem vonul vissza, és nem folytatja tevékenységét

Ellenőrizze az AutoExplorer beállításait, az egészségügyi küszöbértékeket, és azt, hogy egy saját gyógyító meg tudja-e gyógyítani az egységet. A kézi parancsok tíz másodpercre elnyomják a visszavonulást. A felépülés nem kezdődik el kompatibilis gyógyító nélkül. Natív futást és útkeresést használ, így egy elérhetetlen vagy elfoglalt gyógyító késleltetheti a gyógyulást. Ha a gyógyulás során minden gyógyító eltűnik, az egység vár; adjon ki parancsot az irányítás azonnali átvételére. A mentett munka csak a konfigurált helyreállítási küszöb után folytatódik. A helyreállítás letiltása folytatja a mentett feladatokat.

## Túl sok észrevétel vagy váratlan felfedezési útvonal

Tiltsa le a felderítési értesítéseket, vagy válasszon másik alapértelmezett módot az AutoExplorer beállításainál. A mód parancs együtt váltja az aktív osztagot; elemleírása mutatja az aktuális beállításokat. A távolsági útvonalak a távolabbi ismert határokat részesítik előnyben, és nem léphetnek át tiltott terepen, és nem tárhatnak fel rejtett információkat.

## A ládát vagy a roncsot nem gyűjtik össze

Engedélyezze az automatikus kincsgyűjtést az AutoExplorer beállításaiban, és aktiválja a felfedezést. Csak a tényleges őshonos kincsek minősülnek; díszhajóroncs vagy közönséges nyersanyaglelet így nem gyűjthető. A célpontnak jelenleg láthatónak, semlegesnek vagy birtokoltnak kell lennie, a keresési sugáron belül, az ellenséges területen kívül, és elérhetőnek kell lennie a felfedező natív mozgásosztálya számára. A vízen átívelő ládához elérhető haditengerészeti gyűjtőre van szükség; lovasság nem kelhet át a tengeren.

Az egészségét helyreállító vagy a veszélyt elkerülő egység nem gyűjt. Egy másik saját osztag már lefoglalhatja a célpontot. Az elakadt útvonalak időtúllépése, és várjon hatvan másodpercet, mielőtt újra próbálkozna. Egy versenyző játékos először összegyűjtheti ugyanazt a kincset; a natív jutalomkezelés megakadályozza a duplikált jutalmakat.

## A felfedezők biztonságosabb útvonalra várnak

Ellenőrizze a közelben látható fegyveres ellenségeket vagy a közelmúltbeli felfedezői sérüléseket. Az osztag engedélyezve marad várakozás közben, és újra próbálkozik, ha egy fenyegetés elmozdul, elrejtőzik vagy egy emlékezett terület lejár. Egy ládát lehet elérni, de el lehet utasítani, mert az útvonala veszélyt jelent. A natív kézi parancsok mindig azonnal átveszik az irányítást.

Az AutoExplorer opciói egymástól függetlenül letiltják a sérülésmemóriát és a látható ellenséges elkerülést. A memória alapértelmezés szerint 120 másodperc és 48 méter; A látható ellenségek 24 méteres mozgásteret kapnak a fegyverek hatótávolságán túl, plusz lábnyomot. Csökkentse ezeket az értékeket szűk járatoknál, ha szükséges. A memória letiltása törli a rekordokat. A gyógyító felépülés elsőbbséget élvez, és ezek a feltárási biztosítékok nem irányítják át.

## Az osztagok továbbra is osztoznak egy útvonalon vagy területen

Hozzon létre külön feltárási aktiválásokat; az együtt aktivált egységek mozgástartományonként ugyanahhoz az osztaghoz tartoznak. A szárazföldi és vízi osztagok külön koordinálnak. Növelje a kívánt elválasztási vagy lefedettségi memóriát az AutoExplorer beállításaiban, ha erősebb területleválasztást szeretne.

A funkció a kiegészítő úti célokat és folyosókat részesíti előnyben exkluzív terület lefoglalása nélkül. A szűk átjárók, a korlátozott biztonságos határok, a natív útkeresés és a biztonsági menekülési útvonalak továbbra is átfedhetik egymást. A mozgó osztag frissített beállításokat alkalmaz a következő úti célnál. A szüneteltetett osztagok élő követeléseket engednek el, míg a már megfigyelt pozíciók a lefedettség memóriájában maradnak a lejáratig. A kiegészítő útvonalak letiltása törli a memóriát, és visszaállítja a korábbi útválasztási beállításokat.
