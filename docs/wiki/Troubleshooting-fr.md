<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg?v=4857cf55ab0c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg?v=6b607da3c638" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg?v=03d14cddf402" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg?v=df71e522806e" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg?v=c10b172b785f" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

# Dépannage

## Bouton AUTO manquant

Vérifiez que Auto Explorer est activé après le jeu de base, redémarrez et sélectionnez la cavalerie possédée ou un vaisseau éclaireur. Les autres navires, les commerçants à cheval et les unités terrestres autres que la cavalerie sont exclus. Les sélections mixtes affichent la commande lorsque des éclaireurs éligibles sont présents. Le badge peut être traduit dans votre langue de jeu.

## Mod incompatible ou manquant

Utilisez 0 A.D. 0.28.0. Activez le jeu de base et Auto Explorer ensemble. Pour les installations manuelles, confirmez que `local-autoscout/mod.json` existe directement dans votre répertoire de mods utilisateur. Téléchargez la version correspondante au lieu de modifier ses métadonnées de dépendance.

## Scout fait une pause ou s'arrête

Une escouade peut attendre un regroupement, un membre bloqué ou un itinéraire. Une commande manuelle annule l'exploration pour ses destinataires. Une exploration complète ou un manque de destinations accessibles peuvent l’arrêter. La cavalerie ne peut pas traverser l'eau. Les navires éclaireurs ont besoin d'eau suffisamment profonde avec une marge explorée à proximité de leurs cibles et ne peuvent pas traverser les terres entre des mers ou des lacs déconnectés. Une escouade navale peut également attendre un membre plus lent. Voir [Utilisation](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-fr) pour connaître le comportement attendu.

Si l'exploration s'arrête à plusieurs reprises malgré des terres inexplorées accessibles et aucune commande manuelle, signalez la carte, les versions du jeu et du mod, les unités sélectionnées, les étapes de reproduction et les journaux pertinents. Ne présumez pas que chaque arrêt a la même cause.

## Updater ignore une version

Fermez le jeu après avoir enregistré, puis exécutez `--check` ou `--update`. Vérifiez la connectivité et la compatibilité des jeux. Un programme de mise à jour d'hôte v0.2.0 doit être réinstallé manuellement avant de pouvoir accepter les catalogues de traduction. Les mises à jour échouées préservent le mod installé. Voir [Mises à jour automatiques](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-fr).

## Problèmes de position de la souris ou de graphiques

Ce mod ne configure pas la mise à l'échelle de l'affichage, le mode fenêtre, les pilotes ou la sélection du GPU. Ces problèmes nécessitent un diagnostic distinct du jeu et du bureau. Signalez votre plate-forme, la version du jeu, le mode d'affichage, la résolution, la mise à l'échelle et si le problème se produit également avec Auto Explorer désactivé. Ne remplacez pas les paramètres graphiques comme raccourci de dépannage du mod.

## Journaux et assistance

Sur le profil Linux Flatpak standard, les journaux se trouvent généralement sous `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/`. Les chemins personnalisés peuvent différer. Consultez les journaux avant de les partager et supprimez les données personnelles. Utilisez les [modèles de problèmes](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose) pour des rapports reproductibles.

## Une unité blessée ne retraite ni ne reprend

Vérifiez les options de l'AutoExplorer, les seuils de santé et si un propre guérisseur peut soigner cette unité. Les commandes manuelles suppriment la retraite pendant dix secondes. La guérison ne commence pas sans un guérisseur compatible. Il utilise la course et la recherche de chemin natives, de sorte qu'un guérisseur inaccessible ou occupé peut retarder la guérison. Si tous les guérisseurs disparaissent pendant la récupération, l'unité attend ; donner l'ordre d'en prendre le contrôle immédiatement. Le travail enregistré reprend uniquement après le seuil de récupération configuré. La désactivation de la récupération reprend les tâches enregistrées.

## Trop d'avis ou d'itinéraires d'exploration inattendus

Désactivez les notifications de découverte ou choisissez un autre mode par défaut dans les options d'AutoExplorer. La commande mode modifie une escouade active ensemble ; son info-bulle affiche les préférences actuelles. Les itinéraires longue distance privilégient les frontières connues plus éloignées et ne peuvent pas traverser des terrains interdits ni révéler des informations cachées.

## Un coffre ou une épave n'est pas récupéré

Activez la collecte automatique de trésors dans les options d'AutoExplorer et activez l'exploration. Seuls les véritables trésors indigènes sont admissibles ; une épave décorative ou un dépôt de ressources ordinaires ne peut pas être collecté de cette manière. La cible doit être actuellement visible, neutre ou possédée, dans le rayon de recherche, en dehors du territoire ennemi et accessible par la classe de mouvement native de cet explorateur. Un coffre au-dessus de l'eau a besoin d'un collecteur naval accessible ; la cavalerie ne peut pas traverser la mer.

Une unité qui récupère de la santé ou évite le danger ne récupère pas. Une autre équipe peut déjà réserver la cible. Les chemins bloqués expirent et attendent soixante secondes avant de réessayer. Un joueur concurrent peut collecter le même trésor en premier ; La gestion native des récompenses évite les récompenses en double.

## Les explorateurs attendent un itinéraire plus sûr

Recherchez les ennemis armés visibles à proximité ou les dégâts récents de l'explorateur. L'escouade reste activée pendant l'attente et réessaye après qu'une menace se déplace, soit cachée ou qu'une zone mémorisée expire. Un coffre peut être atteignable mais rejeté car son parcours traverse un danger. Les commandes manuelles natives prennent toujours le contrôle immédiatement.

Les options de l'AutoExplorer désactivent indépendamment la mémoire des dégâts et l'évitement visible des ennemis. La mémoire par défaut est de 120 secondes et 48 mètres ; les ennemis visibles bénéficient d'une marge de 24 mètres au-delà de la portée de l'arme ainsi que d'un dégagement d'empreinte de pas. Réduisez ces valeurs pour les passages étroits si vous le souhaitez. La désactivation de la mémoire efface ses enregistrements. La récupération vers un guérisseur reste prioritaire et n'est pas redirigée par ces garanties d'exploration.

## Les escouades partagent toujours un itinéraire ou une zone

Créez des activations d'exploration distinctes ; les unités activées ensemble appartiennent à la même escouade par domaine de mouvement. Les escouades terrestres et aquatiques se coordonnent séparément. Augmentez la mémoire de séparation ou de couverture souhaitée dans les options d'AutoExplorer si vous souhaitez une séparation de zone plus forte.

La fonctionnalité privilégie les destinations et corridors complémentaires sans réserver de territoire exclusif. Les passages étroits, les frontières sûres limitées, l'orientation native et les issues de secours peuvent toujours se chevaucher. Une équipe en mouvement adopte des préférences mises à jour lors de son prochain choix de destination. Les escouades en pause publient des réclamations en direct, tandis que les positions déjà observées restent dans la mémoire de couverture jusqu'à leur expiration. La désactivation des itinéraires complémentaires efface cette mémoire et restaure les préférences de routage précédentes.
