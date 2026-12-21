<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/header.svg?v=391f7fa47f51" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/download.svg?v=1702f03767b3" width="180" alt="Pobieranie"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/guide.svg?v=09d65df29852" width="180" alt="Przeczytaj instrukcję"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/issues.svg?v=5e2b93fa02b3" width="180" alt="Zgłoś problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/contribute.svg?v=3cd8ed12546e" width="180" alt="Wesprzyj"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pl.svg" width="34" height="26" alt="Polski" title="Polski"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Języki">🌐</a></p>

<!-- presentation:end -->

> Wstępne tłumaczenie automatyczne. Nadal potrzebna jest recenzja dokonana przez biegłych mówców.

# Lokalizacja

## W grze

Tekst polecenia środowiska wykonawczego używa `translateWithContext("Auto Explorer", "Complete English message")`. Gra wybiera aktywną lokalizację i udostępnia wersję angielską. Działania indywidualne, drużynowe i zatrzymania to osobne, kompletne komunikaty; przetłumaczonych fragmentów nie należy łączyć w celu budowy zdań gramatycznych.

`mod/l10n/` zawiera katalogi dla wszystkich 27 lokalizacji tłumaczeń dostarczonych w obsługiwanej kompilacji 0 A.D. 0.28.0. Źródłem jest angielski w USA. Wstępne tłumaczenia wymagają sprawdzenia przez biegłych mówców. Nazwa moda i metadane pozostają w języku angielskim, ponieważ selektor modów wyświetla metadane dosłownie. Dane wyjściowe CLI aktualizatora hosta również pozostają w języku angielskim.

Po zmianie wiadomości źródłowych:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Zaktualizuj każdy plik PO w języku docelowym przed walidacją. Kontrole odrzucają nieaktualne szablony, brakujące lub nieaktualne wiadomości, puste tłumaczenia, zduplikowane wpisy i niewyraźne wpisy. `msgfmt --check` zapewnia dodatkową kontrolę składni gettext, jeśli jest dostępna. Natywna sonda GUI sprawdza faktyczne ładowanie słownika i powrót do niego; nie świadczy to o jakości językowej.

## Na Wiki

Strony w języku angielskim używają nazw bez przyrostka, z `Home` jako punktem wejścia. Każde inne obsługiwane ustawienie regionalne ma pełny zestaw stron z sufiksem ustawień regionalnych, na przykład `Installation-pt-BR` i `Installation-ja`. Wiki obejmuje język angielski (USA) oraz wszystkie lokalizacje z katalogiem PO w języku `mod/l10n/`, w tym brytyjskim angielskim. `docs/wiki-locales.json` rejestruje nazwy języków rodzimych i stabilne przyrostki stron. Udostępniony pasek boczny przedstawia najpierw tematy w języku angielskim, a następnie punkty wejścia w języku.

Każda strona treści zawiera łącze do jej wydania w języku angielskim i selektora języka tematu na stronie Języki. Selektor ten prowadzi bezpośrednio do tego samego tematu w każdym języku. GitHub obsługuje osobne strony; ten projekt zapewnia wyraźną nawigację zamiast automatycznego wykrywania ustawień regionalnych. Tłumaczenia Wiki są utrzymywane w formacie Markdown, niezależnie od tekstu wiadomości PO gry, natomiast obsługiwane zestawy ustawień regionalnych muszą być zgodne.

Dodając ustawienia regionalne modów, zaktualizuj manifest ustawień regionalnych Wiki, przetłumacz wszystkie siedem tematów dokumentacji i zaktualizuj nawigację na stronie, selektor języka i pasek boczny. Testy Wiki porównują zasięg z rzeczywistymi katalogami modów, sprawdzają miejsca docelowe i przykłady techniczne oraz odrzucają brakujące wydania lokalne. Zmieniając stronę, zaktualizuj każde istniejące tłumaczenie przed publikacją. Wstępne tłumaczenia automatyczne wymagają sprawdzenia przez biegłych mówców; automatyczne kontrole weryfikują strukturę i zakres, a nie znaczenie czy terminologię.

Instrukcje dotyczące źródła i publikacji: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Odzyskiwanie, tryby i odkrycia

Kategoria opcji natywnych, stan eksploracji, etykiety trybów, stan odtwarzania i powiadomienia o wykryciu korzystają z tych samych katalogów kontekstowych, co polecenie eksploracji. Zachowaj nazwane symbole zastępcze współrzędnych podczas tłumaczenia powiadomień. Klucze konfiguracyjne, identyfikatory poleceń sieciowych i kody stanu symulacji pozostają w języku angielskim; nie są to etykiety skierowane do użytkownika.
