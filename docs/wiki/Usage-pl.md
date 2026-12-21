<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/header.svg?v=391f7fa47f51" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/download.svg?v=1702f03767b3" width="180" alt="Pobieranie"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/guide.svg?v=09d65df29852" width="180" alt="Przeczytaj instrukcję"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/issues.svg?v=5e2b93fa02b3" width="180" alt="Zgłoś problem"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/pl/contribute.svg?v=3cd8ed12546e" width="180" alt="Wesprzyj"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-pl"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/pl.svg" width="34" height="26" alt="Polski" title="Polski"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Języki">🌐</a></p>

<!-- presentation:end -->

# Użycie

## Jeden zwiadowca

Wybierz posiadaną jednostkę kawalerii lub statek zwiadowczy i kliknij **AUTO**. Podpowiedź to **Zwiad automatyczny**. Kawaleria eksploruje ląd; Statki zwiadowcze badają wodę. Inne klasy statków są wyłączone. Zwiadowcy przyjmują postawę pasywną, a ich poprzednia postawa zostaje przywrócona po zakończeniu eksploracji.

## Oddział

Wybierz kilka kwalifikujących się jednostek i kliknij raz **AUTO**. Podpowiedź to **Zwiad automatyczny w grupie**. Jedna aktywacja tworzy oddział kawalerii i oddzielny oddział marynarki, jeśli wybrane są oba typy. Każdy oddział ma wspólne cele, przegrupowuje się w przypadku znacznej separacji i czeka na swoich członków.

Kawaleria wykorzystuje w grze formację zamkniętej kolumny. Statki nie mogą korzystać z formacji lądowych, dlatego drużyny morskie korzystają z ruchu grup statków rodzimych w kierunku wspólnych miejsc docelowych. Oddzielne aktywacje tworzą niezależne drużyny. Piechota, cywile, handlarze konni, łodzie rybackie, statki handlowe, inne okręty wojenne i jednostki zagraniczne zachowują swoje dotychczasowe zadania.

## Zatrzymaj lub przekieruj

Kliknij ponownie **AUTO**, gdy wybrane kwalifikujące się jednostki już eksplorują. Podpowiedź zmieni się na **Zatrzymaj zwiad automatyczny**. Zwykłe polecenia ręczne również anulują eksplorację dla odbiorców. Dowodzenie jednym członkiem pozostawia resztę tego oddziału i inne oddziały aktywne.

## Limity

Mod nigdy nie ujawnia ukrytego terenu, nie odczytuje ukrytych głębokości wody ani własności wroga. Do celów morskich potrzebny jest co najmniej jeden metr wody i już zbadany margines odpowiadający prześwitowi ruchu statków. Kwalifikują się morza, dostępne rzeki i jeziora; to jest filtr wody, a nie detektor słonej wody. Statki nigdy nie eksplorują lądu, a kawaleria nigdy nie eksploruje wody.

Natywne wyszukiwanie ścieżek obsługuje linie brzegowe, przeszkody i połączone trasy. Nieosiągalne miejsca docelowe są tymczasowo blokowane i próbowany jest inny cel. Mod nie umożliwia automatycznego zaokrętowania, rozładunku, łowienia ryb ani handlu, nie gwarantuje całkowitego pokrycia ani przetrwania zwiadowcy. Statek Zwiadowczy może już przewozić pasażerów; eksploracja ich nie zmienia.

Jeśli zwiadowca niespodziewanie się zatrzyma, zobacz [Rozwiązywanie problemów](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-pl).

## Automatyczne odzyskiwanie

Otwórz natywne opcje gry i wybierz kategorię AutoExplorer. Regeneracja jest domyślnie włączona dla posiadanych, możliwych do wyleczenia oddziałów i mieszkańców wioski, włączając w to jednostki, które nie eksplorują. Jednostka mająca lub mniej niż 30% zdrowia, biegnie w stronę najbliższego zgodnego własnego uzdrowiciela i czeka w zasięgu leczenia. Uzdrowiciel zachowuje się normalnie; mod nigdy nie kradnie sojuszniczego uzdrowiciela ani nie zastępuje ręcznych rozkazów uzdrowiciela.

Przy 85% zdrowia jednostka wznawia zapisaną kolejkę rozkazów, takich jak zbieranie, budowanie, ruch lub walka. Zamiast tego odkrywca ponownie dołącza do swojej pierwotnej drużyny. Zmień oba wartości procentowe lub wyłącz odzyskiwanie w opcjach. Limit wznowienia musi przekraczać limit wycofania; nieprawidłowe kombinacje używają 30% i 85%.

Bez uzdrowiciela w przypadku wystąpienia obrażeń jednostka zachowuje swoje aktualne rozkazy. Jeśli jego uzdrowiciel zniknie po rozpoczęciu odwrotu, szuka innego; jeśli żaden nie pozostanie, czeka, aż stanie się dostępny lub złożysz zamówienie ręczne. Ręczne polecenie anuluje odzyskiwanie i ma priorytet przez dziesięć sekund. Odzyskiwanie reaguje na zdarzenia uszkodzenia i włącza tę funkcję; nie skanuje w sposób ciągły bezczynnych armii. Natywne wyszukiwanie ścieżki nadal określa, czy uzdrowiciel jest osiągalny. Powrót do zdrowia nie gwarantuje przeżycia.

