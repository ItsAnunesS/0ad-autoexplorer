[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Polski](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Wstępne tłumaczenie automatyczne. Nadal potrzebna jest recenzja dokonana przez biegłych mówców.

# Rozwój

Użyj Node.js 24 i Python 3. Preferuj Docker do powtarzalnych kontroli lokalnych. Mod nie ma zależności wykonawczych npm; narzędzia do wydawania są przypiętymi zależnościami programistycznymi.

## Architektura

| Ścieżka | Odpowiedzialność |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Widoczność poleceń, wybór kawalerii i natywne zlokalizowane podpowiedzi |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministyczne routing, składy, anulowanie i zaufane zapytania o stan GUI |
| `mod/l10n/` | Natywne katalogi i szablony gettext |
| `updater/` | Opcjonalny zewnętrzny aktualizator programu uruchamiającego Flatpak |
| `tests/` | Kontrole jednostek, opakowań, aktualizacji, lokalizacji i Wiki; jednorazowe sondy silnikowe |
| `docs/wiki/` | Przejrzałem źródła stron Wiki, w tym wszystkie obsługiwane wersje lokalne |

Ponownie wykorzystuj natywne interfejsy API ruchu i formacji. Zachowaj determinizm routingu, możliwość serializacji stanu i ograniczone przetwarzanie. Nie przeprowadzaj inspekcji ukrytego terenu, nie wydawaj poleceń obcym jednostkom ani nie wprowadzaj wykonania pobranego kodu hosta.

## Wymagane kontrole

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Zmiany w symulacji wymagają również prawdziwego testu 0 A.D. 0.28.0, jeśli jest on dostępny. Sondy jednorazowe nie mogą być wysyłane. Uruchom sondy lokalizacyjne podczas zmiany integracji lokalizacji natywnej. Zapisuj, co przeszło, a czego nie udało się uruchomić.

## Każda zmiana kodu

Dodaj znaczące automatyczne testy dotyczące zmienionego zachowania lub umowy, w tym pokrycie regresji dla poprawek. Zaktualizuj istniejącą dokumentację, której dotyczy problem, i odpowiednie angielskie strony Wiki w ramach tej samej zmiany. Zaktualizuj także ich przetłumaczone odpowiedniki w każdym obsługiwanym języku. Wymóg ten dotyczy także zmian wewnętrznych: dokumentowania odpowiednich umów, ograniczeń czy procedur weryfikacyjnych. Przegląd kodu musi obejmować testy, istniejącą dokumentację i aktualizacje Wiki. Manifest ustawień regionalnych Wiki musi odpowiadać katalogom gier; testy sprawdzają także przykłady techniczne i nawigację językową.

Główne repozytorium przechowuje źródła Wiki do przeglądu. Gdy stabilne zmiany osiągną `master`, opiekun publikuje te strony w oddzielnym repozytorium Git Wiki i weryfikuje działające strony. Nie traktuj zmian wyłącznie w źródle jako ukończonej publikacji Wiki. Procedura publikacji jest opisana w [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Wydania

`master` jest stabilny, a `dev` to integracja. Pozostań w swoim obecnym oddziale, chyba że zezwolono na zmianę oddziału. Użyj konwencjonalnych zatwierdzeń. Pomyślny CI w `master` używa release-it do określenia wersji, aktualizacji metadanych i dziennika zmian, utworzenia tagu i opublikowania zasobów. Nie zmieniaj ręcznie wersji wersji ani tagów. Zatwierdzenia zawierające wyłącznie dokumentację nie wymagają wydania gry.

Zobacz [instrukcje repozytorium](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) i [wytyczne dotyczące wkładu](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
