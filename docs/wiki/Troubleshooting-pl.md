<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/download.svg" width="180" alt="Pobieranie"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/guide.svg" width="180" alt="Przeczytaj instrukcję"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/issues.svg" width="180" alt="Zgłoś problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/contribute.svg" width="180" alt="Wesprzyj"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pl.svg" width="34" height="26" alt="Polski" title="Polski"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Języki">🌐</a></p>

<!-- presentation:end -->

> Wstępne tłumaczenie automatyczne. Nadal potrzebna jest recenzja dokonana przez biegłych mówców.

# Rozwiązywanie problemów

## Brak przycisku AUTO

Sprawdź, czy Auto Explorer jest włączony po uruchomieniu gry podstawowej, uruchom ponownie i wybierz posiadaną kawalerię. Kupcy konni i osoby niebędące kawalerią są wykluczone. W przypadku opcji mieszanych polecenie jest wyświetlane, gdy obecna jest kwalifikująca się kawaleria. Odznaka może być przetłumaczona na język gry.

## Niekompatybilny lub brakujący mod

Użyj 0 A.D. 0.28.0. Włącz grę podstawową i Auto Explorer razem. W przypadku instalacji ręcznej potwierdź, że `local-autoscout/mod.json` istnieje bezpośrednio w katalogu modów użytkownika. Pobierz pasującą wersję zamiast zmieniać metadane zależności.

## Scout zatrzymuje się lub zatrzymuje

Oddział może poczekać na przegrupowanie, zablokowanego członka lub trasę. Ręczne rozkaz anuluje eksplorację dla odbiorców. Pełna eksploracja lub brak dostępnych miejsc docelowych może to zatrzymać. Woda i izolowane obszary nie są przemierzane. Zobacz [Wykorzystanie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl), aby poznać oczekiwane zachowanie.

Jeśli eksploracja wielokrotnie się zatrzymuje pomimo dostępnego, niezbadanego terenu i braku ręcznych poleceń, zgłoś mapę, wersje gry i modów, wybrane jednostki, etapy odtwarzania i odpowiednie dzienniki. Nie zakładaj, że każde zatrzymanie ma tę samą przyczynę.

## Aktualizator pomija wersję

Po zapisaniu zamknij grę, a następnie uruchom `--check` lub `--update`. Sprawdź łączność i kompatybilność gier. Aktualizacja hosta w wersji 0.2.0 wymaga ręcznej ponownej instalacji, zanim będzie mogła zaakceptować katalogi tłumaczeń. Nieudane aktualizacje zachowują zainstalowany mod. Zobacz [Aktualizacje automatyczne](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pl).

## Problemy z pozycją myszy lub grafiką

Ten mod nie konfiguruje skalowania wyświetlacza, trybu okna, sterowników ani wyboru procesora graficznego. Problemy te wymagają osobnej diagnostyki gry i komputera stacjonarnego. Zgłoś swoją platformę, wersję gry, tryb wyświetlania, rozdzielczość, skalowanie i czy problem występuje również przy wyłączonym Auto Explorer. Nie zastępuj ustawień graficznych jako skrótu do rozwiązywania problemów z modami.

## Dzienniki i wsparcie

Na standardowym profilu Linux Flatpak logi znajdują się zwykle pod `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Ścieżki niestandardowe mogą się różnić. Przejrzyj logi przed ich udostępnieniem i usuń dane osobowe. Aby uzyskać powtarzalne raporty, użyj [szablonów problemów](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose).
