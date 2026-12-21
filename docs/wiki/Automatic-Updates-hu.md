<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/header.svg?v=3872ac275067" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/download.svg?v=3d9412dd4422" width="180" alt="Letöltés"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/guide.svg?v=25e18372c64f" width="180" alt="Olvassa el az útmutatót"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/issues.svg?v=1b3cba49489a" width="180" alt="Hiba bejelentése"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/hu/contribute.svg?v=27176cfe01f7" width="180" alt="Közreműködés"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-hu"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/hu.svg" width="34" height="26" alt="Magyar" title="Magyar"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Nyelvek">🌐</a></p>

<!-- presentation:end -->

> Kezdeti automatizált fordítás. Továbbra is szükség van a folyékony beszélők véleményére.

# Automatikus frissítések

Az opcionális külső frissítő támogatja a **Linux Flatpak** (`com.play0ad.zeroad`) és a Python 3 típusokat. Más telepítések manuálisan is használhatják a `.pyromod` csomagot. Először telepítse a modot az [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-hu) segítségével.

## Indító integráció engedélyezése

Töltse le a `autoexplorer-updater.py`-t a [legfrissebb](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) verzióból, és futtassa:

```sh
python3 autoexplorer-updater.py --install-launcher
```

A szokásos 0 A.D. asztali bejegyzés a játék megkezdése előtt ellenőrzi a stabil kiadásokat. A közvetlen `flatpak run` parancsok megkerülik ezt az indítót. Nincs szolgáltatás vagy ütemezett feladat telepítve.

## Ellenőrzések és helyreállítás

A frissítő ellenőrzi a telepített játék verzióját, a kiadás ellenőrző összegét, az archívum elérési útjait és a metaadatokat. Aktiválás előtt biztonsági másolatot készít a régi modról, és visszaállítja, ha az aktiválás sikertelen. Elhalasztja a frissítéseket, amíg egy játékpéldány fut, beleértve azt is, amikor a játék letöltés közben elindul. Az offline indítás megtartja a telepített modot, és továbbra is elindítja a játékot.

Nem telepíti az előzetes kiadásokat, nem frissíti le a verziókat, nem cseréli le a fejlesztési ellenőrzést, és nem frissíti automatikusan a gazdagép frissítőkódját. A HTTPS és a repository tulajdonjog adja a bizalmi határt; ellenőrző összegek észlelik a sérült letöltéseket.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Biztonsági mentések: `~/.local/share/0ad-autoexplorer/backups/`.

## Frissítsen egy régebbi frissítőt

A v0.2.0 frissítő elutasítja a `l10n/`-t tartalmazó csomagokat, és megőrzi az aktuális modot. Töltse le az aktuális frissítőeszközt, és futtassa újra a `--install-launcher` fájlt. A frissítő szándékosan soha nem hajtja végre a letöltött gazdagép kódját, hogy lecserélje magát.

## Állítsa vissza az eredeti indítót

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Ez visszaállítja az előző asztali bejegyzést, és nem távolítja el a modot. A frissítési hibákról lásd a [Hibaelhárítás](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-hu) részt.
