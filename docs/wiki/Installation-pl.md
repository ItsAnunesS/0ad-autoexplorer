[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation) | [Polski](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation)

> Wstępne tłumaczenie automatyczne. Nadal potrzebna jest recenzja dokonana przez biegłych mówców.

# Instalacja

Użyj **0 A.D. 0.28.0**. Wydania przypinają dokładnie tę zależność od gry; nie edytuj zależności, aby ominąć sprawdzanie zgodności.

1. Pobierz pakiet `.pyromod` z [najnowszej wersji](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Otwórz go za pomocą 0 A.D., aby zainstalować pakiet.
3. W menedżerze modów włącz **0 A.D. Empires Ascendant**, a następnie **Auto Explorer**.
4. Zapisz konfigurację i uruchom ponownie grę.
5. Rozpocznij mecz dla jednego gracza, wybierz swoją kawalerię i poszukaj komendy **AUTO**. Etykieta i podpowiedź są zgodne z językiem gry.

## Instalacja ręczna

Wyodrębnij pakiet do `local-autoscout` w katalogu modów użytkownika. Folder ten musi zawierać bezpośrednio `mod.json`, bez innego zagnieżdżonego folderu.

| Platforma | Typowy katalog |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Windows | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Niestandardowe ścieżki XDG i instalacje przenośne mogą się różnić. Nie kopiuj plików do instalacji systemowej gry. Zapisz swój mecz i zamknij grę przed wymianą zainstalowanego moda.

Aby wyłączyć mod, usuń zaznaczenie Auto Explorer w menedżerze modów, zapisz i uruchom ponownie. Zapisy i powtórki utworzone za pomocą moda należy otwierać przy włączonej kompatybilnej wersji.

Dalej: [Użycie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl) lub [Automatyczne aktualizacje](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pl).
