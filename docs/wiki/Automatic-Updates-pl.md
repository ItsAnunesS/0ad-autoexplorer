[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Polski](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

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
