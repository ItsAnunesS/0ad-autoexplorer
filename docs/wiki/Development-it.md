[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development) | [Italiano](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development)

> Traduzione automatizzata iniziale. È ancora necessaria la revisione da parte di parlanti fluenti.

# Sviluppo

Utilizzare Node.js 24 e Python 3. Preferire Docker per controlli locali riproducibili. La mod non ha dipendenze di runtime npm; gli strumenti di rilascio sono dipendenze di sviluppo bloccate.

## Architettura

| Percorso | Responsabilità |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | Visibilità dei comandi, selezione della cavalleria e descrizioni comandi localizzate native |
| `mod/simulation/components/zz_local_autoscout.js` | Routing deterministico, squadre, cancellazione e query sullo stato della GUI attendibile |
| `mod/l10n/` | Cataloghi e modelli gettext nativi |
| `updater/` | Aggiornamento del launcher esterno opzionale Flatpak |
| `tests/` | Controlli su unità, packaging, aggiornamento, localizzazione e Wiki; sonde motore usa e getta |
| `docs/wiki/` | Revisione delle origini delle pagine Wiki, incluse tutte le edizioni locali supportate |

Riutilizza le API native di movimento e formazione. Mantieni il routing deterministico, lo stato serializzabile e l'elaborazione limitata. Non ispezionare il terreno nascosto, impartire comandi a unità straniere o introdurre l'esecuzione di codici host scaricati.

## Controlli obbligatori

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

Le modifiche alla simulazione richiedono anche un test 0 A.D. 0.28.0 reale, quando disponibile. Le sonde monouso non devono essere spedite. Esegui sondaggi di localizzazione quando si modifica l'integrazione della localizzazione nativa. Registra cosa è passato e cosa non è stato possibile eseguire.

## Ogni modifica del codice

Aggiungi test automatizzati significativi per il comportamento o il contratto modificato, inclusa la copertura della regressione per le correzioni. Aggiorna con la stessa modifica la documentazione esistente interessata e le pagine Wiki inglesi pertinenti. Aggiorna anche le loro controparti tradotte in ogni locale supportato. Questo requisito si applica anche alle modifiche interne: documentare contratti, vincoli o procedure di verifica rilevanti. La revisione del codice deve includere test, documentazione esistente e aggiornamenti Wiki. Il manifest locale del Wiki deve corrispondere ai cataloghi dei giochi; i test verificano anche esempi tecnici e navigazione linguistica.

Il repository principale memorizza le fonti Wiki per la revisione. Dopo che le modifiche stabili raggiungono `master`, un manutentore pubblica quelle pagine nel repository Git separato del Wiki e verifica le pagine live. Non trattare le modifiche relative al solo codice sorgente come una pubblicazione Wiki completata. La procedura di pubblicazione è in [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Uscite

`master` è stabile e `dev` è l'integrazione. Rimani nella tua filiale attuale a meno che non siano autorizzate modifiche alla filiale. Utilizza commit convenzionali. L'elemento CI di successo su `master` utilizza release-it per determinare la versione, aggiornare i metadati e il registro delle modifiche, creare un tag e pubblicare risorse. Non eseguire manualmente il bumping delle versioni o dei tag di rilascio. I commit di sola documentazione non richiedono il rilascio del gioco.

Vedere le [istruzioni sul repository](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) e le [linee guida per il contributo](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).
