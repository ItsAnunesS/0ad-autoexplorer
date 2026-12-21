<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg?v=4857cf55ab0c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg?v=6b607da3c638" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg?v=03d14cddf402" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg?v=df71e522806e" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg?v=c10b172b785f" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

> Traduction automatique initiale. Une révision par des locuteurs parlant couramment est toujours nécessaire.

# Mises à jour automatiques

Le programme de mise à jour externe en option prend en charge **Linux Flatpak** (`com.play0ad.zeroad`) et Python 3. D'autres installations peuvent utiliser le package `.pyromod` manuellement. Installez d'abord le mod en utilisant [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-fr).

## Activer l'intégration du lanceur

Téléchargez `autoexplorer-updater.py` à partir de la [dernière version](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) et exécutez :

```sh
python3 autoexplorer-updater.py --install-launcher
```

L'entrée de bureau standard 0 A.D. vérifie les versions stables avant de démarrer le jeu. Les commandes directes `flatpak run` contournent ce lanceur. Aucun service ou tâche planifiée n'est installé.

## Contrôles et récupération

Le programme de mise à jour vérifie la version du jeu installée, la somme de contrôle de la version, les chemins d'archives et les métadonnées. Il sauvegarde l'ancien mod avant l'activation et le restaure si l'activation échoue. Il reporte les mises à jour pendant l'exécution d'une instance de jeu, y compris lorsqu'un jeu démarre pendant le téléchargement. Un lancement hors ligne conserve le mod installé et démarre toujours le jeu.

Il n'installe pas les versions préliminaires, ne rétrograde pas les versions, ne remplace pas une extraction de développement et ne met pas à jour automatiquement le code du programme de mise à jour de l'hôte. HTTPS et la propriété du référentiel fournissent la limite de confiance ; les sommes de contrôle détectent les téléchargements endommagés.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

Sauvegardes : `~/.local/share/0ad-autoexplorer/backups/`.

## Mettre à niveau un ancien programme de mise à jour

Le programme de mise à jour v0.2.0 rejette les packages contenant `l10n/` et conserve le mod actuel. Téléchargez l'actif de mise à jour actuel et exécutez à nouveau `--install-launcher`. Le programme de mise à jour n'exécute intentionnellement jamais le code hôte téléchargé pour se remplacer.

## Restaurer le lanceur d'origine

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

Cela restaure l'entrée précédente du bureau et ne désinstalle pas le mod. Voir [Dépannage](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fr) pour les échecs de mise à jour.
