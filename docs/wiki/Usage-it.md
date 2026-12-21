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

## Ripristino automatico

Apri le opzioni del gioco nativo e seleziona la categoria AutoExplorer. Il recupero è abilitato per impostazione predefinita per le truppe curabili e gli abitanti dei villaggi posseduti, comprese le unità che non stanno esplorando. Con una salute pari o inferiore al 30%, un'unità corre verso il proprio guaritore compatibile più vicino e attende entro il raggio di guarigione. Il guaritore mantiene il suo comportamento normale; la mod non ruba mai un guaritore alleato né sostituisce gli ordini manuali di un guaritore.

All'85% di salute, l'unità riprende la coda degli ordini salvati, come raccolta, costruzione, movimento o combattimento. Un esploratore si unisce invece alla sua squadra originale. Modifica entrambe le percentuali o disabilita il ripristino nelle opzioni. Il limite di ripresa deve superare il limite di ritirata; le combinazioni non valide utilizzano 30% e 85%.

Senza un guaritore quando si verifica un danno, l'unità mantiene i suoi ordini attuali. Se il suo guaritore scompare dopo l'inizio della ritirata, ne cerca un altro; se non ne rimane nessuno, attende finché non ne diventa disponibile uno o finché non si impartisce un ordine manuale. Un comando manuale annulla il ripristino e ha la priorità per dieci secondi. Il ripristino reagisce agli eventi di danno e abilita la funzionalità; non scansiona continuamente gli eserciti inattivi. Il pathfinding nativo determina comunque se un guaritore è raggiungibile. Il recupero non può garantire la sopravvivenza.

## Modalità e stato di esplorazione

Il pulsante modalità fa scorrere l'intera squadra attiva selezionata attraverso queste modalità. La selezione di un membro della squadra cambia quella squadra; le squadre terrestri e navali separate rimangono separate. La categoria delle opzioni imposta l'impostazione predefinita per le nuove squadre.

| Modalità | Preferenza di percorso |
| --- | --- |
| Equilibrato | frontiere vicine appesantite dallo spazio circostante inesplorato. |
| Nelle vicinanze | frontiera conosciuta più vicina per coprire prima l’area circostante. |
| Lunga distanza | frontiere più lontane per espandere prima lo scouting. |

Le modalità cambiano la preferenza della destinazione, non la velocità di movimento, la visibilità o l'idoneità del terreno. La cavalleria rimane ancora sulla terraferma e le navi da ricognizione sull'acqua. Il tooltip AUTO segnala l'esplorazione, il raggruppamento, la fuga dal pericolo, l'attesa di un altro percorso o l'assenza di una frontiera raggiungibile. Un'icona di guarigione segnala la ritirata, il recupero della salute o l'attesa di un guaritore per le unità in recupero selezionate.

## Avvisi di ritrovamento

Gli esploratori attivi possono segnalare cibo, pesce, legno, pietra, metallo e centri civici nemici visibili nella chat locale, con le coordinate della mappa. Disabilita questi avvisi nelle opzioni di AutoExplorer. Soltanto le entità attualmente visibili nella visione di un esploratore si qualificano; le entità offuscate e nascoste non vengono ispezionate. Gli avvisi sono locali per il giocatore, non i messaggi inviati agli avversari.

La prima scansione stabilisce una linea di base. Le scansioni successive vengono eseguite ogni due secondi di simulazione, uniscono risorse dello stesso tipo all'interno di celle della griglia di 128 metri, danno priorità ai centri nemici ed emettono al massimo un avviso ogni quindici secondi. Le scoperte durante il tempo di recupero vengono unite senza un'ondata ritardata. Il record è limitato a 1.024 aree per giocatore. Gli avvisi indicano la prima osservazione da parte degli esploratori attivi, non necessariamente una risorsa che il giocatore non ha mai visto prima.

## Collezione di tesori

Gli esploratori attivi raccolgono automaticamente i tesori visibili nelle vicinanze, inclusi forzieri di risorse, carichi galleggianti e relitti collezionabili. Questo è abilitato per impostazione predefinita e può essere disabilitato nelle opzioni di AutoExplorer. Gli oggetti devono avere la componente tesoro nativa; i relitti decorativi, le miniere, le foreste e le normali risorse raccogliebili non sono idonei.

Un membro idoneo ritira mentre il resto della squadra aspetta. Il tesoro e il collezionista più vicini raggiungibili vengono selezionati insieme, con legami deterministici di identificazione dell'entità. Le squadre di cavalleria e navali mantengono bersagli separati e riservano tesori per evitare di inviare più squadre alla stessa ricompensa. La raccolta utilizza l'abilità, il tempo e la ricompensa nativi del gioco. Nessuna risorsa viene creata direttamente dal mod.

Sono idonei solo i tesori neutrali o personali attualmente visibili nel campo visivo dell'esploratore, a una distanza massima di 64 metri. Il territorio nemico è escluso. La raggiungibilità del movimento nativo mantiene la cavalleria a terra e le navi in ​​acque navigabili, inclusa la raccolta dal bordo di un grande relitto quando raggiungibile. La visibilità viene controllata prima dei metadati di destinazione. La descrizione comando AUTO mostra lo stato della raccolta.

Dopo la raccolta, un bersaglio catturato o scomparso o una cancellazione, la squadra riprende l'esplorazione e si raggruppa se necessario. I comandi manuali, il recupero del guaritore e l'evasione nativa hanno la priorità. La disabilitazione della raccolta termina le deviazioni attive. Le ricerche vengono eseguite una volta al secondo di simulazione per squadra attiva utilizzando il timer di esplorazione esistente. Una deviazione bloccata viene abbandonata dopo dieci secondi senza progressi, o trenta secondi in totale; i bersagli falliti aspettano sessanta secondi prima di riprovare, con un massimo di 128 tentativi per squadra.

