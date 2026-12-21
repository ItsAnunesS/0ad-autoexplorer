<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/header.svg?v=391f7fa47f51" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/download.svg?v=1702f03767b3" width="180" alt="Pobieranie"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/guide.svg?v=09d65df29852" width="180" alt="Przeczytaj instrukcję"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/issues.svg?v=5e2b93fa02b3" width="180" alt="Zgłoś problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/contribute.svg?v=3cd8ed12546e" width="180" alt="Wesprzyj"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pl.svg" width="34" height="26" alt="Polski" title="Polski"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Języki">🌐</a></p>

<!-- presentation:end -->

> Wstępne tłumaczenie automatyczne. Nadal potrzebna jest recenzja dokonana przez biegłych mówców.

# Automatyczne aktualizacje

Opcjonalny zewnętrzny aktualizator obsługuje **Linux Flatpak** (`com.play0ad.zeroad`) i Python 3. Inne instalacje mogą ręcznie używać pakietu `.pyromod`. Najpierw zainstaluj mod za pomocą [Instalacja](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pl).

## Włącz integrację programu uruchamiającego

Pobierz `autoexplorer-updater.py` z [najnowszej wersji](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) i uruchom:

```sh
python3 autoexplorer-updater.py --install-launcher
```

Zwykły wpis na pulpicie 0 A.D. sprawdza stabilne wydania przed uruchomieniem gry. Bezpośrednie polecenia `flatpak run` omijają ten program uruchamiający. Nie zainstalowano żadnej usługi ani zaplanowanego zadania.

## Kontrole i odzyskiwanie

Aktualizator sprawdza zainstalowaną wersję gry, sumę kontrolną wydania, ścieżki archiwów i metadane. Tworzy kopię zapasową starego moda przed aktywacją i przywraca go, jeśli aktywacja się nie powiedzie. Opóźnia aktualizacje podczas działania instancji gry, w tym podczas uruchamiania gry podczas pobierania. Uruchomienie offline powoduje zachowanie zainstalowanego moda i nadal uruchamia grę.

Nie instaluje wersji wstępnych, wersji niższych, nie zastępuje wersji rozwojowej ani automatycznie nie aktualizuje kodu aktualizującego hosta. HTTPS i własność repozytorium stanowią granicę zaufania; sumy kontrolne wykrywają uszkodzone pliki do pobrania.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Kopie zapasowe: `~/.local/share/0ad-autoexplorer/backups/`.

## Zaktualizuj starszy program aktualizujący

Aktualizator v0.2.0 odrzuca pakiety zawierające `l10n/` i zachowuje bieżący mod. Pobierz bieżący zasób aktualizatora i uruchom ponownie `--install-launcher`. Aktualizator celowo nigdy nie wykonuje pobranego kodu hosta, aby się zastąpić.

## Przywróć oryginalny program uruchamiający

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Spowoduje to przywrócenie poprzedniego wpisu na pulpicie i nie spowoduje odinstalowania moda. Zobacz [Rozwiązywanie problemów](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pl), aby uzyskać informacje o błędach aktualizacji.
