<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

> Traduction automatique initiale. Une révision par des locuteurs parlant couramment est toujours nécessaire.

# Utilisation

## Un éclaireur

Sélectionnez une unité de cavalerie possédée et cliquez sur **AUTO**. L'info-bulle est **Explorer automatiquement**. L'unité explore les terres accessibles le long de la frontière d'un terrain connu et utilise une position passive. Sa position précédente est restaurée lorsque l'exploration s'arrête.

## Une équipe

Sélectionnez plusieurs unités de cavalerie possédées et cliquez une fois sur **AUTO**. L'info-bulle est **Explorer automatiquement en groupe**. Ils partagent des destinations et utilisent la formation en colonnes fermées du jeu. Des membres largement séparés se rassemblent avant de continuer et l'équipe attend ses membres.

Des activations séparées créent des escouades distinctes. Une sélection mixte affecte uniquement la cavalerie éligible. L'infanterie, les civils, les commerçants et les unités étrangères ne sont pas envoyés en exploration.

## Arrêter ou rediriger

Cliquez à nouveau sur **AUTO** lorsque la cavalerie sélectionnée est déjà en train d'explorer. L'info-bulle devient **Arrêter l’exploration automatique**. Les commandes manuelles normales annulent également l'exploration automatique pour leurs destinataires. Commander un membre n’annule pas le reste de l’équipe.

## Limites

Le mod ne révèle pas de terrain inexploré, n'inspecte pas les ennemis cachés et ne garantit pas la survie d'un éclaireur. Il évite les territoires hostiles connus, tente une autre destination après des échecs d'acheminement temporaires et s'arrête lorsqu'il ne reste aucune cible d'exploration appropriée. Il n'embarque pas d'unités et ne traverse pas les eaux.

Si un éclaireur s'arrête de manière inattendue, voir [Dépannage](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fr).
