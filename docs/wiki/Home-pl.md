<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/hero.svg?v=6373979891bd" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/download.svg?v=1702f03767b3" width="180" alt="Pobieranie"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/guide.svg?v=09d65df29852" width="180" alt="Przeczytaj instrukcję"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/issues.svg?v=5e2b93fa02b3" width="180" alt="Zgłoś problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/contribute.svg?v=3cd8ed12546e" width="180" alt="Wesprzyj"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pl.svg" width="34" height="26" alt="Polski" title="Polski"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Języki">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/scout.svg?v=db6c18ca5a39" width="270" alt="Jeden zwiadowca"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/squad.svg?v=b0c476a0e719" width="270" alt="Poruszajcie się razem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/control.svg?v=df6005a40022" width="270" alt="Masz kontrolę"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer dodaje automatyczną eksplorację posiadanej kawalerii i statków zwiadowczych w **0 A.D. 0.28.0**. Wyślij jednego zwiadowcę lub wybierz kilku, aby wspólnie zbadać teren. Ten niezależny mod społecznościowy jest objęty licencją MIT.

## Zacznij tutaj

| Dokumentacja | Przeznaczenie |
| --- | --- |
| [Instalacja](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-pl) | zainstaluj mod i włącz jego zależności. |
| [Wykorzystanie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl) | eksploruj samotnie, korzystaj z oddziałów i wznawiaj sterowanie ręczne. |
| [Aktualizacje automatyczne](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pl) | opcjonalna integracja programu uruchamiającego Linux Flatpak. |
| [Rozwiązywanie problemów](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pl) | brakujące polecenia, niezgodne mody i przerwana eksploracja. |
| [Lokalizacja](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-pl) | tłumaczenia gier i przetłumaczone strony Wiki. |
| [Rozwój](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl) | architektura, testowanie, wkłady i wydania. |

## Obsługiwane zachowanie

Eksplorować może tylko posiadana kawaleria i statki klas `Ship` i `ScoutShip`. Wyłączeni są handlarze konni, łodzie rybackie, statki handlowe, inne okręty wojenne i jednostki zagraniczne. Mieszane selekcje tworzą oddzielne drużyny lądowe i morskie i pozostawiają jednostki niekwalifikujące się do ich istniejących zadań. Polecenia ręczne anulują eksplorację tylko dla swoich odbiorców.

Oddziały lądowe korzystają z dostępnej w grze formacji o zamkniętej kolumnie. Oddziały marynarki wojennej dzielą się miejscami docelowymi poprzez ruch rodzimych statków i czekają lub przegrupowują się, aby pozostać razem. Zwiadowcy podążają już zbadanymi granicami terenu, nie ujawniając ukrytych informacji. Statki obierają za cel wody o głębokości co najmniej jednego metra ze zbadanym brzegiem, w tym dostępnymi morzami, rzekami i jeziorami. Natywne wyszukiwanie ścieżek obsługuje trasy i przeszkody; zablokowane miejsca docelowe zostaną ponowione. Posiadane, nadające się do leczenia oddziały i wieśniacy mogą automatycznie wycofać się do najbliższego zgodnego własnego uzdrowiciela, mając 30% zdrowia i wznowić swoje poprzednie zadania przy 85%. Zarówno limity, jak i tę funkcję można konfigurować. Odkrywcy wstrzymują eksplorację podczas odzyskiwania, a następnie ponownie dołączają do swojej drużyny. Trzy tryby routingu, status wyboru i widoczne powiadomienia o odkryciu pomagają zarządzać zwiadem. Tryb wieloosobowy pozostaje niesprawdzony i wymaga pasujących modów.

Automatyczne zbieranie skarbów jest włączone dla aktywnych odkrywców. Członek drużyny zbiera pobliskie widoczne skrzynie, ładunek i skarby z wraków statków, do których może dotrzeć ruch tubylców, a następnie ponownie przyłącza się do eksploracji. Wyłącz zbieranie w opcjach AutoExplorera. Dekoracyjne wraki i zwykłe złoża surowców nie są skarbami.

Pamięć o zniszczeniach i widoczna ocena ryzyka wroga pomagają odkrywcom unikać niebezpiecznych obszarów i objazdów ze skarbami. Obydwa można konfigurować w opcjach AutoExplorera. Jeśli nie istnieje żadne bezpieczne miejsce docelowe, drużyna czeka i podejmuje ponowną próbę, zamiast kończyć eksplorację.

Uzupełniające się trasy pomagają oddzielnym oddziałom pokrywać różne obszary. Oddziały lądowe i wodne koordynują działania niezależnie, korzystając z bieżących miejsc docelowych, korytarzy tras i ostatnio zaobserwowanego ruchu. Koordynacja jest domyślnie włączona, z konfigurowalną pamięcią separacji i pokrycia; nadal można dzielić wąskie przejścia i ograniczone bezpieczne granice.

## Języki dokumentacji

Domyślną i kanoniczną dokumentacją jest język angielski. Selektor języka zapewnia te same siedem tematów dokumentacji w języku angielskim amerykańskim i wszystkie 27 języków tłumaczeń obsługiwanych przez mod, w tym brytyjski angielski. Wydania Wiki używają listy ustawień regionalnych w `docs/wiki-locales.json`, sprawdzonej z rzeczywistymi katalogami modów. Strony nie przełączają się automatycznie w zależności od języka GitHuba lub gry.

Nowe przetłumaczone wydania powstały przy użyciu tłumaczenia automatycznego i wymagają recenzji przez biegłych użytkowników języka. Kontrole zasięgu i nawigacji nie potwierdzają poprawności językowej.

[Wersje](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Kod źródłowy](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Zgłoś problem](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
