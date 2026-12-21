<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg?v=4857cf55ab0c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg?v=6b607da3c638" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg?v=03d14cddf402" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg?v=df71e522806e" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg?v=c10b172b785f" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

# Installation

Utilisez **0 A.D. 0.28.0**. Les versions épinglent exactement cette dépendance du jeu ; ne modifiez pas la dépendance pour contourner les contrôles de compatibilité.

1. Téléchargez le package `.pyromod` à partir de la [dernière version](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest).
2. Ouvrez-le avec 0 A.D. pour installer le package.
3. Dans le gestionnaire de mods, activez **0 A.D. Empires Ascendant** puis **Auto Explorer**.
4. Enregistrez la configuration et redémarrez le jeu.
5. Démarrez une partie solo, sélectionnez la cavalerie que vous possédez ou un vaisseau éclaireur et recherchez la commande **AUTO**. L'étiquette et l'info-bulle suivent le langage du jeu.

Les vaisseaux éclaireurs sont disponibles depuis le quai pendant la phase Village ; leurs noms spécifiques dépendent de la civilisation. Les autres classes de navires ne bénéficient pas d'exploration automatique.

## Installation manuelle

Extrayez le package dans `local-autoscout` sous votre répertoire de mods utilisateur. Ce dossier doit contenir directement `mod.json`, sans autre dossier imbriqué.

| Plateforme | Annuaire typique |
| --- | --- |
| Linux | `~/.local/share/0ad/mods/local-autoscout/` |
| Linux Flatpack | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| Fenêtres | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

Les chemins XDG personnalisés et les installations portables peuvent différer. Ne copiez pas de fichiers dans l'installation du système du jeu. Enregistrez votre match et fermez le jeu avant de remplacer un mod installé.

Pour désactiver le mod, désélectionnez Auto Explorer dans le gestionnaire de mods, enregistrez et redémarrez. Les sauvegardes et les rediffusions créées avec le mod doivent être ouvertes avec une version compatible activée.

Suivant : [Utilisation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr) ou [Mises à jour automatiques](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fr).
