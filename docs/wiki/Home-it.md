<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/hero.svg?v=28a29e017a4e" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/download.svg?v=6027ef7765c5" width="180" alt="Scarica"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/guide.svg?v=4dab5888279c" width="180" alt="Leggi la guida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/issues.svg?v=e1982647a281" width="180" alt="Segnala un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/contribute.svg?v=4a01cd88f05f" width="180" alt="Contribuisci"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/it.svg" width="34" height="26" alt="Italiano" title="Italiano"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Lingue">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/scout.svg?v=e371de20ceb8" width="270" alt="Un esploratore"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/squad.svg?v=5d57d2617b75" width="270" alt="Muoversi insieme"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/control.svg?v=ec9d8808bcfa" width="270" alt="Mantieni il controllo"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer aggiunge l'esplorazione automatica per la cavalleria posseduta e le navi da ricognizione in **0 A.D. 0.28.0**. Invia uno scout o selezionane diversi da esplorare insieme. Questa mod della comunità indipendente è autorizzata dal MIT.

## Inizia da qui

| Documentazione | Scopo |
| --- | --- |
| [Installazione](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-it) | installa la mod e abilita le sue dipendenze. |
| [Utilizzo](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-it) | esplora da solo, usa le squadre e riprendi il controllo manuale. |
| [Aggiornamenti automatici](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-it) | integrazione opzionale del launcher Linux Flatpak. |
| [Risoluzione dei problemi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-it) | comandi mancanti, mod incompatibili ed esplorazione interrotta. |
| [Localizzazione](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-it) | traduzioni di giochi e pagine Wiki tradotte. |
| [Sviluppo](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it) | architettura, test, contributi e rilasci. |

## Comportamento supportato

Possono esplorare solo la cavalleria e le navi possedute con entrambe le classi `Ship` e `ScoutShip`. Sono esclusi i commercianti a cavallo, i pescherecci, le navi mercantili, le altre navi da guerra e le unità straniere. Le selezioni miste creano squadre terrestri e navali separate e lasciano unità non idonee ai compiti esistenti. I comandi manuali annullano l'esplorazione solo per i relativi destinatari.

Le squadre di terra utilizzano la formazione a colonne chiuse del gioco. Le squadre navali condividono le destinazioni attraverso il movimento delle navi native e aspettano o si raggruppano per stare insieme. Gli esploratori seguono i confini del terreno già esplorato senza rivelare informazioni nascoste. Le navi prendono di mira acque profonde almeno un metro con un margine costiero esplorato, compresi mari, fiumi e laghi accessibili. Il pathfinding nativo gestisce percorsi e ostacoli; le destinazioni bloccate vengono ritentate. Le truppe curabili e gli abitanti dei villaggi di loro proprietà possono ritirarsi automaticamente presso il proprio guaritore compatibile più vicino al 30% di salute e riprendere le loro attività precedenti all'85%. Sia i limiti che la funzionalità sono configurabili. Gli esploratori mettono in pausa l'esplorazione durante il recupero, quindi si uniscono alla squadra. Tre modalità di instradamento, stato di selezione e avvisi di rilevamento visibili aiutano a gestire lo scouting. Il multiplayer rimane non convalidato e richiede mod corrispondenti.

La raccolta automatica del tesoro è abilitata per gli esploratori attivi. Un membro della squadra raccoglie forzieri visibili, carichi e tesori di relitti nelle vicinanze che il movimento nativo può raggiungere, quindi si unisce all'esplorazione. Disabilita la raccolta nelle opzioni di AutoExplorer. I relitti decorativi e i depositi di risorse ordinarie non sono tesori.

La memoria dei danni e la valutazione del rischio nemico visibile aiutano gli esploratori a evitare aree pericolose e deviazioni di tesori. Entrambi sono configurabili nelle opzioni di AutoExplorer. Se non esiste una destinazione sicura conosciuta, la squadra attende e riprova invece di terminare l'esplorazione.

Percorsi complementari aiutano squadre separate a coprire aree diverse. Le squadre di terra e d'acqua si coordinano in modo indipendente utilizzando le loro destinazioni attuali, i corridoi del percorso e i recenti movimenti osservati. Il coordinamento è abilitato per impostazione predefinita, con memoria di separazione e copertura configurabile; passaggi stretti e limitate frontiere sicure possono ancora essere condivisi.

## Lingue della documentazione

L'inglese è la documentazione predefinita e canonica. Il selettore della lingua fornisce gli stessi sette argomenti di documentazione in inglese americano e tutte le 27 lingue di traduzione supportate dal mod, incluso l'inglese britannico. Le edizioni Wiki utilizzano l'elenco delle impostazioni locali in `docs/wiki-locales.json`, confrontato con i cataloghi mod effettivi. Le pagine non cambiano automaticamente in base al tuo GitHub o alla lingua del gioco.

Nuove edizioni tradotte sono state prodotte con traduzione automatizzata e necessitano di revisione da parte di parlanti fluenti. I controlli di copertura e navigazione non dimostrano l'accuratezza linguistica.

[Versioni](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Codice sorgente](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Segnala un problema](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
