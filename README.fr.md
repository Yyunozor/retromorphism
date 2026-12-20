[English](README.md)　·　[Design system](docs/system.fr.md)　·　[Construction](docs/principles.fr.md)　·　[Archives](docs/archive.fr.md)

<h1>
<picture>
  <source media="(max-width: 540px)" srcset="assets/retromorphisme-poche.svg">
  <img src="assets/retromorphisme.svg" alt="Rétromorphisme. Le martinet mécanique traverse la fenêtre de devNDX." width="100%">
</picture>
</h1>

**L’écran s’inscrit dans une coque. La recherche, la navigation et le contenu forment un appareil.**

Dans le studio de devNDX, on peut arrêter le vol du martinet, agrandir l’oiseau et revenir au paysage. Le curseur reste sur la même fraction de seconde. On peut ainsi voir comment l’aile se replie, puis situer l’oiseau devant la montagne au même instant.

Le rétromorphisme est né pendant le dessin de NDEX, une application de collection. Il emprunte aux consoles la découpe de leurs boîtiers, la course des boutons et la manière dont une cartouche s’insère. Ce recueil suit ce que ces emprunts deviennent dans une interface.

## Un lecteur, trois finitions

<picture>
  <source media="(max-width: 540px)" srcset="assets/lecteurs-poche.png">
  <img src="assets/lecteurs.png" width="100%" alt="Le lecteur n° 05 en Graphite, Ivoire et Plan. Les trois vues présentent la cartouche fermée, son tracé et son circuit.">
</picture>

La cartouche n° 05 vient de devNDX. Elle sert ici à régler un lecteur que l’on peut reprendre dans un projet. **Objet** montre la pièce telle qu’on la saisit. **Tracé** prolonge ses arêtes. **Éclaté** sépare l’étiquette, la coque, le circuit et le fond.

Sur cette planche, chaque lecteur a une finition et une vue différentes. Dans [le lecteur à ouvrir depuis une copie du dépôt](examples/index.html), ces deux réglages sont indépendants. Choisissez Éclaté, puis changez de finition. Les quatre couches doivent rester séparées.

| Finition proposée | Ce qu’elle aide à regarder | Ce qui change |
| --- | --- | --- |
| Graphite | La course de la touche | Une tranche de 3 px et un filet couleur laiton |
| Ivoire | La silhouette de l’objet | Un fond uni, un repère terre cuite et des guides plus sombres |
| Plan | La construction de la pièce | Une trame de 16 px, des angles plus serrés et des inscriptions à chasse fixe |

[Construire le lecteur](docs/system.fr.md) · [Feuille de style](examples/reader.css) · [Comportement des touches](examples/reader.js)

## Ce qui quitte le rayon

<picture>
  <source media="(max-width: 540px)" srcset="assets/local-390-rayon.jpg">
  <img src="assets/local-1440-rayon.jpg" width="100%" alt="Les six dossiers de devNDX. La cartouche n° 05 porte le nom Rétromorphisme sur sa propre étiquette.">
</picture>

Repérez la cinquième cartouche. Pour vérifier le dessin du rayon, cachez-la avec la main. À sa place il doit rester un logement vide. Si le titre reste sur le meuble, la cartouche perd son nom dès qu’on la retire.

Dans une première version, six grands pictogrammes et des contacts saillants occupaient une partie de chaque face. Le rayon du 20 décembre rend cette place à l’image du projet et à son titre. Les contacts fins restent visibles dans la tranche. Pour les compter, on ouvre la pièce dans le lecteur.

*devNDX, rayon du 20 décembre 2026. La couverture reprend une étude du vol réalisée après cette version du rayon.*

## NDEX · Un bord qui se déplace de 156 pixels

<p>
  <img src="assets/app-jeux.png" width="74%" alt="Application NDEX sur ordinateur. Le répertoire occupe la colonne de gauche.">
  <img src="assets/app-jeux-poche.png" width="22.6%" alt="Sur téléphone, les raccourcis passent au-dessus des trois mêmes consoles.">
</p>

Dans le catalogue de consoles, cherchez la Game Boy Advance SP bleue. Elle arrive en troisième position sur les deux écrans. Sur téléphone, les raccourcis ont pris la place du répertoire et le bouton de scan descend sous le pouce. La rangée reste reconnaissable.

