<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/header.svg?v=4857cf55ab0c" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/download.svg?v=6b607da3c638" width="180" alt="Télécharger"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/guide.svg?v=03d14cddf402" width="180" alt="Lire le guide"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/issues.svg?v=df71e522806e" width="180" alt="Signaler un problème"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/fr/contribute.svg?v=c10b172b785f" width="180" alt="Contribuer"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-fr"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/fr.svg" width="34" height="26" alt="Français" title="Français"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="Langues">🌐</a></p>

<!-- presentation:end -->

> Traduction automatique initiale. Une révision par des locuteurs parlant couramment est toujours nécessaire.

# Localisation

## Dans le jeu

Le texte de la commande d'exécution utilise `translateWithContext("Auto Explorer", "Complete English message")`. Le jeu sélectionne la langue active et fournit la solution de secours en anglais. Les actions individuelles, d'équipe et d'arrêt sont des messages complets distincts ; les fragments traduits ne doivent pas être joints pour construire des phrases grammaticales.

`mod/l10n/` contient des catalogues pour les 27 paramètres régionaux de traduction fournis dans la version 0 A.D. 0.28.0 prise en charge. L'anglais américain est la source. Les traductions initiales doivent être révisées par des locuteurs parlant couramment. Le nom du mod et les métadonnées restent en anglais car le sélecteur de mod affiche les métadonnées textuellement. La sortie CLI du programme de mise à jour de l’hôte reste également en anglais.

Après avoir modifié les messages sources :

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

Mettez à jour chaque fichier PO de langue cible avant la validation. Les contrôles rejettent les modèles périmés, les messages manquants ou obsolètes, les traductions vides, les entrées en double et les entrées floues. `msgfmt --check` fournit une vérification supplémentaire de la syntaxe gettext lorsqu'elle est disponible. La sonde native de l'interface graphique vérifie le chargement et le repli réels du dictionnaire ; cela ne prouve pas la qualité linguistique.

## Dans le wiki

Les pages en anglais utilisent des noms sans suffixe, avec `Home` comme point d'entrée. Tous les autres paramètres régionaux pris en charge comportent un ensemble complet de pages avec un suffixe de paramètres régionaux, par exemple `Installation-pt-BR` et `Installation-ja`. Le wiki couvre l'anglais américain ainsi que toutes les régions avec un catalogue PO en `mod/l10n/`, y compris l'anglais britannique. `docs/wiki-locales.json` enregistre les noms de langue native et les suffixes de page stables. La barre latérale partagée présente d'abord les sujets en anglais, suivis des points d'entrée linguistiques.

Chaque page de contenu renvoie à son édition anglaise et au sélecteur de langue du sujet sur la page Langues. Ce sélecteur renvoie directement au même sujet dans toutes les langues. GitHub héberge des pages distinctes ; ce projet fournit une navigation explicite au lieu d'une détection automatique des paramètres régionaux. Les traductions du wiki sont conservées en Markdown, indépendamment du texte du message PO du jeu, tandis que les ensembles de paramètres régionaux pris en charge doivent correspondre.

Lors de l'ajout d'un paramètre régional de mod, mettez à jour le manifeste des paramètres régionaux Wiki, traduisez les sept sujets de documentation et mettez à jour la navigation dans les pages, le sélecteur de langue et la barre latérale. Les tests Wiki comparent la couverture avec les catalogues de mods réels, valident les destinations et les exemples techniques et rejettent les éditions locales manquantes. Lorsque vous modifiez une page, mettez à jour chaque traduction existante avant de la publier. Les traductions automatiques initiales doivent être révisées par des locuteurs parlant couramment ; les contrôles automatisés vérifient la structure et la couverture, et non la signification ou la terminologie.

Source et instructions de publication : [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## Récupération, modes et découvertes

La catégorie d'options natives, l'état d'exploration, les étiquettes de mode, l'état de récupération et les avis de découverte utilisent les mêmes catalogues contextuels que la commande d'exploration. Conservez exactement les espaces réservés aux coordonnées nommées lors de la traduction des avis. Les clés de configuration, les identifiants de commande réseau et les codes d'état de simulation restent en anglais ; ce ne sont pas des étiquettes destinées aux utilisateurs.
