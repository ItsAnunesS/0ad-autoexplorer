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

## Pamięć o niebezpieczeństwach i widoczne zagrożenia

Otwórz opcje AutoExplorera, aby skonfigurować dwa niezależne zabezpieczenia. Obydwa są domyślnie włączone. Zapisy pamięci uszkodzeń, w których aktywny odkrywca został ranny, nawet jeśli atakujący był ukryty; nigdy nie lokalizuje napastnika. Pamięci lądowe i wodne są oddzielne. Nowe obrażenia odświeżają obszar. Wyłączenie pamięci kasuje jej zapisy.

| Ustawienie | Domyślne | Dozwolone wartości |
| --- | --- | --- |
| Czas trwania pamięci obrażeń | 120 sekund | 15 do 600 sekund |
| Promień obszaru obrażeń | 48 metrów | 16 do 128 metrów |
| Dodatkowy margines zasięgu ataku wroga | 24 metry | 8 do 64 metrów |

Widoczna ocena ryzyka uwzględnia jednostki wroga i struktury zbrojne, które mogą uszkodzić odkrywcę, w tym pojedynczych żołnierzy, grupy, wieże i fortece. Zdolności służące wyłącznie do chwytania i zabijania nie liczą się. Promień unikania obejmuje zasięg broni, rozmiary jednostek i struktur oraz skonfigurowany margines. Poruszające się lub nowo ukryte zagrożenia są poddawane ponownej ocenie co sekundę w symulacji; ukryte pozycje wroga nigdy nie są śledzone.

Odkrywcy odrzucają cele i proste segmenty punktów trasy, które przecinają niebezpieczne kręgi. Jeśli został już odsłonięty, oddział najpierw szuka zewnętrznej drogi do zbadanego terenu. Jeśli nie jest dostępna żadna bezpieczna znana trasa, podpowiedź AUTO informuje, że urządzenie oczekuje na bezpieczniejszą trasę. Eksploracja pozostaje włączona i ponawia próbę raz na sekundę w miarę przemieszczania się zagrożeń lub wygaśnięcia pamięci. Objazdy i przegrupowania skarbów korzystają z tych samych kontroli ryzyka.

Polecenia ręczne i przywracanie uzdrowiciela zachowują priorytet i natywne zachowanie ruchu. Zabezpieczenia dotyczą eksploracji, a nie rozkazów wydawanych ręcznie lub trasy odwrotu uzdrowicieli. Zmień progi lub wyłącz którekolwiek zabezpieczenie, jeśli wąskie przejście pozostaje zablokowane. Zmiana czasu trwania pamięci wpływa na nowe zapisy obrażeń; promień dotyczy również istniejących rekordów.

Kontrole ryzyka wykorzystują aktualnie widocznych wrogów w promieniu 192 metrów od aktywnych odkrywców, do 64 obszarów zagrożenia na domenę ruchu i maksymalnie 64 zapamiętane obszary obrażeń na gracza. Lokalizacje uszkodzeń są łączone w 32-metrowe komórki. Kontrole opierają się na konserwatywnej heurystyce wyboru punktu trasy. Natywne wyszukiwanie ścieżki nadal uwzględnia teren i przeszkody i może zakrzywiać trasę; kontrole te nie gwarantują przetrwania ani nie przewidują niewidzialnych posiłków.

## Uzupełniające trasy drużyn

Rozpocznij eksplorację osobno dla każdej drużyny, którą chcesz koordynować. Jednostki aktywowane razem pozostają jednym oddziałem na domenę ruchu. Różne drużyny lądowe preferują różne obszary; oddziały marynarki wojennej niezależnie koordynują działania z innymi oddziałami marynarki wojennej. Ta funkcja jest domyślnie włączona w opcjach AutoExplorera.

| Ustawienie | Domyślne | Dozwolone wartości |
| --- | --- | --- |
| Pożądana separacja poszukiwań | 96 metrów | 48 do 240 metrów |
| Ostatnie wspomnienie z relacji | 90 sekund | 15 do 300 sekund |

Nowe miejsca docelowe preferują obszary oddalone od celów innych drużyn i proste korytarze tras. Niedawne pozycje odwiedzane przez inne drużyny mają mniejszą preferencję unikania. Oddział nie karze własnego śladu. Z porównania korytarzy wyłączone są pierwsze 32 metry każdego planowanego korytarza, co umożliwia grupom opuszczenie tej samej bazy. Cele w dalszym ciągu wpływają na wybór obszaru.

Są to raczej preferencje niż terytoria wyłączne. Jeśli dostępna jest tylko jedna bezpieczna granica lub wąskie przejście, drużyny mogą je dzielić zamiast się zatrzymywać. Istniejące tryby routingu nadal obowiązują. Koordynacja nie dzieli oddziału, nie łączy oddziałów, nie ujawnia ukrytego terenu ani nie gwarantuje zerowego nakładania się. Natywne wyszukiwanie ścieżki może ominąć przeszkody i korzystać ze wspólnych przejść.

Sprawdzanie zagrożeń, natywne uniki, przywracanie uzdrowicieli i polecenia ręczne zachowują priorytet. Odsłonięte oddziały ignorują koordynację podczas ucieczki. Oddziały, które zatrzymują się w celu leczenia, przegrupowania, zagrożenia lub zebrania skarbów, rezygnują ze swoich roszczeń do granicy na żywo; niedawno zaobserwowany zasięg pozostaje do wygaśnięcia. Własność skarbów i rezerwacje dotyczące kolekcji zachowują dotychczasowe zachowanie.

Wyłącz trasy uzupełniające, aby usunąć preferencje obszaru i korytarza oraz wyczyścić pamięć zasięgu. Starsze unikanie dokładnego celu pozostaje. Zmiany obowiązują, gdy planowany jest następny cel, bez ciągłego przerywania poruszających się oddziałów. Zmiany czasu trwania ochrony wpływają na nowe lub odświeżone próbki. Zmiany separacji wpływają na wybór kolejnego miejsca docelowego.

Próbki pokrycia faktycznie posiadanych pozycji odkrywców raz na sekundę symulacji w 48-metrowych komórkach, z maksymalnie 256 rekordami na gracza i oddzielną tożsamością grupy w każdym rekordzie. Wygasłe rekordy znikają automatycznie. Pamięć zasięgu rejestruje zaobserwowane pozycje, a nie nieodwiedzone miejsca docelowe. Koordynacja nigdy nie odczytuje metadanych wroga ani ukrytego terenu.
