<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg?v=3872ac275067" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg?v=3d9412dd4422" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg?v=25e18372c64f" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg?v=1b3cba49489a" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg?v=27176cfe01f7" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

> Kezdeti automatizált fordítás. Továbbra is szükség van a folyékony beszélők véleményére.

# Lokalizálás

## A játékban

A futásidejű parancsszöveg a `translateWithContext("Auto Explorer", "Complete English message")` kódot használja. A játék kiválasztja az aktív területet, és megadja az angol tartalékot. Az egyéni, az osztag és a stop akciók különálló, teljes üzenetek; A lefordított töredékeket nem szabad nyelvtani mondatok összeillesztése céljából összeilleszteni.

A `mod/l10n/` katalógusokat tartalmaz mind a 27 fordítási területhez, amelyeket a támogatott 0 A.D. 0.28.0 összeállításban szállítottak. Az amerikai angol a forrás. A kezdeti fordításokat folyékony beszélőknek kell felülvizsgálniuk. A mod neve és a metaadatok angol nyelvűek maradnak, mert a mod választó szó szerint megjeleníti a metaadatokat. A gazdagép frissítő CLI kimenete szintén angol marad.

A forrásüzenetek megváltoztatása után:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Az érvényesítés előtt frissítsen minden célnyelvi PO-fájlt. Az ellenőrzések elutasítják az elavult sablonokat, a hiányzó vagy elavult üzeneteket, az üres fordításokat, az ismétlődő bejegyzéseket és a homályos bejegyzéseket. A `msgfmt --check` további gettext szintaktikai ellenőrzést biztosít, ha elérhető. A natív GUI vizsgáló ellenőrzi a szótár tényleges betöltését és a visszaesést; nem bizonyítja a nyelvi minőséget.

## A Wikiben

Az angol oldalak utótag nélküli neveket használnak, belépési pontként `Home`. Minden más támogatott területi beállításhoz egy teljes oldalkészlet tartozik nyelvi utótaggal, például `Installation-pt-BR` és `Installation-ja`. A Wiki lefedi az amerikai angol nyelvet, valamint minden területet, és egy PO-katalógust tartalmaz `mod/l10n/` nyelven, beleértve a brit angolt is. A `docs/wiki-locales.json` anyanyelvi neveket és stabil oldalutótagokat rögzít. A megosztott oldalsáv először az angol témákat mutatja be, majd a nyelvi belépési pontokat.

Minden tartalmi oldal hivatkozik az angol nyelvű kiadására és a téma nyelvválasztójára a Nyelvek oldalon. Ez a választó közvetlenül ugyanarra a témára mutat minden nyelven. A GitHub külön oldalakat tárol; ez a projekt explicit navigációt biztosít az automatikus terület-felismerés helyett. A Wiki-fordítások Markdown néven vannak karbantartva, függetlenül a játék PO-üzenetének szövegétől, míg a támogatott területi beállításoknak meg kell egyeznie.

Módos nyelvi beállítás hozzáadásakor frissítse a Wiki területi beállításjegyzékét, fordítsa le mind a hét dokumentációs témakört, és frissítse az oldalnavigációt, a nyelvválasztót és az oldalsávot. A Wiki tesztek összehasonlítják a lefedettséget a tényleges modkatalógusokkal, ellenőrzik a célokat és a műszaki példákat, és elutasítják a hiányzó nyelvi kiadásokat. Oldal módosításakor frissítsen minden létező fordítást a közzététel előtt. A kezdeti automatizált fordításokat folyékony beszélőknek kell ellenőrizniük; az automatizált ellenőrzések a szerkezetet és a lefedettséget ellenőrzik, nem a jelentést vagy a terminológiát.

Forrás és közzétételi útmutató: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Helyreállítás, módok és felfedezések

A natív beállítások kategória, a feltárási állapot, a módcímkék, a helyreállítási állapot és a felderítési megjegyzések ugyanazokat a kontextus szerinti katalógusokat használják, mint a feltárási parancs. A megnevezett koordináta-helyőrzőket pontosan őrizze meg az értesítések fordításakor. A konfigurációs kulcsok, a hálózati parancsazonosítók és a szimulációs állapotkódok angol nyelvűek maradnak; ezek nem a felhasználó felé néző címkék.
