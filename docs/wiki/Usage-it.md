<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/header.svg?v=43bc787100d8" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/download.svg?v=6027ef7765c5" width="180" alt="Scarica"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/guide.svg?v=4dab5888279c" width="180" alt="Leggi la guida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/issues.svg?v=e1982647a281" width="180" alt="Segnala un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/contribute.svg?v=4a01cd88f05f" width="180" alt="Contribuisci"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/it.svg" width="34" height="26" alt="Italiano" title="Italiano"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Lingue">🌐</a></p>

<!-- presentation:end -->

# Utilizzo

## Uno scout

Seleziona un'unità di cavalleria o una nave da ricognizione posseduta e fai clic su **AUTO**. La descrizione comando è **Esplora automaticamente**. La cavalleria esplora la terra; Le navi da ricognizione esplorano l'acqua. Sono escluse le altre classi di navi. Gli esploratori utilizzano una posizione passiva e la loro posizione precedente viene ripristinata quando l'esplorazione si interrompe.

## Una squadra

Seleziona diverse unità idonee e fai clic una volta su **AUTO**. La descrizione comando è **Esplora automaticamente in gruppo**. Una attivazione crea una squadra di cavalleria e una squadra navale separata quando vengono selezionati entrambi i tipi. Ogni squadra condivide le proprie destinazioni, si raggruppa quando è ampiamente separata e attende i propri membri.

La cavalleria utilizza la formazione a colonne chiuse del gioco. Le navi non possono utilizzare formazioni di terra, quindi le squadre navali utilizzano il movimento del gruppo di navi native verso destinazioni comuni. Attivazioni separate creano squadre indipendenti. La fanteria, i civili, i commercianti a cavallo, i pescherecci, le navi mercantili, le altre navi da guerra e le unità straniere mantengono i loro compiti esistenti.

## Interrompi o reindirizza

Fai di nuovo clic su **AUTO** quando le unità idonee selezionate sono già in esplorazione. La descrizione comando diventa **Interrompi l’esplorazione automatica**. Anche i normali comandi manuali annullano l'esplorazione per i loro destinatari. Comandare un membro lascia attivi il resto della squadra e le altre squadre.

## Limiti

La mod non rivela mai il terreno nascosto né legge le profondità dell'acqua nascoste o la proprietà del nemico. Le destinazioni navali necessitano di almeno un metro d'acqua e di un margine già esplorato corrispondente all'autorizzazione al movimento delle navi. Mari, fiumi accessibili e laghi sono idonei; questo è un filtro per l'acqua, non un rilevatore di acqua salata. Le navi non esplorano mai la terra e la cavalleria non esplora mai l'acqua.

Il pathfinding nativo gestisce le coste, gli ostacoli e i percorsi collegati. Le destinazioni irraggiungibili vengono temporaneamente bloccate e viene tentata un'altra destinazione. La mod non imbarca, scarica, pesca o commercia automaticamente, né garantisce una copertura completa o la sopravvivenza di uno scout. Una Nave Esploratrice può già trasportare passeggeri; l'esplorazione non li cambia.

Se uno scout si interrompe inaspettatamente, vedere [Risoluzione dei problemi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-it).
