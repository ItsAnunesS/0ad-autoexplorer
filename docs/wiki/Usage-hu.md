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

## Automatikus helyreállítás

Nyissa meg a natív játékbeállításokat, és válassza az AutoExplorer kategóriát. A helyreállítás alapértelmezés szerint engedélyezve van a tulajdonban lévő gyógyítható csapatok és falusiak számára, beleértve a nem felfedező egységeket is. 30%-os vagy az alatti állapotnál az egység a legközelebbi kompatibilis saját gyógyító felé fut, és a gyógyulási tartományon belül vár. A gyógyító megtartja szokásos viselkedését; a mod soha nem lop el egy szövetséges gyógyítót, és nem helyettesíti a healer kézi parancsait.

85%-os életerőnél az egység folytatja a mentett parancssort, például gyülekezés, építés, mozgás vagy harc. Ehelyett egy felfedező újra csatlakozik az eredeti osztaghoz. Módosítsa mindkét százalékot, vagy tiltsa le a helyreállítást a lehetőségek között. A folytatási határnak meg kell haladnia a visszavonulási határt; az érvénytelen kombinációk 30%-ot és 85%-ot használnak.

Károsodás esetén gyógyító nélkül az egység megtartja aktuális parancsait. Ha gyógyítója a visszavonulás megkezdése után eltűnik, mást keres; Ha egyik sem marad, akkor megvárja, amíg elérhető lesz, vagy kézi parancsot ad. A kézi parancs megszakítja a helyreállítást, és tíz másodpercig elsőbbséget élvez. A helyreállítás a káreseményekre és a funkció engedélyezésére reagál; nem vizsgálja folyamatosan a tétlen hadseregeket. A natív útkeresés továbbra is meghatározza, hogy a gyógyító elérhető-e. A felépülés nem garantálja a túlélést.

## Felfedezési módok és állapot

A mód gomb a teljes kiválasztott aktív osztagot végigpörgeti ezeken a módokon. Egy osztagtag kiválasztása megváltoztatja az osztagot; külön szárazföldi és tengeri osztagok külön maradnak. Az opciós kategória az új osztagok alapértelmezett értékét adja meg.

| mód | Útválasztási preferencia |
| --- | --- |
| Kiegyensúlyozott | közeli határok, amelyeket a környező feltáratlan tér súlyoz. |
| A közelben | a legközelebbi ismert határ, hogy először lefedje a környező területet. |
| Távolsági | távolabbi ismert határok, hogy hamarabb kiterjesszék a cserkészetet. |

A módok megváltoztatják az úti cél preferenciáját, nem pedig a mozgási sebességet, a láthatóságot vagy a domborzati alkalmasságot. A lovasság továbbra is a szárazföldön marad, a cserkészhajók pedig a vízen. A AUTO eszköztipp a feltárásról, az átcsoportosításról, a veszély elkerüléséről, a másik útvonalra való várakozásról vagy az elérhető határ hiányáról számol be. A gyógyító ikon a visszavonulásról, az egészség helyreállításáról vagy a gyógyítóra várásról számol be a kiválasztott gyógyuló egységeknél.

## Felfedezési megjegyzések

Az aktív felfedezők bejelenthetik ételt, halat, fát, követ, fémet és látható ellenséges civil központokat a helyi csevegésben, térképkoordinátákkal. Tiltsa le ezeket a figyelmeztetéseket az AutoExplorer beállításainál. Csak a felfedező víziójában jelenleg látható entitások jogosultak; a ködös és rejtett entitásokat nem vizsgálják. Az értesítések a játékosra vonatkoznak, nem az ellenfélnek küldött üzenetek.

Az első vizsgálat meghatározza az alapvonalat. A további szkennelések két szimulációs másodpercenként futnak, 128 méteres rácscellákon belül egyesítik az azonos típusú erőforrásokat, rangsorolják az ellenséges központokat, és tizenöt másodpercenként legfeljebb egy értesítést adnak ki. A lehűlés alatti felfedezéseket késleltetett árvíz nélkül egyesítik. A rekord korlátja játékosonként 1024 terület. A megjegyzések az aktív felfedezők első megfigyelését jelentik, nem feltétlenül olyan erőforrást, amelyet a játékos még soha nem látott.

## Kincsgyűjtemény

