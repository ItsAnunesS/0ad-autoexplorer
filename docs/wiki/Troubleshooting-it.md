<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/header.svg?v=43bc787100d8" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/download.svg?v=6027ef7765c5" width="180" alt="Scarica"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/guide.svg?v=4dab5888279c" width="180" alt="Leggi la guida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/issues.svg?v=e1982647a281" width="180" alt="Segnala un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/contribute.svg?v=4a01cd88f05f" width="180" alt="Contribuisci"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/it.svg" width="34" height="26" alt="Italiano" title="Italiano"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Lingue">🌐</a></p>

<!-- presentation:end -->

# Risoluzione dei problemi

## Pulsante AUTO mancante

Verifica che Auto Explorer sia abilitato dopo il gioco base, riavvia e seleziona la cavalleria posseduta o una nave da ricognizione. Sono escluse le altre navi, i commercianti a cavallo e le unità terrestri non di cavalleria. Le selezioni miste mostrano il comando quando sono presenti osservatori idonei. Il badge potrebbe essere tradotto nella tua lingua di gioco.

## Mod incompatibile o mancante

Utilizzare 0 A.D. 0.28.0. Abilita insieme il gioco base e Auto Explorer. Per le installazioni manuali, conferma che `local-autoscout/mod.json` esiste direttamente nella directory mods dell'utente. Scarica la versione corrispondente invece di modificare i metadati delle dipendenze.

## L'esploratore fa una pausa o si ferma

Una squadra può attendere il raggruppamento, un membro bloccato o un percorso. Un ordine manuale annulla l'esplorazione per i suoi destinatari. L’esplorazione completa o la mancanza di destinazioni accessibili possono fermarlo. La cavalleria non può attraversare l'acqua. Le navi da ricognizione richiedono acque sufficientemente profonde con un margine esplorato vicino ai loro bersagli e non possono attraversare la terra tra mari o laghi sconnessi. Una squadra navale può anche aspettare un membro più lento. Consulta [Utilizzo](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-it) per il comportamento previsto.

Se l'esplorazione si interrompe ripetutamente nonostante l'accesso a terreni inesplorati e l'assenza di comandi manuali, segnala la mappa, le versioni del gioco e delle mod, le unità selezionate, i passaggi di riproduzione e i registri pertinenti. Non dare per scontato che ogni arresto abbia la stessa causa.

## Il programma di aggiornamento salta una versione

Chiudi il gioco dopo aver salvato, quindi esegui `--check` o `--update`. Controlla la connettività e la compatibilità del gioco. Un programma di aggiornamento host v0.2.0 necessita di reinstallazione manuale prima di poter accettare i cataloghi di traduzione. Gli aggiornamenti non riusciti preservano la mod installata. Vedi [Aggiornamenti automatici](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-it).

## Problemi di posizione del mouse o di grafica

Questa mod non configura il ridimensionamento del display, la modalità finestra, i driver o la selezione della GPU. Questi problemi richiedono una diagnosi separata del gioco e del desktop. Segnala la tua piattaforma, versione del gioco, modalità di visualizzazione, risoluzione, ridimensionamento e se il problema si verifica anche con Auto Explorer disabilitato. Non sostituire le impostazioni grafiche come scorciatoia per la risoluzione dei problemi della mod.

## Registri e supporto

Nel profilo Linux Flatpak standard, i log si trovano solitamente in `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. I percorsi personalizzati possono differire. Esamina i log prima di condividerli e rimuovi i dati personali. Utilizzare i [modelli di problemi](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) per rapporti riproducibili.

## Un'unità ferita non si ritira né riprende

Controlla le opzioni di AutoExplorer, le soglie di salute e se un proprio guaritore può curare quell'unità. I comandi manuali sopprimono la ritirata per dieci secondi. La guarigione non inizia senza un guaritore compatibile. Utilizza la corsa e l'individuazione del percorso nativi, quindi un guaritore irraggiungibile o occupato può ritardare la guarigione. Se tutti i guaritori scompaiono durante il recupero, l'unità attende; emettere un ordine di prendere immediatamente il controllo. Il lavoro salvato riprende solo dopo la soglia di ripristino configurata. La disabilitazione del ripristino riprende le attività salvate.

## Troppi avvisi o percorsi di esplorazione inaspettati

Disabilita gli avvisi di rilevamento o scegli una modalità predefinita diversa nelle opzioni di AutoExplorer. Il comando modalità cambia insieme una squadra attiva; il suo tooltip mostra le preferenze attuali. Le rotte a lunga distanza favoriscono le frontiere conosciute più lontane e non possono attraversare terreni proibiti o rivelare informazioni nascoste.

## Un baule o un relitto non vengono raccolti

Abilita la raccolta automatica del tesoro nelle opzioni di AutoExplorer e attiva l'esplorazione. Si qualificano solo i veri tesori nativi; un relitto decorativo o un deposito di risorse ordinarie non possono essere raccolti in questo modo. Il bersaglio deve essere attualmente visibile, neutrale o posseduto, all'interno del raggio di ricerca, fuori dal territorio nemico e raggiungibile dalla classe di movimento nativa di quell'esploratore. Una cassa sull'acqua ha bisogno di un raccoglitore navale raggiungibile; la cavalleria non può attraversare il mare.

Un'unità che recupera salute o evita il pericolo non raccoglie. Un'altra squadra potrebbe già riservare il bersaglio. I percorsi in stallo scadono e attendono sessanta secondi prima di riprovare. Un giocatore concorrente può raccogliere per primo lo stesso tesoro; la gestione nativa delle ricompense previene la duplicazione delle ricompense.

## Gli esploratori aspettano una rotta più sicura

Controlla la presenza di nemici armati visibili nelle vicinanze o di danni recenti all'esploratore. La squadra rimane abilitata durante l'attesa e riprova dopo che una minaccia si sposta, viene nascosta o un'area ricordata scade. Un forziere può essere raggiungibile ma rifiutato perché il suo percorso attraversa un pericolo. I comandi manuali nativi prendono sempre il controllo immediatamente.

Le opzioni di AutoExplorer disabilitano in modo indipendente la memoria dei danni e l'evitamento visibile dei nemici. La memoria predefinita è 120 secondi e 48 metri; i nemici visibili ottengono un margine di 24 metri oltre la portata dell'arma più spazio per l'impronta. Se lo si desidera, abbassare questi valori per passaggi stretti. La disabilitazione della memoria cancella i suoi record. Il recupero presso un guaritore mantiene la priorità e non viene reindirizzato da queste misure di salvaguardia dell'esplorazione.

## Le squadre condividono comunque un percorso o un'area

Creare attivazioni di esplorazione separate; le unità attivate insieme appartengono alla stessa squadra per dominio di movimento. Le squadre di terra e d'acqua si coordinano separatamente. Aumenta la separazione o la memoria di copertura desiderata nelle opzioni di AutoExplorer se desideri una separazione dell'area più forte.

Il servizio preferisce destinazioni e corridoi complementari senza riservare territori esclusivi. Passaggi stretti, frontiere sicure limitate, individuazione del percorso nativo e fughe di sicurezza possono ancora sovrapporsi. Una squadra in movimento adotta le preferenze aggiornate alla successiva scelta della destinazione. Le squadre in pausa rilasciano sinistri in tempo reale, mentre le posizioni già rilevate rimangono in memoria di copertura fino alla scadenza. La disabilitazione dei percorsi complementari cancella la memoria e ripristina le preferenze di percorso precedenti.