## Tryby i status eksploracji

Przycisk trybu przełącza całą wybraną aktywną drużynę przez te tryby. Wybranie jednego członka drużyny powoduje zmianę tego oddziału; oddzielne oddziały lądowe i morskie pozostają oddzielne. Kategoria opcji ustawia wartość domyślną dla nowych drużyn.

| Tryb | Preferencje routingu |
| --- | --- |
| Zrównoważony | pobliskie granice obciążone otaczającą niezbadaną przestrzenią. |
| W pobliżu | najbliższą znaną granicę, aby najpierw objąć otaczający obszar. |
| Długi dystans | dalej znane granice, aby szybciej rozszerzyć harcerstwo. |

Tryby zmieniają preferencje miejsca docelowego, a nie prędkość ruchu, widoczność czy kwalifikowalność terenu. Kawaleria nadal pozostaje na lądzie, a statki zwiadowcze na wodzie. Etykietka AUTO informuje o eksploracji, przegrupowaniu, unikaniu niebezpieczeństwa, oczekiwaniu na inną trasę lub braku osiągalnej granicy. Ikona leczenia informuje o wycofaniu się, odzyskaniu zdrowia lub oczekiwaniu na uzdrowiciela dla wybranych leczących się jednostek.

## Powiadomienia o odkryciach

Aktywni odkrywcy mogą zgłaszać żywność, ryby, drewno, kamień, metal i widoczne centra obywatelskie wroga na czacie lokalnym, podając współrzędne mapy. Wyłącz te powiadomienia w opcjach AutoExplorera. Kwalifikują się tylko byty aktualnie widoczne w wizji odkrywcy; zamglone i ukryte podmioty nie są sprawdzane. Powiadomienia są dostępne lokalnie dla gracza, a nie wiadomości wysyłane do przeciwników.

Pierwszy skan ustanawia linię bazową. Kolejne skanowanie odbywa się co dwie sekundy symulacji, łączy zasoby tego samego rodzaju w komórkach siatki o średnicy 128 metrów, nadaje priorytet centrom wroga i emituje maksymalnie jedno powiadomienie co piętnaście sekund. Odkrycia w czasie odnowienia są łączone bez opóźnionej powodzi. Rekord wynosi 1024 obszary na gracza. Powiadomienia oznaczają pierwszą obserwację przez aktywnych odkrywców i niekoniecznie są to zasoby, których gracz nigdy wcześniej nie widział.

## Kolekcja skarbów

Aktywni odkrywcy automatycznie zbierają pobliskie widoczne skarby, w tym skrzynie z zasobami, pływający ładunek i kolekcjonerskie wraki statków. Jest to domyślnie włączone i można je wyłączyć w opcjach AutoExplorera. Obiekty muszą posiadać natywny komponent skarbu; dekoracyjne wraki, kopalnie, lasy i zwykłe zasoby do gromadzenia nie kwalifikują się.

Jeden uprawniony członek zbiera, podczas gdy reszta drużyny czeka. Najbliższy osiągalny skarb i kolekcjoner są wybierani razem, z deterministycznymi powiązaniami identyfikatora jednostki. Oddziały kawalerii i marynarki mają oddzielne cele i rezerwują skarby, aby uniknąć wysyłania wielu własnych oddziałów do tej samej nagrody. Kolekcja wykorzystuje natywne zdolności gry, czas i nagrodę. Żadne zasoby nie są tworzone bezpośrednio przez mod.

Kwalifikują się tylko skarby neutralne lub własne, które są aktualnie widoczne w polu widzenia odkrywcy, w odległości maksymalnie 64 metrów. Terytorium wroga jest wykluczone. Wbudowana dostępność ruchu utrzymuje kawalerię na lądzie, a statki na żeglownych wodach, łącznie z zbieraniem ładunków z krawędzi dużego wraku, jeśli jest to możliwe. Widoczność jest sprawdzana przed docelowymi metadanymi. Podpowiedź AUTO pokazuje stan kolekcji.

Po odebraniu, zajęciu lub zaginięciu celu lub anulowaniu oddział wznawia rozpoznanie i w razie potrzeby przegrupowuje się. Polecenia ręczne, przywracanie uzdrowicieli i natywne uniki mają pierwszeństwo. Wyłączenie zbierania kończy aktywne objazdy. Wyszukiwania uruchamiane są raz na sekundę symulacji na aktywną drużynę, przy użyciu istniejącego licznika czasu eksploracji. Zablokowany objazd zostaje porzucony po dziesięciu sekundach bez postępu lub ogólnie po trzydziestu sekundach; cele, którym się nie powiodło, czekają sześćdziesiąt sekund przed ponowną próbą, przy czym na drużynę przypada maksymalnie 128 ponownych prób.
