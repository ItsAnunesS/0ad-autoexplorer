<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/header.svg?v=391f7fa47f51" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/download.svg?v=1702f03767b3" width="180" alt="Pobieranie"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/guide.svg?v=09d65df29852" width="180" alt="Przeczytaj instrukcję"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/issues.svg?v=5e2b93fa02b3" width="180" alt="Zgłoś problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/contribute.svg?v=3cd8ed12546e" width="180" alt="Wesprzyj"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pl.svg" width="34" height="26" alt="Polski" title="Polski"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Języki">🌐</a></p>

<!-- presentation:end -->

# Rozwój

Użyj Node.js 24 i Python 3. Preferuj Docker do powtarzalnych kontroli lokalnych. Mod nie ma zależności wykonawczych npm; narzędzia do wydawania są przypiętymi zależnościami programistycznymi.

## Architektura

| Ścieżka | Odpowiedzialność |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Widoczność poleceń, wybór kwalifikującej się kawalerii i statku zwiadowczego oraz natywnie zlokalizowane podpowiedzi |
| `mod/simulation/components/zz_local_autoscout.js` | Deterministyczne routing, składy, anulowanie i zaufane zapytania o stan GUI |
| `mod/l10n/` | Natywne katalogi i szablony gettext |
| `updater/` | Opcjonalny zewnętrzny aktualizator programu uruchamiającego Flatpak |
| `tests/` | Kontrole jednostek, opakowań, aktualizacji, lokalizacji i Wiki; jednorazowe sondy silnikowe |
| `docs/wiki/` | Przejrzałem źródła stron Wiki, w tym wszystkie obsługiwane wersje lokalne |

Ponownie użyj natywnych interfejsów API ruchu. Kawaleria używa rodzimych formacji; statki korzystają z formacji zerowej i natywnego ruchu grupowego rozproszonego. Podziel mieszane selekcje na niezależne grupy lądowe i morskie. Użyj zezwolenia dla każdej klasy ruchu statku i co najmniej jednego metra wody w znanych próbkach docelowych; nigdy nie sprawdzaj ukrytych próbek z linii brzegowej. Natywne wyszukiwanie ścieżek sprawdza rzeczywiste trasy. Zachowaj jeden wspólny licznik czasu gracza i zachowaj zapisany stan kawalerii.

 Zachowaj determinizm routingu, możliwość serializacji stanu i ograniczone przetwarzanie. Nie przeprowadzaj inspekcji ukrytego terenu, nie wydawaj poleceń obcym jednostkom ani nie wprowadzaj wykonania pobranego kodu hosta.

## Wymagane kontrole

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Zmiany w symulacji wymagają również prawdziwego testu 0 A.D. 0.28.0, jeśli jest on dostępny. `tests/naval-probe.js` obsługuje trzy rzeczywiste statki zwiadowcze na `scenarios/treasure_islands`, sprawdza cele wodne, spójność, postęp eksploracji, separację od kawalerii, niezmienione rozkazy połowowe i częściowe ręczne anulowanie. Załaduj go po komponencie wykonawczym w jednorazowym trybie testowym i użyj izolowanego profilu XDG; nigdy nie instaluj sond w modzie produkcyjnym. Sondy jednorazowe nie mogą być wysyłane. Uruchom sondy lokalizacyjne podczas zmiany integracji lokalizacji natywnej. Zapisuj, co przeszło, a czego nie udało się uruchomić.

## Każda zmiana kodu

Dodaj znaczące automatyczne testy dotyczące zmienionego zachowania lub umowy, w tym pokrycie regresji dla poprawek. Zaktualizuj istniejącą dokumentację, której dotyczy problem, i odpowiednie angielskie strony Wiki w ramach tej samej zmiany. Zaktualizuj także ich przetłumaczone odpowiedniki w każdym obsługiwanym języku. Wymóg ten dotyczy także zmian wewnętrznych: dokumentowania odpowiednich umów, ograniczeń czy procedur weryfikacyjnych. Przegląd kodu musi obejmować testy, istniejącą dokumentację i aktualizacje Wiki. Manifest ustawień regionalnych Wiki musi odpowiadać katalogom gier; testy sprawdzają także przykłady techniczne i nawigację językową.

