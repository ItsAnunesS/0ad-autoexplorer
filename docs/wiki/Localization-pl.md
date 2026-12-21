[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Polski](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-pl) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization)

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
