<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/header.svg?v=43bc787100d8" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/download.svg?v=6027ef7765c5" width="180" alt="Scarica"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/guide.svg?v=4dab5888279c" width="180" alt="Leggi la guida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/issues.svg?v=e1982647a281" width="180" alt="Segnala un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/contribute.svg?v=4a01cd88f05f" width="180" alt="Contribuisci"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/it.svg" width="34" height="26" alt="Italiano" title="Italiano"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Lingue">🌐</a></p>

<!-- presentation:end -->

# Installazione

Utilizzare **0 A.D. 0.28.0**. Le versioni fissano questa esatta dipendenza dal gioco; non modificare la dipendenza per ignorare i controlli di compatibilità.

1. Scarica il pacchetto `.pyromod` dall'[ultima versione](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Aprilo con 0 A.D. per installare il pacchetto.
3. Nel gestore mod, abilita **0 A.D. Empires Ascendant** e poi **Auto Explorer**.
4. Salva la configurazione e riavvia il gioco.
5. Inizia una partita per giocatore singolo, seleziona la cavalleria posseduta o una nave da ricognizione e cerca il comando **AUTO**. L'etichetta e il tooltip seguono la lingua del gioco.

Le navi da ricognizione sono disponibili al molo nella fase Villaggio; i loro nomi specifici dipendono dalla civiltà. Le altre classi di navi non ricevono l'esplorazione automatica.

## Installazione manuale

Estrai il pacchetto in `local-autoscout` nella directory delle mod utente. Tale cartella deve contenere direttamente `mod.json`, senza un'altra cartella nidificata.

| Piattaforma | Directory tipica |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpack | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Finestre | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

I percorsi XDG personalizzati e le installazioni portatili possono differire. Non copiare file nell'installazione del sistema del gioco. Salva la partita e chiudi il gioco prima di sostituire una mod installata.

Per disabilitare la mod, deseleziona Auto Explorer nel gestore mod, salva e riavvia. I salvataggi e i replay creati con la mod devono essere aperti con una versione compatibile abilitata.

Successivo: [Utilizzo](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-it) o [Aggiornamenti automatici](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-it).