## Memoria di pericoli e minacce visibili

Aprire le opzioni di AutoExplorer per configurare le due protezioni indipendenti. Entrambi sono abilitati per impostazione predefinita. La memoria dei danni registra il punto in cui un esploratore attivo è stato ferito, anche se l'attaccante era nascosto; non individua mai l'aggressore. Le memorie della terra e dell'acqua sono separate. Nuovi danni rinfrescano l'area. La disabilitazione della memoria cancella i suoi record.

| Impostazione | Predefinito | Valori consentiti |
| --- | --- | --- |
| Durata della memoria del danno | 120 secondi | Da 15 a 600 secondi |
| Raggio dell'area danneggiata | 48 metri | da 16 a 128 metri |
| Margine extra del raggio di attacco nemico | 24 metri | da 8 a 64 metri |

La valutazione del rischio visibile prende in considerazione le unità nemiche e le strutture armate che possono danneggiare l'esploratore, inclusi singoli soldati, gruppi, torri e fortezze. Le abilità di sola cattura e di solo massacro non contano. Il raggio di evitamento include la portata dell'arma, le dimensioni delle unità e delle strutture e il margine configurato. Le minacce in movimento o appena nascoste vengono rivalutate ogni secondo della simulazione; le posizioni nemiche nascoste non vengono mai seguite.

Gli esploratori rifiutano destinazioni e segmenti di waypoint diritti che attraversano cerchi di pericolo. Se già esposto, la squadra cerca prima una via d'uscita verso il terreno esplorato. Se non è disponibile alcun percorso sicuro noto, la descrizione comando AUTO segnala che è in attesa di un percorso più sicuro. L'esplorazione rimane abilitata e riprova una volta al secondo quando le minacce si spostano o i ricordi scadono. Le deviazioni del tesoro e il raggruppamento utilizzano gli stessi controlli di rischio.

I comandi manuali e il recupero del guaritore mantengono la priorità e il loro comportamento di movimento nativo. Le tutele si applicano all'esplorazione, non agli ordini impartiti manualmente o al percorso di ritirata del guaritore. Modificare le soglie o disattivare una delle protezioni se un passaggio stretto rimane bloccato. La modifica della durata della memoria influisce sui nuovi record di danni; il raggio si applica anche ai record esistenti.

I controlli del rischio utilizzano i nemici attualmente visibili entro 192 metri dagli esploratori attivi, fino a 64 aree di minaccia per dominio di movimento e al massimo 64 aree di danno ricordate per giocatore. Le posizioni dei danni vengono unite in celle di 32 metri. I controlli sono euristici conservativi per la selezione del waypoint. Il pathfinding nativo gestisce ancora il terreno e gli ostacoli e può piegare un percorso; questi controlli non garantiscono la sopravvivenza né prevedono rinforzi invisibili.

## Percorsi di squadra complementari

Inizia l'esplorazione separatamente per ogni squadra che desideri coordinare. Le unità attivate insieme rimangono una squadra per dominio di movimento. Diverse squadre di terra preferiscono aree diverse; le squadre navali si coordinano con le altre squadre navali in modo indipendente. La funzionalità è abilitata per impostazione predefinita nelle opzioni di AutoExplorer.

| Impostazione | Predefinito | Valori consentiti |
| --- | --- | --- |
| Separazione esplorativa desiderata | 96 metri | da 48 a 240 metri |
| Memoria di copertura recente | 90 secondi | Da 15 a 300 secondi |

Le nuove destinazioni preferiscono aree lontane dagli obiettivi delle altre squadre e corridoi con percorsi rettilinei. Le posizioni recenti visitate da altre squadre ricevono una preferenza di evitamento minore. Una squadra non penalizza la propria scia. I primi 32 metri di ciascun corridoio previsto sono esclusi dal confronto dei corridoi, consentendo ai gruppi di lasciare la stessa base. Gli obiettivi influenzano ancora la selezione dell'area lì.

Si tratta di preferenze piuttosto che di territori esclusivi. Se è disponibile solo una frontiera sicura o un passaggio stretto, le squadre possono condividerlo invece di fermarsi. Si applicano ancora le modalità di routing esistenti. La coordinazione non divide una squadra, non unisce squadre, non rivela terreni nascosti o garantisce zero sovrapposizioni. Il pathfinding nativo può aggirare gli ostacoli e utilizzare passaggi condivisi.

Le prove di pericolo, l'evasione nativa, il recupero del guaritore e i comandi manuali mantengono la priorità. Le squadre esposte ignorano la coordinazione durante la fuga. Le squadre che si fermano per guarire, raggrupparsi, mettere in pericolo o raccogliere tesori rilasciano le loro rivendicazioni di frontiera in tempo reale; la copertura recentemente osservata rimane fino alla scadenza. La proprietà del tesoro e le prenotazioni della raccolta mantengono il comportamento esistente.

Disabilitare i percorsi complementari per rimuovere le preferenze di aree e corridoi e cancellare la memoria di copertura. Rimane la vecchia modalità di evitamento della destinazione esatta. Le modifiche si applicano quando viene pianificata la destinazione successiva, senza interrompere costantemente le squadre in movimento. Le modifiche alla durata della copertura influiscono sui campioni nuovi o aggiornati. Le modifiche alla separazione influiscono sulla scelta della destinazione successiva.

La copertura campiona le posizioni effettive degli esploratori posseduti una volta al secondo della simulazione in celle da 48 metri, con un massimo di 256 record per giocatore e un'identità di gruppo separata in ciascun record. I record scaduti scompaiono automaticamente. La memoria di copertura registra le posizioni osservate, non le destinazioni non visitate. La coordinazione non legge mai i metadati nemici o il terreno nascosto.