Az aktív felfedezők automatikusan összegyűjtik a közelben látható kincseket, beleértve a forrásládákat, az úszó rakományokat és a gyűjthető hajóroncsokat. Ez alapértelmezés szerint engedélyezve van, és letiltható az AutoExplorer beállításaiban. Az objektumoknak rendelkezniük kell a natív kincs komponenssel; dekoratív roncsok, bányák, erdők és szokásos gyűjthető erőforrások nem minősülnek.

Egy jogosult tag gyűjt, míg az osztag többi tagja vár. A legközelebbi elérhető kincs és gyűjtő együtt kerül kiválasztásra, determinisztikus entitásazonosító kapcsolatokkal. A lovassági és haditengerészeti osztagok külön célpontokat és tartalékkincseket tartanak, hogy ne küldjenek több saját osztagot ugyanarra a jutalomra. A gyűjtemény a játék natív képességét, idejét és jutalmát használja. A mod közvetlenül nem hoz létre erőforrásokat.

Csak olyan semleges vagy saját kincsek minősülnek, amelyek jelenleg a felfedező látókörében, legfeljebb 64 méterrel láthatók. Az ellenséges terület kizárva. A natív mozgási elérhetőség lehetővé teszi, hogy a lovasság a szárazföldön, a hajók pedig hajózható vízen maradjanak, beleértve a nagy roncs széléről való gyűjtést is, amikor elérhető. A láthatóságot a cél metaadatok előtt ellenőrzik. Az AUTO eszköztipp a gyűjtés állapotát mutatja.

Begyűjtés, elvitt vagy eltűnt célpont, illetve törlés után az osztag folytatja a felderítést, és szükség esetén újracsoportosul. A kézi parancsok, a gyógyító helyreállítása és a natív kijátszás elsőbbséget élveznek. A gyűjtés letiltása leállítja az aktív kitérőket. A keresések szimulációs másodpercenként egyszer futnak le aktív csapatonként a meglévő felfedezési időzítő használatával. Az elakadt kerülőutat tíz másodperces előrehaladás vagy összességében harminc másodperc után hagyják fel; a sikertelen célpontok hatvan másodpercet várnak az újrapróbálkozás előtt, osztagonként legfeljebb 128 újrapróbálkozási lehetőséggel.

## Veszély memória és látható fenyegetések

Nyissa meg az AutoExplorer beállításait a két független biztosíték konfigurálásához. Alapértelmezés szerint mindkettő engedélyezve van. A sérülésmemória rögzíti, ahol egy aktív felfedező megsérült, még akkor is, ha a támadót elrejtették; soha nem találja meg a támadót. A szárazföldi és a vízi emlékek különállóak. Az új sérülések felfrissítik a területet. A memória letiltása törli a rekordokat.

| Beállítás | Alapértelmezett | Engedélyezett értékek |
| --- | --- | --- |
| Sérülési memória időtartama | 120 másodperc | 15-600 másodperc |
| Sérülési terület sugara | 48 méter | 16-128 méter |
| Extra ellenséges támadási távolság | 24 méter | 8-64 méter |

A látható kockázatértékelés figyelembe veszi azokat az ellenséges egységeket és fegyveres szerkezeteket, amelyek károsíthatják a felfedezőt, beleértve az egyes katonákat, csoportokat, tornyokat és erődöket. A csak elfogási és csak vágási képességek nem számítanak. Az elkerülési sugár magában foglalja a fegyverek hatótávolságát, az egységek és szerkezetek méretét, valamint a konfigurált margót. A mozgó vagy újonnan rejtett fenyegetéseket minden szimulációs másodpercben újraértékelik; a rejtett ellenséges pozíciókat soha nem követik.

A felfedezők elutasítják az úticélokat és az egyenes útpontszakaszokat, amelyek veszélyes köröket kereszteznek. Ha már látható, az osztag először keres egy kifelé vezető utat a felfedezett terepre. Ha nem áll rendelkezésre ismert biztonságos útvonal, az AUTO eszköztipp azt jelzi, hogy biztonságosabb útvonalra vár. A feltárás engedélyezve marad, és másodpercenként egyszer újrapróbálkozik, amikor a fenyegetések mozognak vagy a memóriák lejárnak. A kincses kitérők és az átcsoportosítások ugyanazokat a kockázati ellenőrzéseket használják.

