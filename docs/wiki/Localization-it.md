<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/header.svg?v=43bc787100d8" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/download.svg?v=6027ef7765c5" width="180" alt="Scarica"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/guide.svg?v=4dab5888279c" width="180" alt="Leggi la guida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/issues.svg?v=e1982647a281" width="180" alt="Segnala un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/contribute.svg?v=4a01cd88f05f" width="180" alt="Contribuisci"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/it.svg" width="34" height="26" alt="Italiano" title="Italiano"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Lingue">🌐</a></p>

<!-- presentation:end -->

> Traduzione automatizzata iniziale. È ancora necessaria la revisione da parte di parlanti fluenti.

# Localizzazione

## Nel gioco

Il testo del comando di runtime utilizza `translateWithContext("Auto Explorer", "Complete English message")`. Il gioco seleziona la locale attiva e fornisce il fallback inglese. Le azioni individuali, di squadra e di arresto sono messaggi completi e separati; i frammenti tradotti non devono essere uniti per costruire frasi grammaticali.

`mod/l10n/` contiene i cataloghi per tutte le 27 lingue di traduzione fornite nella build 0 A.D. 0.28.0 supportata. La fonte è l'inglese americano. Le traduzioni iniziali necessitano di revisione da parte di parlanti fluenti. Il nome e i metadati della mod rimangono in inglese perché il selettore della mod visualizza i metadati alla lettera. Anche l'output della CLI dell'aggiornamento host rimane in inglese.

Dopo aver modificato i messaggi di origine:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Aggiorna ogni file PO della lingua di destinazione prima della convalida. I controlli rifiutano modelli obsoleti, messaggi mancanti o obsoleti, traduzioni vuote, voci duplicate e voci fuzzy. `msgfmt --check` fornisce un ulteriore controllo della sintassi gettext quando disponibile. La sonda GUI nativa controlla il caricamento e il fallback effettivi del dizionario; non dimostra la qualità linguistica.

## Nel Wiki

Le pagine in inglese utilizzano nomi senza suffisso, con `Home` come punto di ingresso. Ogni altra locale supportata ha un set completo di pagine con un suffisso locale, ad esempio `Installation-pt-BR` e `Installation-ja`. Il Wiki copre l'inglese americano e ogni locale con un catalogo PO in `mod/l10n/`, incluso l'inglese britannico. `docs/wiki-locales.json` registra nomi in lingua nativa e suffissi di pagina stabili. La barra laterale condivisa presenta prima gli argomenti in inglese, seguiti dai punti di accesso alla lingua.

Ogni pagina di contenuto è collegata alla relativa edizione inglese e al selettore della lingua dell'argomento nella pagina Lingue. Quel selettore si collega direttamente allo stesso argomento in ogni lingua. GitHub ospita pagine separate; questo progetto fornisce la navigazione esplicita invece del rilevamento automatico delle impostazioni locali. Le traduzioni wiki vengono mantenute come Markdown, indipendentemente dal testo del messaggio PO del gioco, mentre le impostazioni locali supportate devono corrispondere.

Quando aggiungi una mod locale, aggiorna il manifest della locale Wiki, traduci tutti e sette gli argomenti della documentazione e aggiorna la navigazione della pagina, il selettore della lingua e la barra laterale. I test Wiki confrontano la copertura con i cataloghi mod effettivi, convalidano destinazioni ed esempi tecnici e rifiutano le edizioni locali mancanti. Quando cambi una pagina, aggiorna ogni traduzione esistente prima della pubblicazione. Le traduzioni automatizzate iniziali necessitano di revisione da parte di parlanti fluenti; i controlli automatizzati verificano la struttura e la copertura, non il significato o la terminologia.

Fonte e istruzioni per la pubblicazione: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Recupero, modalità e scoperte

La categoria delle opzioni native, lo stato di esplorazione, le etichette di modalità, lo stato di ripristino e gli avvisi di rilevamento utilizzano gli stessi cataloghi contestuali del comando di esplorazione. Conserva esattamente i segnaposto delle coordinate con nome durante la traduzione degli avvisi. Le chiavi di configurazione, gli identificatori dei comandi di rete e i codici di stato della simulazione rimangono in inglese; non sono etichette rivolte all'utente.
