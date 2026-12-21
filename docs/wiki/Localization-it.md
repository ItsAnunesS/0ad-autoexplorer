[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization) | [Italiano](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-it) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization)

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