Główne repozytorium przechowuje źródła Wiki do przeglądu. Gdy stabilne zmiany osiągną `master`, opiekun publikuje te strony w oddzielnym repozytorium Git Wiki i weryfikuje działające strony. Nie traktuj zmian wyłącznie w źródle jako ukończonej publikacji Wiki. Procedura publikacji jest opisana w [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Wydania

`master` jest stabilny, a `dev` to integracja. Pozostań w swoim obecnym oddziale, chyba że zezwolono na zmianę oddziału. Użyj Conventional Commits. Pomyślny CI w `master` używa release-it do określenia wersji, aktualizacji metadanych i dziennika zmian, utworzenia tagu i opublikowania zasobów. Nie zmieniaj ręcznie wersji wersji ani tagów. Zatwierdzenia zawierające wyłącznie dokumentację nie wymagają wydania gry.

Zobacz [instrukcje repozytorium](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) i [wytyczne dotyczące wkładu](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Umowy dotyczące odzyskiwania i odkrywania

`mod/simulation/components/zz_local_recovery.js` otacza natywne powiadomienia o stanie i sprawdza zsynchronizowane polecenia ustawień. Nie ma to wpływu na graczy AI, dopóki ich własne polecenie ustawień nie umożliwi odzyskiwania. Odzyskiwanie wykorzystuje oddzielny, współdzielony licznik czasu gracza wynoszący 500 milisekund, podczas gdy istnieją jednostki oczekujące lub odzyskujące, z maksymalnie 32 nowymi kandydatami na turę. Kompatybilne własne uzdrowiciele są sortowane według identyfikatora jednostki dla deterministycznych powiązań odległości. Zapisane kolejki zamówień natywnych to głębokie kopie; własność, śmierć, obsadzenie w garnizonie, ręczne anulowanie i odejście formacji muszą zachować granice kontrolne. W pełni wyleczone jednostki nadal mogą zakończyć leczenie, nawet jeśli natywne zdrowie zgłasza je jako nieuleczalne.

`mod/gui/options/zz_local_autoexplorer_options.js` dołącza jedną kategorię przed zablokowaniem opcji natywnych. `mod/gui/session/zz_local_recovery.js` synchronizuje preferencje za pomocą poleceń sieciowych, dodaje interfejs użytkownika dotyczący trybu i stanu odzyskiwania oraz tłumaczy kompletne wiadomości. Kod symulacyjny nigdy nie może bezpośrednio odczytywać lokalnych preferencji. Odtwarzanie powtórkowe nie powoduje publikowania poleceń preferencji.

`mod/simulation/components/zz_local_scout_notifications.js` odpytuje pobliskie tożsamości, ale sprawdza rzeczywistą widoczność przed sprawdzeniem metadanych jednostki. Komórki zasobów i limity powiadomień to stan odtwarzacza, który można serializować. Wykrywanie ma charakter informacyjny i nie może sterować routingiem w stanie ukrytym. `tests/recovery.test.cjs` obejmuje odzyskiwanie, wznawianie, ręczne ustalanie priorytetu, sprawdzanie poprawności, serializację, tryby i prywatność wykrywania. `tests/recovery-probe.js` sprawdza odwrót prawdziwego uzdrowiciela, leczenie natywne i automatyczne wznawianie rozkazów na `random/mainland` w izolowanym profilu. Trzymaj sondy z dala od archiwów wydań.

## Objazdy ze skarbami

`mod/simulation/components/zz_local_treasures.js` ponownie wykorzystuje współdzielony licznik czasu zwiadu i natywną kolekcję skarbów. Zapytania przestrzenne zwracają identyfikatory pobliskich skarbów; bieżąca widoczność musi poprzedzać wszystkie odczyty komponentów docelowych. Natywna kompatybilność kolekcjonerów, osiągalność ruchu, neutralna lub własna własność oraz kandydaci ze znanym ograniczeniem terytorialnym. Identyfikatory jednostek deterministycznie przerywają powiązania odległości. Rezerwacje grupowe zapobiegają duplikowaniu własnych zadań bez łączenia oddziałów lądowych i wodnych.

Stan skarbu i ograniczone terminy ponownych prób to zwykłe pola grupowe, które można serializować. Ustaw w kolejce natywny przystanek po zebraniu, aby zapobiec ominięciu zweryfikowanego wyboru przez domyślne łączenie w grze pobliskich skarbów. Anulowanie nie może w żadnym wypadku powstrzymywać ręcznie sterowanego, obcego, gojącego się lub uciekającego kolekcjonera. Pasujące ustawienia GUI to zsynchronizowane polecenia i stare ustawienia bez włączonej flagi skarbów.

`tests/treasures.test.cjs` obejmuje wybór, prywatność, osiągalność, koordynację drużyny, rezerwacje, przerwanie, ponowne próby i zapisany stan. `tests/treasure-probe.js` działa na `scenarios/treasure_islands` w izolowanym profilu, sprawdza dwa statki kawalerii i dwa statki zwiadowcze, zbiera metal, pływający ładunek i wrak, weryfikuje rodzime nagrody i potwierdza wznowienie eksploracji. Nigdy nie wysyłaj sond.

## Zaobserwowane zagrożenie i ocena trasy

`mod/simulation/components/zz_local_scout_risk.js` otacza natywne zmiany stanu bez odczytywania jednostek atakujących. Tylko aktywni odkrywcy rejestrują swoje własne położenie uszkodzeń. Zwykłe rekordy graczy korzystają z 32-metrowych komórek specyficznych dla domeny, czasów wygaśnięcia symulacji, limitu 64 rekordów i deterministycznej eksmisji. Ustawienia to sprawdzone, zsynchronizowane polecenia; stare ustawienia bez pól ryzyka otrzymują udokumentowane wartości domyślne.

Współużytkowany licznik eksploracji odświeża migawki widocznych zagrożeń raz na sekundę. Natywne zapytania przestrzenne obejmują 192 metry wokół aktywnych odkrywców; rzeczywista widoczność musi poprzedzać wszystkie odczyty komponentów wroga. Własność wroga, zdrowie, obsługiwane szkodliwe ataki, natywna zgodność ataków, zasięg i ślady definiują maksymalnie 64 kręgi na domenę. Nie sprawdzaj ukrytych pozycji napastników ani nie podążaj za zamglonymi wrogami. Migawki ryzyka i pamięć muszą przetrwać serializację.

Testy czystego okręgu i segmentu weryfikują prosty korytarz zaproponowany przez każdego członka drużyny. Ucieczka na zewnątrz jest dozwolona, ​​gdy znajduje się już w okręgu; niebezpieczne miejsca docelowe pozostają wykluczone. Odsłonięty oddział może wybrać zbadany pośredni punkt ucieczki bez konieczności wyznaczania granicy. Zablokowane drużyny zachowują automatyzację i ponawiają próbę raz na sekundę. Wybór skarbów, aktywne zbieranie i przegrupowywanie muszą korzystać z tych samych kontroli trasy, zachowując jednocześnie priorytet ręcznego, leczenia i natywnego unikania. Natywne wyszukiwanie ścieżki może zakrzywiać się wokół przeszkód; jest to filtrowanie punktów orientacyjnych, a nie zastępczy wyszukiwarka ścieżek.

`tests/risk.test.cjs` obejmuje granice widoczności, własność, zgodność ataków, ślady, przekroczenia tras, ucieczkę, oczekiwanie, wygaśnięcie, limity stanu, serializację i zakłócanie skarbów. `tests/risk-probe.js` działa na `random/mainland` w izolowanym profilu 0 A.D. 0.28.0. Wykorzystuje dwie kawalerie i rzeczywistą wieżę obronną wroga, sprawdza natywne wykrywanie, bezpieczne miejsca docelowe drużyny lub oczekiwanie, pamięć obrażeń, wygaśnięcie i częściowe ręczne anulowanie. Nigdy nie wysyłaj sond.

## Uzupełniające umowy dotyczące tras

`mod/simulation/components/zz_local_scout_coordination.js` tworzy przejściowe preferencje tras dla poszczególnych domen na podstawie aktywnych granicznych miejsc docelowych i bieżących pozycji innych posiadanych drużyn. Uzdrawianie, unikanie, przegrupowywanie, skarbowanie, blokowanie, inwalidztwo i zagraniczni członkowie nie mogą posiadać żywych roszczeń granicznych. Rezerwacje dokładnego miejsca docelowego liczone są niezależnie dla lądu i wody. Zduplikowane rezerwacje nie mogą zostać utracone w przypadku zmiany planu jednego składu.

Wspólny licznik czasu eksploracji próbkuje rzeczywiste pozycje zwiadu raz na sekundę w 48-metrowych komórkach specyficznych dla grupy. Stan gracza zawiera maksymalnie 256 rekordów zwykłego zasięgu, deterministyczne wygaśnięcie i eksmisję oraz czas następnej próbki. Zachowaj zapisany stan; stare ustawienia bez pól koordynacyjnych korzystają z udokumentowanych ustawień domyślnych. Wyłączenie koordynacji kasuje zakres i jego przykładowy termin.

Planista graniczny stosuje koordynację dopiero po sprawdzeniu widoczności, terenu, własności, zablokowanych ścieżek i ryzyka. Presja na cel i trasę na żywo jest silniejsza niż niedawna presja na zasięg. Porównano proste korytarze po przycięciu pierwszych 32 metrów. Preferencje nigdy nie powodują, że jedyny bezpieczny kandydat nie kwalifikuje się. Drogi ewakuacyjne omijają koordynację. Oblicz ponownie preferencje tylko dla nowych miejsc docelowych, bez wprowadzania dodatkowych liczników czasu lub zastępowania aktywnego ruchu.

`tests/coordination.test.cjs` obejmuje separację, przekraczanie korytarzy, własność, izolację domeny, obserwowany zasięg, wygaśnięcie, serializację, stan ograniczony, wstrzymane roszczenia, ręczne anulowanie, ograniczone alternatywy i wyłączone ustawienia. `tests/coordination-probe.js` działa na `scenarios/treasure_islands` w izolowanym profilu 0 A.D. 0.28.0. Uruchamia dwie drużyny lądowe i dwie morskie, sprawdza odrębny stan grupy, oddzielne obszary docelowe, postęp eksploracji, zasięg i ręczne zwalnianie roszczeń. Nigdy nie wysyłaj sond.

<!-- documentation-tooling:start -->

## Projekt dokumentacji

Wizualizacje dokumentacji i przetłumaczone READMEs są generowane na podstawie manifestu ustawień regionalnych, zlokalizowanej kopii i treści Wiki. Uruchom generator dokumentacji po edycji tych źródeł; sprawdzanie poprawności odrzuca nieaktualne dane wyjściowe. Sprawdzaj każdy język podczas zmiany tekstu karty lub nawigacji.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
