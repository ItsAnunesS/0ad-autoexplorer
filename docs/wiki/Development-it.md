<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/header.svg?v=43bc787100d8" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/download.svg?v=6027ef7765c5" width="180" alt="Scarica"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/guide.svg?v=4dab5888279c" width="180" alt="Leggi la guida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/issues.svg?v=e1982647a281" width="180" alt="Segnala un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/contribute.svg?v=4a01cd88f05f" width="180" alt="Contribuisci"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/it.svg" width="34" height="26" alt="Italiano" title="Italiano"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="Lingue">🌐</a></p>

<!-- presentation:end -->

# Sviluppo

Utilizza Node.js 24 e Python 3. Preferisci Docker per controlli locali riproducibili. La mod non ha dipendenze di runtime npm; gli strumenti di rilascio sono dipendenze di sviluppo bloccate.

## Architettura

| Percorso | Responsabilità |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilità del comando, selezione della cavalleria idonea e della nave da ricognizione e descrizioni comandi localizzate native |
| `mod/simulation/components/zz_local_autoscout.js` | Routing deterministico, squadre, cancellazione e query sullo stato della GUI attendibile |
| `mod/l10n/` | Cataloghi e modelli gettext nativi |
| `updater/` | Aggiornamento opzionale del launcher Flatpak esterno |
| `tests/` | Controlli su unità, packaging, aggiornamento, localizzazione e Wiki; sonde motore usa e getta |
| `docs/wiki/` | Revisione delle origini delle pagine Wiki, incluse tutte le edizioni locali supportate |

Riutilizza le API di movimento native. La cavalleria utilizza formazioni native; le navi utilizzano la formazione nulla e il movimento di gruppo distribuito nativo. Suddividere le selezioni miste in gruppi terrestri e navali indipendenti. Utilizzare l'autorizzazione alla classe di movimento di ciascuna nave e almeno un metro d'acqua nei campioni di destinazione noti; non ispezionare mai campioni nascosti del litorale. Il pathfinding nativo convalida i percorsi effettivi. Mantieni il timer di un giocatore condiviso e preserva lo stato di cavalleria salvato.

 Mantieni il routing deterministico, lo stato serializzabile e l'elaborazione limitata. Non ispezionare il terreno nascosto, impartire comandi a unità straniere o introdurre l'esecuzione di codici host scaricati.

## Controlli obbligatori

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Le modifiche alla simulazione richiedono anche un test 0 A.D. 0.28.0 reale, quando disponibile. `tests/naval-probe.js` gestisce tre navi da ricognizione effettive su `scenarios/treasure_islands`, controlla i bersagli acquatici, la coesione, il progresso dell'esplorazione, la separazione dalla cavalleria, gli ordini di pesca invariati e la cancellazione manuale parziale. Caricalo dopo il componente runtime in una modalità di test usa e getta e utilizza un profilo XDG isolato; non installare mai le sonde nel mod di produzione. Le sonde monouso non devono essere spedite. Esegui sondaggi di localizzazione quando si modifica l'integrazione della localizzazione nativa. Registra cosa è passato e cosa non è stato possibile eseguire.

## Ogni modifica del codice

Aggiungi test automatizzati significativi per il comportamento o il contratto modificato, inclusa la copertura della regressione per le correzioni. Aggiorna con la stessa modifica la documentazione esistente interessata e le pagine Wiki inglesi pertinenti. Aggiorna anche le loro controparti tradotte in ogni locale supportato. Questo requisito si applica anche alle modifiche interne: documentare contratti, vincoli o procedure di verifica rilevanti. La revisione del codice deve includere test, documentazione esistente e aggiornamenti Wiki. Il manifest locale del Wiki deve corrispondere ai cataloghi dei giochi; i test verificano anche esempi tecnici e navigazione linguistica.

