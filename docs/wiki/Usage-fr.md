<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg?v=4857cf55ab0c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg?v=6b607da3c638" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg?v=03d14cddf402" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg?v=df71e522806e" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg?v=c10b172b785f" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

# Utilisation

## Un éclaireur

Sélectionnez une unité de cavalerie ou un vaisseau éclaireur que vous possédez et cliquez sur **AUTO**. L'info-bulle est **Explorer automatiquement**. La cavalerie explore la terre ; Les navires scouts explorent l’eau. Les autres classes de navires sont exclues. Les éclaireurs utilisent une position passive et leur position précédente est restaurée lorsque l'exploration s'arrête.

## Une équipe

Sélectionnez plusieurs unités éligibles et cliquez une fois sur **AUTO**. L'info-bulle est **Explorer automatiquement en groupe**. Une activation crée une escouade de cavalerie et une escouade navale distincte lorsque les deux types sont sélectionnés. Chaque escouade partage ses propres destinations, se regroupe lorsqu'elle est largement séparée et attend ses membres.

La cavalerie utilise la formation en colonne fermée du jeu. Les navires ne peuvent pas utiliser de formations terrestres, donc les escouades navales utilisent les mouvements de groupes de navires natifs vers des destinations communes. Des activations séparées créent des escouades indépendantes. L'infanterie, les civils, les marchands à cheval, les bateaux de pêche, les navires de commerce, les autres navires de guerre et les unités étrangères conservent leurs tâches existantes.

## Arrêter ou rediriger

Cliquez à nouveau sur **AUTO** lorsque les unités éligibles sélectionnées sont déjà en cours d'exploration. L'info-bulle devient **Arrêter l’exploration automatique**. Les commandes manuelles normales annulent également l'exploration pour leurs destinataires. Commander un membre laisse le reste de cette escouade et les autres escouades actives.

## Limites

Le mod ne révèle jamais de terrain caché ni ne lit les profondeurs d'eau cachées ou la propriété ennemie. Les destinations navales ont besoin d'au moins un mètre d'eau et d'une marge déjà explorée correspondant à l'autorisation de mouvement des navires. Les mers, les rivières et les lacs accessibles sont admissibles ; c'est un filtre à eau, pas un détecteur d'eau salée. Les navires n’explorent jamais la terre et la cavalerie n’explore jamais l’eau.

La recherche de chemin native gère les côtes, les obstacles et les itinéraires connectés. Les destinations inaccessibles sont temporairement bloquées et une autre cible est tentée. Le mod n'embarque pas, ne décharge pas, ne pêche pas ou n'échange pas automatiquement, ne garantit pas une couverture complète ou ne garantit pas la survie d'un éclaireur. Un navire éclaireur peut déjà transporter des passagers ; l’exploration ne les change pas.

Si un éclaireur s'arrête de manière inattendue, voir [Dépannage](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fr).
