<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/download.svg" width="180" alt="Scarica"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/guide.svg" width="180" alt="Leggi la guida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/issues.svg" width="180" alt="Segnala un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/contribute.svg" width="180" alt="Contribuisci"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/it.svg" width="34" height="26" alt="Italiano" title="Italiano"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Lingue">🌐</a></p>

<!-- presentation:end -->

> Traduzione automatizzata iniziale. È ancora necessaria la revisione da parte di parlanti fluenti.

# Risoluzione dei problemi

## Pulsante AUTO mancante

Verifica che Auto Explorer sia abilitato dopo il gioco base, riavvia e seleziona la cavalleria posseduta. Sono esclusi i commercianti a cavallo e quelli non di cavalleria. Le selezioni miste mostrano il comando quando è presente la cavalleria idonea. Il badge potrebbe essere tradotto nella tua lingua di gioco.

## Mod incompatibile o mancante

Utilizzare 0 A.D. 0.28.0. Abilita insieme il gioco base e Auto Explorer. Per le installazioni manuali, verifica che `local-autoscout/mod.json` esista direttamente nella directory mods dell'utente. Scarica la versione corrispondente invece di modificare i metadati delle dipendenze.

## L'esploratore fa una pausa o si ferma

Una squadra può attendere il raggruppamento, un membro bloccato o un percorso. Un ordine manuale annulla l'esplorazione per i suoi destinatari. L’esplorazione completa o la mancanza di destinazioni accessibili possono fermarlo. Non si attraversano acque e zone isolate. Consulta [Utilizzo](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-it) per il comportamento previsto.

Se l'esplorazione si interrompe ripetutamente nonostante l'accesso a terreni inesplorati e l'assenza di comandi manuali, segnala la mappa, le versioni del gioco e delle mod, le unità selezionate, i passaggi di riproduzione e i registri pertinenti. Non dare per scontato che ogni arresto abbia la stessa causa.

## Il programma di aggiornamento salta una versione

Chiudi il gioco dopo aver salvato, quindi esegui `--check` o `--update`. Controlla la connettività e la compatibilità del gioco. Un programma di aggiornamento host v0.2.0 necessita di reinstallazione manuale prima di poter accettare i cataloghi di traduzione. Gli aggiornamenti non riusciti preservano la mod installata. Vedere [Aggiornamenti automatici](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-it).

## Problemi di posizione del mouse o di grafica

Questa mod non configura il ridimensionamento del display, la modalità finestra, i driver o la selezione della GPU. Questi problemi richiedono una diagnosi separata del gioco e del desktop. Segnala la tua piattaforma, versione del gioco, modalità di visualizzazione, risoluzione, ridimensionamento e se il problema si verifica anche con Auto Explorer disabilitato. Non sostituire le impostazioni grafiche come scorciatoia per la risoluzione dei problemi della mod.

## Registri e supporto

Nel profilo Linux Flatpak standard, i registri si trovano solitamente in `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. I percorsi personalizzati possono differire. Esamina i log prima di condividerli e rimuovi i dati personali. Utilizzare i [modelli di problemi](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) per report riproducibili.
