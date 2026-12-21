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
