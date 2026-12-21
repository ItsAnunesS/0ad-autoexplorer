<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/header.svg?v=391f7fa47f51" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/download.svg?v=1702f03767b3" width="180" alt="Pobieranie"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/guide.svg?v=09d65df29852" width="180" alt="Przeczytaj instrukcję"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/issues.svg?v=5e2b93fa02b3" width="180" alt="Zgłoś problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/contribute.svg?v=3cd8ed12546e" width="180" alt="Wesprzyj"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pl.svg" width="34" height="26" alt="Polski" title="Polski"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Języki">🌐</a></p>

<!-- presentation:end -->

# Rozwiązywanie problemów

## Brak przycisku AUTO

Sprawdź, czy Auto Explorer jest włączony po uruchomieniu gry podstawowej, uruchom ponownie i wybierz posiadaną kawalerię lub statek zwiadowczy. Inne statki, handlarze konni i jednostki lądowe inne niż kawaleria są wyłączone. Opcja mieszana powoduje wyświetlenie polecenia, gdy obecni są uprawnieni zwiadowcy. Odznaka może być przetłumaczona na język gry.

## Niekompatybilny lub brakujący mod

Użyj 0 A.D. 0.28.0. Włącz grę podstawową i Auto Explorer razem. W przypadku instalacji ręcznej potwierdź, że `local-autoscout/mod.json` istnieje bezpośrednio w katalogu modów użytkownika. Pobierz pasującą wersję zamiast zmieniać metadane zależności.

## Scout zatrzymuje się lub zatrzymuje

Oddział może poczekać na przegrupowanie, zablokowanego członka lub trasę. Ręczne zamówienie anuluje eksplorację dla odbiorców. Pełna eksploracja lub brak dostępnych miejsc docelowych może to zatrzymać. Kawaleria nie może przekraczać wody. Statki zwiadowcze wymagają wystarczająco głębokiej wody z zbadanym marginesem w pobliżu swoich celów i nie mogą przepływać lądem pomiędzy niepołączonymi morzami lub jeziorami. Oddział marynarki wojennej może również poczekać na wolniejszego członka. Zobacz [Użycie](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl), aby poznać oczekiwane zachowanie.

Jeśli eksploracja wielokrotnie się zatrzymuje pomimo dostępnego, niezbadanego terenu i braku ręcznych poleceń, zgłoś mapę, wersje gry i modów, wybrane jednostki, etapy odtwarzania i odpowiednie dzienniki. Nie zakładaj, że każde zatrzymanie ma tę samą przyczynę.

## Aktualizator pomija wersję

Po zapisaniu zamknij grę, a następnie uruchom `--check` lub `--update`. Sprawdź łączność i kompatybilność gier. Aktualizacja hosta w wersji 0.2.0 wymaga ręcznej ponownej instalacji, zanim będzie mogła zaakceptować katalogi tłumaczeń. Nieudane aktualizacje zachowują zainstalowany mod. Zobacz [Aktualizacje automatyczne](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-pl).

## Problemy z pozycją myszy lub grafiką

Ten mod nie konfiguruje skalowania wyświetlacza, trybu okna, sterowników ani wyboru procesora graficznego. Problemy te wymagają osobnej diagnostyki gry i komputera stacjonarnego. Zgłoś swoją platformę, wersję gry, tryb wyświetlania, rozdzielczość, skalowanie i czy problem występuje również przy wyłączonym Auto Explorer. Nie zastępuj ustawień graficznych jako skrótu do rozwiązywania problemów z modami.

## Dzienniki i wsparcie