A kézi parancsok és a gyógyító helyreállítás megtartják az elsőbbséget és a natív mozgási viselkedésüket. A biztosítékok a feltárásra vonatkoznak, nem pedig a manuálisan adott parancsokra vagy a gyógyító visszavonulási útvonalára. Módosítsa a küszöbértékeket, vagy kapcsolja ki valamelyik biztosítékot, ha egy keskeny átjáró blokkolva marad. A memória időtartamának módosítása hatással van az új kárrekordokra; a sugár a meglévő rekordokra is vonatkozik.

A kockázatellenőrzések az aktív felfedezők 192 méteres körzetében jelenleg látható ellenségeket, mozgási tartományonként legfeljebb 64 fenyegetett területet és játékosonként legfeljebb 64 emlékezett sebzési területet használnak. A kárhelyek 32 méteres cellákban vannak összevonva. Az ellenőrzések konzervatív heurisztikák az útpontok kiválasztásához. A natív útkeresés továbbra is kezeli a terepet és az akadályokat, és kanyaríthatja az útvonalat; ezek az ellenőrzések nem garantálják a túlélést, és nem jósolnak előre láthatatlan erősítést.

## Kiegészítő csapatútvonalak

Kezdje el a felfedezést minden egyes koordinálni kívánt osztagnál külön. Az együtt aktivált egységek mozgástartományonként egy osztag marad. A különböző szárazföldi osztagok különböző területeket részesítenek előnyben; a haditengerészeti osztagok egymástól függetlenül koordinálják a többi haditengerészeti osztagot. A funkció alapértelmezés szerint engedélyezve van az AutoExplorer beállításainál.

| Beállítás | Alapértelmezett | Engedélyezett értékek |
| --- | --- | --- |
| A kívánt feltárási elkülönítés | 96 méter | 48-240 méter |
| Legutóbbi lefedettség memória | 90 másodperc | 15-300 másodperc |

Az új célpontok előnyben részesítik a más osztagok céljaitól távol eső területeket és az egyenes útvonalak folyosóit. A többi osztag által meglátogatott legutóbbi pozíciók kisebb elkerülési preferenciát kapnak. Egy osztag nem bünteti a saját nyomát. Minden tervezett folyosó első 32 métere nem szerepel a folyosók összehasonlításában, így a csoportok elhagyhatják ugyanazt a bázist. A gólok továbbra is befolyásolják a terület kiválasztását.

Ezek inkább preferenciák, semmint kizárólagos területek. Ha csak egy biztonságos határ vagy szűk átjáró áll rendelkezésre, az osztagok megállás helyett megoszthatják azt. A meglévő útválasztási módok továbbra is érvényesek. A koordináció nem oszt fel egy osztagot, nem egyesít osztagokat, nem tár fel rejtett terepeket, és nem garantálja az átfedés nullaságát. A natív útkeresés képes megkerülni az akadályokat, és megosztott átjárókat használhat.

A veszélyellenőrzés, a natív kijátszás, a gyógyító helyreállítása és a kézi parancsok továbbra is prioritást élveznek. A szabadon álló osztagok figyelmen kívül hagyják a koordinációt menekülés közben. Azok az osztagok, amelyek a gyógyulás, az átcsoportosítás, a veszély vagy a kincsgyűjtés miatt szünetelnek, elengedik élő határigényeiket; a közelmúltban megfigyelt lefedettség a lejáratig megmarad. A kincsek tulajdonjoga és a gyűjtemény fenntartása megtartja meglévő viselkedését.

Tiltsa le a kiegészítő útvonalakat a terület- és folyosópreferenciák eltávolításához és a lefedettségi memória törléséhez. Marad a régebbi pontos úti cél elkerülése. A változások a következő úti cél megtervezésekor érvényesek, anélkül, hogy folyamatosan megzavarnák a mozgó osztagokat. A lefedettség időtartamának változásai az új vagy frissített mintákat érintik. Az elválasztás módosításai hatással vannak a következő úti cél kiválasztására.

A lefedettség szimulációs másodpercenként egyszer mintát vesz a tényleges felfedezői pozíciókból a 48 méteres cellákban, játékosonként legfeljebb 256 rekorddal, és minden rekordban külön csoportazonosítóval. A lejárt rekordok automatikusan eltűnnek. A lefedettségi memória a megfigyelt pozíciókat rögzíti, nem a meglátogatott célpontokat. A koordináció soha nem olvassa be az ellenség metaadatait vagy rejtett terepet.
