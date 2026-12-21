<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/header.svg?v=43bc787100d8" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/download.svg?v=6027ef7765c5" width="180" alt="Scarica"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/guide.svg?v=4dab5888279c" width="180" alt="Leggi la guida"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/issues.svg?v=e1982647a281" width="180" alt="Segnala un problema"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/it/contribute.svg?v=4a01cd88f05f" width="180" alt="Contribuisci"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-it"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/it.svg" width="34" height="26" alt="Italiano" title="Italiano"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Lingue">🌐</a></p>

<!-- presentation:end -->

> Traduzione automatizzata iniziale. È ancora necessaria la revisione da parte di parlanti fluenti.

# Aggiornamenti automatici

L'aggiornamento esterno opzionale supporta **Linux Flatpak** (`com.play0ad.zeroad`) e Python 3. Altre installazioni possono utilizzare manualmente il pacchetto `.pyromod`. Installa prima la mod utilizzando [Installazione](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-it).

## Abilita l'integrazione del launcher

Scarica `autoexplorer-updater.py` dall'[ultima versione](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) ed esegui:

```sh
python3 autoexplorer-updater.py --install-launcher
```

La normale voce desktop 0 A.D. controlla le versioni stabili prima di avviare il gioco. I comandi diretti `flatpak run` ignorano questo launcher. Nessun servizio o attività pianificata è installato.

## Controlli e recupero

Il programma di aggiornamento controlla la versione del gioco installata, il checksum del rilascio, i percorsi di archivio e i metadati. Esegue il backup della vecchia mod prima dell'attivazione e la ripristina se l'attivazione fallisce. Posticipa gli aggiornamenti mentre un'istanza di gioco è in esecuzione, incluso quando un gioco viene avviato durante il download. Un avvio offline mantiene la mod installata e avvia comunque il gioco.

Non installa versioni preliminari, versioni di downgrade, sostituisce un checkout di sviluppo o aggiorna automaticamente il codice di aggiornamento dell'host. HTTPS e la proprietà del repository forniscono il limite di attendibilità; i checksum rilevano i download danneggiati.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Backup: `~/.local/share/0ad-autoexplorer/backups/`.

## Aggiorna un programma di aggiornamento precedente

L'aggiornamento v0.2.0 rifiuta i pacchetti contenenti `l10n/` e preserva la mod corrente. Scarica la risorsa di aggiornamento corrente ed esegui nuovamente `--install-launcher`. Il programma di aggiornamento non esegue mai intenzionalmente il codice host scaricato per sostituirsi.

## Ripristina il launcher originale

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Ciò ripristina la voce desktop precedente e non disinstalla la mod. Vedere [Risoluzione dei problemi](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-it) per gli errori di aggiornamento.