W standardowym profilu Linux Flatpak dzienniki znajdują się zwykle pod kodem `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Ścieżki niestandardowe mogą się różnić. Przejrzyj logi przed ich udostępnieniem i usuń dane osobowe. Aby uzyskać powtarzalne raporty, użyj [szablonów problemów](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose).

## Ranna jednostka nie wycofuje się ani nie wznawia walki

Sprawdź opcje AutoExplorera, progi zdrowia i czy własny uzdrowiciel może leczyć tę jednostkę. Polecenia ręczne powstrzymują odwrót na dziesięć sekund. Powrót do zdrowia nie rozpocznie się bez odpowiedniego uzdrowiciela. Wykorzystuje natywne bieganie i odnajdywanie ścieżki, więc nieosiągalny lub zajęty uzdrowiciel może opóźnić leczenie. Jeśli podczas regeneracji wszyscy uzdrowiciele znikną, jednostka czeka; wydać rozkaz natychmiastowego przejęcia kontroli. Zapisana praca zostanie wznowiona dopiero po osiągnięciu skonfigurowanego progu odzyskiwania. Wyłączenie odzyskiwania powoduje wznowienie zapisanych zadań.

## Zbyt wiele powiadomień lub nieoczekiwanych tras eksploracji

Wyłącz powiadomienia o wykryciu lub wybierz inny tryb domyślny w opcjach AutoExplorera. Komenda trybu zmienia razem aktywny oddział; jego podpowiedź pokazuje aktualne preferencje. Trasy długodystansowe faworyzują bardziej znane granice i nie mogą przekraczać zakazanego terenu ani ujawniać ukrytych informacji.

## Skrzynia lub wrak nie są zbierane

Włącz automatyczne zbieranie skarbów w opcjach AutoExplorera i aktywuj eksplorację. Kwalifikują się tylko rzeczywiste skarby tubylców; w ten sposób nie można zebrać dekoracyjnego wraku statku ani zwykłego złoża zasobów. Cel musi być aktualnie widoczny, neutralny lub posiadany, w promieniu poszukiwań, poza terytorium wroga i osiągalny dla rodzimej klasy ruchu tego odkrywcy. Skrzynia za wodą wymaga dostępnego kolektora morskiego; kawaleria nie może przepłynąć morza.

Jednostka odzyskująca zdrowie lub unikająca niebezpieczeństwa nie zbiera. Inny własny oddział może już zarezerwować cel. Upłynął limit czasu zablokowanych ścieżek i należy odczekać sześćdziesiąt sekund przed ponowną próbą. Rywalizujący gracz może jako pierwszy zebrać ten sam skarb; natywna obsługa nagród zapobiega duplikowaniu nagród.

## Odkrywcy czekają na bezpieczniejszą trasę

Sprawdź, czy w pobliżu nie ma widocznych uzbrojonych wrogów lub niedawne obrażenia odkrywców. Oddział pozostaje włączony podczas oczekiwania i próbuje ponownie, gdy zagrożenie się przesunie, ukryje się lub wygaśnie zapamiętany obszar. Można dotrzeć do skrzyni, ale można ją odrzucić, ponieważ jej trasa przekracza niebezpieczeństwo. Natywne polecenia ręczne zawsze natychmiast przejmują kontrolę.

Opcje AutoExplorera niezależnie wyłączają pamięć obrażeń i widoczne unikanie wroga. Pamięć domyślnie wynosi 120 sekund i 48 metrów; widoczni wrogowie mają 24-metrowy margines poza zasięgiem broni plus prześwit. W razie potrzeby obniż te wartości dla wąskich przejść. Wyłączenie pamięci kasuje jej zapisy. Powrót do uzdrowiciela ma priorytet i nie jest przekierowywany przez te zabezpieczenia eksploracji.

## Oddziały nadal dzielą wspólną trasę lub obszar

Twórz osobne aktywacje eksploracji; Jednostki aktywowane razem należą do tego samego oddziału w danej domenie ruchu. Oddziały lądowe i wodne koordynują swoje działania oddzielnie. Zwiększ żądaną separację lub pamięć pokrycia w opcjach AutoExplorera, jeśli chcesz silniejszej separacji obszarów.

Ta funkcja preferuje uzupełniające się cele i korytarze bez rezerwacji wyłącznego terytorium. Wąskie przejścia, ograniczone bezpieczne granice, rodzime odnajdywanie ścieżek i bezpieczne ucieczki mogą nadal się nakładać. Poruszający się oddział przyjmuje zaktualizowane preferencje przy następnym wyborze miejsca docelowego. Wstrzymane drużyny zwalniają aktualne roszczenia, podczas gdy już zaobserwowane pozycje pozostają w pamięci zasięgu aż do wygaśnięcia. Wyłączenie tras uzupełniających czyści tę pamięć i przywraca poprzednie preferencje dotyczące tras.
