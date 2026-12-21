<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/hero.svg?v=76aa42777573" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg?v=6b607da3c638" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg?v=03d14cddf402" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg?v=df71e522806e" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg?v=c10b172b785f" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="Langues">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/scout.svg?v=bd66a8814375" width="270" alt="Un éclaireur"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/squad.svg?v=3ec91accc9d1" width="270" alt="Bougez ensemble"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/control.svg?v=4ba75789e79e" width="270" alt="Vous gardez le contrôle"></a>
</p>

<!-- presentation:end -->

# Auto Explorer Wiki

Auto Explorer ajoute l'exploration automatique de la cavalerie et des vaisseaux éclaireurs possédés dans **0 A.D. 0.28.0**. Envoyez un éclaireur ou sélectionnez-en plusieurs pour explorer ensemble. Ce mod communautaire indépendant est sous licence MIT.

## Commencez ici

| Documentation | Objectif |
| --- | --- |
| [Installation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-fr) | installez le mod et activez ses dépendances. |
| [Utilisation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr) | explorez seul, utilisez des escouades et reprenez le contrôle manuel. |
| [Mises à jour automatiques](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fr) | Intégration facultative du lanceur Linux Flatpak. |
| [Dépannage](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fr) | commandes manquantes, mods incompatibles et exploration interrompue. |
| [Localisation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-fr) | traductions de jeux et pages Wiki traduites. |
| [Développement](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr) | architecture, tests, contributions et versions. |

## Comportement pris en charge

Seules la cavalerie possédée et les navires des classes `Ship` et `ScoutShip` peuvent explorer. Les commerçants à cheval, les bateaux de pêche, les navires de commerce, les autres navires de guerre et les unités étrangères sont exclus. Les sélections mixtes créent des escouades terrestres et navales distinctes et laissent les unités inéligibles sur leurs tâches existantes. Les commandes manuelles annulent l'exploration uniquement pour leurs destinataires.

Les escouades terrestres utilisent la formation en colonnes fermées du jeu. Les escouades navales partagent leurs destinations grâce aux mouvements des navires natifs et attendent ou se regroupent pour rester ensemble. Les éclaireurs suivent les limites du terrain déjà exploré sans révéler d'informations cachées. Les navires ciblent les eaux d’au moins un mètre de profondeur avec une marge littorale explorée, y compris les mers, rivières et lacs accessibles. L'orientation native gère les itinéraires et les obstacles ; les destinations bloquées sont réessayées. Les troupes guérissables possédées et les villageois peuvent automatiquement se retirer vers le propre guérisseur compatible le plus proche avec 30 % de santé et reprendre leurs tâches précédentes à 85 %. Les limites et la fonctionnalité sont configurables. Les explorateurs interrompent l'exploration pendant leur récupération, puis rejoignent leur équipe. Trois modes de routage, l'état de sélection et des avis de découverte visibles facilitent la gestion du repérage. Le multijoueur reste non validé et nécessite des mods correspondants.

La collecte automatique de trésors est activée pour les explorateurs actifs. Un membre de l'escouade récupère les coffres visibles, les marchandises et les trésors d'épaves à proximité que les mouvements indigènes peuvent atteindre, puis rejoint l'exploration. Désactivez la collection dans les options de l'AutoExplorer. Les épaves décoratives et les gisements de ressources ordinaires ne sont pas des trésors.

La mémoire des dégâts et l'évaluation des risques visibles de l'ennemi aident les explorateurs à éviter les zones dangereuses et les détours au trésor. Les deux sont configurables dans les options d’AutoExplorer. S'il n'existe aucune destination sûre connue, l'équipe attend et réessaye au lieu de mettre fin à l'exploration.

Des itinéraires complémentaires permettent à des escouades distinctes de couvrir différentes zones. Les escouades terrestres et maritimes se coordonnent de manière indépendante en utilisant leurs destinations actuelles, leurs couloirs de route et les mouvements récemment observés. La coordination est activée par défaut, avec une mémoire de séparation et de couverture configurable ; les passages étroits et les frontières sûres limitées peuvent toujours être partagés.

## Langages de documentation

L'anglais est la documentation par défaut et canonique. Le sélecteur de langue fournit les sept mêmes sujets de documentation en anglais américain et les 27 langues de traduction prises en charge par le mod, y compris l'anglais britannique. Les éditions Wiki utilisent la liste de paramètres régionaux dans `docs/wiki-locales.json`, vérifiée par rapport aux catalogues de mods réels. Les pages ne changent pas automatiquement en fonction de votre GitHub ou de la langue du jeu.

De nouvelles éditions traduites ont été produites avec une traduction automatisée et doivent être révisées par des locuteurs parlant couramment. Les contrôles de couverture et de navigation ne prouvent pas l’exactitude linguistique.

[Communiqués](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [Code source](https://github.com/ItsAnunesS/0ad-autoexplorer) | [Signaler un problème](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