Il repository principale memorizza le fonti Wiki per la revisione. Dopo che le modifiche stabili raggiungono `master`, un manutentore pubblica quelle pagine nel repository Git separato del Wiki e verifica le pagine live. Non trattare le modifiche relative al solo codice sorgente come una pubblicazione Wiki completata. La procedura di pubblicazione è in [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Uscite

`master` è stabile e `dev` è l'integrazione. Rimani nella tua filiale attuale a meno che non siano autorizzate modifiche alla filiale. Utilizzare Conventional Commits. L'elemento CI di successo su `master` utilizza release-it per determinare la versione, aggiornare i metadati e il registro delle modifiche, creare un tag e pubblicare risorse. Non eseguire manualmente il bumping delle versioni o dei tag di rilascio. I commit di sola documentazione non richiedono il rilascio del gioco.

Vedi [istruzioni sul repository](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) e [linee guida per il contributo](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Contratti di recupero e discovery

`mod/simulation/components/zz_local_recovery.js` racchiude le notifiche di integrità native e convalida i comandi delle impostazioni sincronizzate. I giocatori IA non sono interessati finché il comando delle loro impostazioni non consente il ripristino. Il recupero utilizza un timer giocatore condiviso separato da 500 millisecondi mentre esistono unità in sospeso o in recupero, con un massimo di 32 nuovi candidati per turno. I propri guaritori compatibili sono ordinati per ID entità per legami di distanza deterministici. Le code degli ordini nativi salvati sono copie profonde; la proprietà, la morte, il presidio, la cancellazione manuale e la partenza della formazione devono preservare i confini del controllo. Le unità completamente guarite rimangono idonee a completare il recupero anche se la salute nativa le segnala come inguaribili.

`mod/gui/options/zz_local_autoexplorer_options.js` aggiunge una categoria prima che le opzioni native vengano congelate. `mod/gui/session/zz_local_recovery.js` sincronizza le preferenze tramite comandi di rete, aggiunge l'interfaccia utente della modalità e dello stato di ripristino e traduce i messaggi completi. Il codice di simulazione non deve mai leggere direttamente le preferenze locali. La riproduzione ripetuta non pubblica comandi di preferenza.

`mod/simulation/components/zz_local_scout_notifications.js` interroga le identità vicine ma controlla la visibilità effettiva prima di ispezionare i metadati dell'entità. Le celle delle risorse e i limiti di notifica sono stati del giocatore serializzabili. L'individuazione è informativa e non può guidare il routing a stato nascosto. `tests/recovery.test.cjs` copre ripristino, ripresa, priorità manuale, convalida, serializzazione, modalità e privacy di rilevamento. `tests/recovery-probe.js` controlla la ritirata del guaritore reale, la guarigione nativa e la ripresa automatica degli ordini su `random/mainland` in un profilo isolato. Mantenere le sonde fuori dagli archivi delle versioni.

## Deviazioni del tesoro

`mod/simulation/components/zz_local_treasures.js` riutilizza il timer di esplorazione condiviso e la raccolta di tesori nativa. Le query spaziali restituiscono gli ID dei tesori vicini; la visibilità corrente deve precedere tutte le letture del componente di destinazione. La compatibilità dei collezionisti nativi, la raggiungibilità dei movimenti, la proprietà neutrale o propria e il territorio conosciuto vincolano i candidati. Gli ID entità interrompono i legami di distanza in modo deterministico. Le prenotazioni per gruppo impediscono la duplicazione dei propri incarichi senza unire le squadre di terra e d'acqua.

Lo stato del tesoro e le scadenze per i tentativi limitati sono semplici campi di gruppo serializzabili. Metti in coda una fermata nativa dopo la raccolta per evitare che il concatenamento predefinito di tesori nelle vicinanze del gioco ignori la selezione convalidata. La cancellazione non deve mai fermare un collezionista controllato manualmente, straniero, in guarigione o in fuga. Le impostazioni della GUI corrispondenti sono comandi sincronizzati e le vecchie impostazioni senza flag del tesoro mantengono abilitata la raccolta.

`tests/treasures.test.cjs` copre selezione, privacy, raggiungibilità, coordinamento della squadra, prenotazioni, interruzione, nuovi tentativi e stato salvato. `tests/treasure-probe.js` funziona su `scenarios/treasure_islands` in un profilo isolato, controlla due navi di cavalleria e due navi da ricognizione, raccoglie metallo, carico galleggiante e un relitto, verifica le ricompense native e conferma la ripresa dell'esplorazione. Non spedire mai le sonde.

## Pericolo osservato e valutazione del percorso

`mod/simulation/components/zz_local_scout_risk.js` esegue il wrapper delle modifiche di integrità native senza leggere le entità dell'aggressore. Solo gli esploratori di proprietà attiva registrano la propria posizione di danno. I record dei giocatori semplici utilizzano celle da 32 metri specifiche del dominio, tempi di scadenza della simulazione, un limite di 64 record e sfratto deterministico. Le impostazioni sono comandi sincronizzati convalidati; le vecchie impostazioni senza campi di rischio ricevono i valori predefiniti documentati.

Il timer di esplorazione condivisa aggiorna gli snapshot delle minacce visibili una volta al secondo. Le query spaziali native coprono 192 metri attorno agli esploratori attivi; la visibilità effettiva deve precedere tutte le letture dei componenti nemici. Proprietà del nemico, salute, attacchi dannosi supportati, compatibilità degli attacchi nativi, portata e impronte definiscono al massimo 64 cerchi per dominio. Non interrogare le posizioni nascoste degli attaccanti e non seguire i nemici annebbiati. Gli snapshot e la memoria del rischio devono sopravvivere alla serializzazione.

I test puramente circolari e dei segmenti convalidano il corridoio rettilineo proposto da ogni membro della squadra. La fuga verso l'esterno è consentita quando si è già all'interno di un cerchio; Restano escluse le destinazioni non sicure. Una squadra esposta può scegliere un punto di fuga intermedio esplorato senza richiedere una frontiera. Le squadre bloccate mantengono l'automazione e riprovano una volta al secondo. La selezione del tesoro, la raccolta attiva e il raggruppamento devono utilizzare gli stessi controlli del percorso preservando la priorità di evasione manuale, di guarigione e nativa. L'individuazione del percorso nativo può aggirare gli ostacoli; questo è un filtraggio dei waypoint piuttosto che un pathfinder sostitutivo.

`tests/risk.test.cjs` copre i limiti di visibilità, proprietà, compatibilità di attacco, impronte, attraversamenti di percorsi, fuga, attesa, scadenza, limiti di stato, serializzazione e interruzione del tesoro. `tests/risk-probe.js` funziona su `random/mainland` in un profilo isolato 0 d.C. 0.28.0. Utilizza due unità di cavalleria e una vera torre di difesa nemica, controlla il rilevamento nativo, le destinazioni sicure o l'attesa della squadra, la memoria dei danni, la scadenza e la cancellazione manuale parziale. Non spedire mai le sonde.

## Contratti di tratta complementari

`mod/simulation/components/zz_local_scout_coordination.js` crea preferenze di percorso transitorio per dominio dalle destinazioni di frontiera attive di altre squadre di proprietà e dalle posizioni attuali. I membri in guarigione, in evasione, in raggruppamento, in tesoro, bloccati, invalidi e stranieri non devono possedere rivendicazioni di frontiera vive. Le prenotazioni per la destinazione esatta vengono conteggiate indipendentemente per terra e acqua. Le prenotazioni duplicate non devono essere perse quando una squadra riprogramma.

Il timer di esplorazione condiviso campiona le posizioni di esplorazione effettive una volta al secondo in celle di 48 metri specifiche del gruppo. Lo stato del giocatore contiene al massimo 256 record di copertura semplice, scadenza deterministica e sfratto e l'orario di campionamento successivo. Conserva lo stato salvato; le vecchie impostazioni senza campi di coordinamento utilizzano le impostazioni predefinite documentate. La disabilitazione del coordinamento cancella la copertura e la relativa scadenza del campione.

Il pianificatore della frontiera applica il coordinamento solo dopo i controlli di visibilità, terreno, proprietà, percorso bloccato e rischio. La pressione sugli obiettivi in ​​tempo reale e sul percorso è più forte della recente pressione sulla copertura. I corridoi rettilinei vengono confrontati dopo aver tagliato i primi 32 metri. Le preferenze non rendono mai idoneo l’unico candidato sicuro. Le vie di fuga aggirano il coordinamento. Ricalcola le preferenze solo per le nuove destinazioni, senza introdurre timer aggiuntivi o ignorare il movimento attivo.

`tests/coordination.test.cjs` copre separazione, attraversamento di corridoi, proprietà, isolamento del dominio, copertura osservata, scadenza, serializzazione, stato delimitato, rivendicazioni in pausa, cancellazione manuale, alternative limitate e impostazioni disabilitate. `tests/coordination-probe.js` funziona su `scenarios/treasure_islands` in un profilo isolato 0 d.C. 0.28.0. Avvia due squadre terrestri e due navali, controlla lo stato del gruppo distinto, le aree di destinazione separate, il progresso dell'esplorazione, la copertura e il rilascio manuale delle rivendicazioni. Non spedire mai le sonde.

<!-- documentation-tooling:start -->

## Progettazione della documentazione

Gli elementi visivi della documentazione e READMEs tradotti vengono generati dal manifesto locale, dalla copia localizzata e dal contenuto Wiki. Esegui il generatore di documentazione dopo aver modificato queste fonti; la convalida rifiuta l'output obsoleto. Rivedi ogni lingua quando cambi il testo della carta o la navigazione.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
