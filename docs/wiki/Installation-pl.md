<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/header.svg?v=391f7fa47f51" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/download.svg?v=1702f03767b3" width="180" alt="Pobieranie"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/guide.svg?v=09d65df29852" width="180" alt="Przeczytaj instrukcję"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/issues.svg?v=5e2b93fa02b3" width="180" alt="Zgłoś problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/contribute.svg?v=3cd8ed12546e" width="180" alt="Wesprzyj"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pl.svg" width="34" height="26" alt="Polski" title="Polski"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Języki">🌐</a></p>

<!-- presentation:end -->

# Instalacja

Użyj **0 A.D. 0.28.0**. Wydania przypinają dokładnie tę zależność od gry; nie edytuj zależności, aby ominąć sprawdzanie zgodności.

1. Pobierz pakiet `.pyromod` z [najnowszej wersji](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Otwórz go za pomocą 0 A.D., aby zainstalować pakiet.
3. W menedżerze modów włącz **0 A.D. Empires Ascendant**, a następnie **Auto Explorer**.
4. Zapisz konfigurację i uruchom ponownie grę.
5. Rozpocznij mecz dla jednego gracza, wybierz posiadaną kawalerię lub statek zwiadowczy i poszukaj komendy **AUTO**. Etykieta i podpowiedź są zgodne z językiem gry.

Statki Zwiadowcze są dostępne w doku w fazie Wioski; ich konkretne nazwy zależą od cywilizacji. Inne klasy statków nie podlegają automatycznej eksploracji.

## Instalacja ręczna

Wyodrębnij pakiet do `local-autoscout` w katalogu modów użytkownika. Folder ten musi zawierać bezpośrednio `mod.json`, bez innego zagnieżdżonego folderu.

| Platforma | Typowy katalog |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpak | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Okna | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Niestandardowe ścieżki XDG i instalacje przenośne mogą się różnić. Nie kopiuj plików do instalacji systemowej gry. Zapisz swój mecz i zamknij grę przed wymianą zainstalowanego moda.

Aby wyłączyć mod, usuń zaznaczenie Auto Explorer w menedżerze modów, zapisz i uruchom ponownie. Zapisy i powtórki utworzone za pomocą moda należy otwierać przy włączonej kompatybilnej wersji.

Dalej: [Wykorzystanie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl) lub [Aktualizacje automatyczne](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pl).