Le catalogue de cartes permet une mesure plus précise. Sur deux captures de 1 280 px de large, l’ouverture du répertoire déplace la loupe de 95 à 251 px. Le premier résultat passe de 104 à 260 px. Pour dessiner une troisième largeur, la valeur utile est l’écart de **9 px** qui les sépare dans les deux cas.

[Examiner les captures du banc NDEX](docs/principles.fr.md) · [Voir les premiers raccords](docs/archive.fr.md)

## Appuyer, relâcher, retrouver

![Six états de la touche 05. Le trait du choix reste sous le numéro. Le focus se dessine autour de la touche.](assets/course-touche.png)

Parcourez les touches au clavier. Laquelle répondra à la prochaine pression ? Laquelle explique l’image à l’écran ? Il peut y avoir deux réponses. Le contour extérieur suit le clavier. Le petit trait reste sous le nom de la vue choisie.

Le dessin de la touche peut descendre de deux pixels. Le rectangle qui reçoit l’appui garde sa hauteur. Sinon, un doigt posé contre le bord haut risquerait de quitter la cible au moment même où il l’enfonce.

[Dimensions, six états et vérification au clavier](docs/system.fr.md)

## La matière a-t-elle un travail à faire ?

<p>
  <img src="assets/devndx-impact.jpg" width="48%" alt="Le poinçon de la presse recouvre le disque au moment de la frappe.">
  <img src="assets/devndx-empreinte.jpg" width="48%" alt="Le jeton se présente de face avec les initiales frappées dans le métal.">
</p>

En juillet, le recueil écartait l’imitation des matériaux. En décembre, un visiteur du studio doit choisir entre le laiton, le cuivre et l’acier. Sans les échantillons, les trois noms lui demandent d’imaginer le résultat.

La presse donne une limite à cette liberté. Au moment de la frappe, le poinçon cache les lettres. Le jeton doit se redresser pour qu’on puisse lire l’empreinte. On peut raccourcir la course ou la supprimer. Il faut encore pouvoir vérifier ses initiales et retrouver le métal choisi.

[Suivre le compas, le cadran et la presse](docs/principles.fr.md)

## D’où vient ce dessin ?

Le 10 janvier 2026, les premières planches de NDEX réunissent un coin violet et trois voyants sur le même insigne. La spécification emploie déjà le mot *Retromorphism*. Le 29, le README de NDEX V2 emboîte trois contours autour du contenu. En février, le bord se creuse autour des voyants. En juillet, cette découpe accueille les commandes d’une carte de notes.

Les références consignées en août éclairent ces choix. Le bouton d’éjection de la Super Nintendo européenne présente une grande surface au doigt. Sur une cartouche Game Boy, les stries laissent l’étiquette libre. Les plans de consoles portables montrent où faire aboutir un trait de légende. On retrouve ces trois idées dans le studio.

![Deux études des lettres DEV. La matrice de 35 colonnes sur 17 lignes disparaît dans la plus petite taille.](assets/etude-dev-led-fin-1011.png)

En novembre, la marque du studio fournit un contre-exemple utile. La matrice de points fonctionne en grand. À 96 px, elle mange le dessin des lettres. La petite version garde DEV en or et abandonne la vitre.

[NDEX V1](docs/archive.fr.md#ndex-v1) · [NDEX V2](docs/archive.fr.md#ndex-v2) · [Memoria dans Émergence](docs/archive.fr.md#memoria) · [Les interfaces d’octobre](docs/archive.fr.md#octobre) · [Historique du recueil](docs/history.md)

## Utiliser le recueil

| Pour… | Commencer par… |
| --- | --- |
| Reprendre le lecteur dans une maquette | Le [design system](docs/system.fr.md), puis les trois fichiers de [l’exemple](examples/index.html) |
| Raccorder une recherche à son répertoire | Les [mesures de l’application](docs/principles.fr.md) et les [recettes de construction](docs/anatomy.md) |
| Retrouver les valeurs d’origine | Le [relevé par produit](docs/measured.md), les [variables CSS historiques](tokens/core.css) et le [relevé de décembre](tokens/measured-2026-12-03.md) |
| Relire une interface existante | Les [17 règles](docs/rules.md) et les [archives du dessin](docs/archive.fr.md) |

Les captures d’écran de NDEX proviennent d’un banc de démonstration. Les trois finitions du lecteur sont des propositions de ce recueil. Le code des exemples distingue leurs valeurs des mesures relevées sur les produits.
