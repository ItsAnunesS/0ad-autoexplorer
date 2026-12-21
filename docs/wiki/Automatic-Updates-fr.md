[English](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates) | [Français](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fr) | [🌐](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates)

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
