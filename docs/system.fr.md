# Design system du rétromorphisme

[Retour au mémoire](../README.fr.md) · [English](system.md) · [Études d’application](principles.fr.md) · [Historique](archive.fr.md)

Le lecteur de la cartouche 05 réunit une coque, une fenêtre, trois touches et trois voyants. On peut le construire avec trois fichiers et trois dessins. Le test le plus instructif consiste à réduire sa largeur pendant que la cartouche est ouverte.

![Le même lecteur en Ivoire à 700 et à 322 pixels de large. La touche Tracé reste choisie.](../assets/formats.png)

## 1. Assembler le lecteur

Ouvrez [examples/index.html](../examples/index.html) dans un navigateur depuis une copie du dépôt. Aucun serveur ni paquet à installer. Pour l’intégrer dans une autre page, reprenez le bloc `data-reader` et conservez les trois chemins vers les illustrations.

| Pièce | Rôle |
| --- | --- |
| [index.html](../examples/index.html) | Ordre de lecture, dessins, noms des vues, boutons et texte annoncé |
| [reader.css](../examples/reader.css) | Finitions, dimensions, états des touches et adaptation à la largeur disponible |
| [reader.js](../examples/reader.js) | Choix de la vue et de la finition, flèches du clavier, position affichée |
| [Cartouche](../assets/retro-cartouche.webp) · [guides](../assets/retro-guides.svg) · [vue éclatée](../assets/retro-eclate.webp) | Dessins de devNDX pour le dossier 05 |

```html
<link rel="stylesheet" href="examples/reader.css">
<!-- Insérer ici le bloc data-reader de l’exemple. -->
<script defer src="examples/reader.js"></script>
```

Chaque lecteur se règle séparément. `data-view="1"` correspond au tracé, la deuxième vue. Les valeurs 0 et 2 affichent la cartouche fermée et la vue éclatée. `data-skin` choisit la finition. Pour changer le réglage initial, mettre aussi à jour les états des boutons et le texte de la légende dans le HTML.

## 2. Dessiner du bord vers le centre

| Pièce | Dimension dans le lecteur | Vérification |
| --- | --- | --- |
| Coque | Marge de 9 à 18 px | La fenêtre ne rejoint jamais le bord extérieur. |
| Vitre et fenêtre | Base de rayon 16 px, rayon intérieur 12 px | Le filet parcourt les quatre angles avec la même épaisseur. |
| Logement | 4 px autour du groupe | Une touche enfoncée reste dans sa rainure. |
| Touche | Rayon de 10 px, hauteur active minimale de 48 px | Le haut et le bas de la cible répondent encore pendant l’appui. |
| Voyants | Diamètre de 10 px, 8 px en format de poche | L’ordre des voyants suit celui des trois touches. |

Les rayons de 16, 12 et 10 px reprennent trois noms du [relevé de décembre](../tokens/measured-2026-12-03.md). Dans la feuille du lecteur, le rayon extérieur vaut la base de la vitre plus la marge. Le reste du tableau décrit ce composant. Dans l’application NDEX, le [relevé du mois d’août](measured.md) donne par exemple des diodes de 12 px espacées de 8 px.

## 3. Décliner une finition

<picture>
  <source media="(max-width: 540px)" srcset="../assets/lecteurs-poche.png">
  <img src="../assets/lecteurs.png" width="100%" alt="Graphite, Ivoire et Plan. Les pastilles donnent, de gauche à droite, la coque, le fond, le texte et la sélection.">
</picture>

| Variable CSS | Graphite | Ivoire | Plan |
| --- | --- | --- | --- |
| `--rm-panel` · coque | `#302E32` | `#E4DFD5` | `#112536` |
| `--rm-screen` · fenêtre | `#16151A` | `#FCF7EB` | `#071622` |
| `--rm-key` · touche | `#444148` | `#FAF7EF` | `#18384C` |
| `--rm-ink` · texte | `#F3EEE3` | `#2A2832` | `#E7F5FE` |
| `--rm-accent` · sélection | `#ECC588` | `#994722` | `#88E2F0` |
| `--rm-on` · texte choisi | `#271B0E` | `#FFF7EE` | `#062331` |
| Relief au repos | 3 px | 2 px | 1 px |
| Retrait du haut de la touche | 2 px | 1 px | 1 px |
| Trame | 32 px | Aucune | 16 px |

Pour dresser un catalogue, commencez par Ivoire. Avec un objet très clair, vérifiez d’abord que son contour se détache de la fenêtre. Pour étudier une pièce, essayez Plan. Ses angles de 6, 4 et 4 px laissent passer davantage de lignes du quadrillage. Graphite réserve la lumière à la sélection et aux repères.

Sur un autre fond, reprendre ensemble les deux couleurs du choix. Cette modification locale permet d’essayer une encre violette sans toucher aux mesures historiques du dépôt.

```css
.rm[data-skin="paper"] {
  --rm-accent: #59417F;
  --rm-on: #FFFAF0;
}
```

## 4. Donner un sens au relief

![Six dessins de la touche 05 sur fond graphite.](../assets/course-touche.png)

| N° | État | Signe visible | Comportement |
| --- | --- | --- | --- |
| 01 | Repos | Tranche inférieure | La touche attend. |
| 02 | Survol | Face éclaircie | La vue reste en place. |
| 03 | Appui | La face s’enfonce | La cible garde sa hauteur. |
| 04 | Choix | Fond, trait et voyant | Une seule touche porte `aria-pressed="true"`. |
| 05 | Focus | Contour extérieur de 3 px | Tab avance sans déplacer la sélection. |
| 06 | Indisponible | Inscription atténuée | Le bouton natif `disabled` est ignoré par les flèches. |

Dans cet exemple, Objet, Tracé et Éclaté restent accessibles. L’état 06 sert à préparer le cas d’une illustration manquante. Si une vue disparaît en cours de lecture, choisir une vue disponible avant de désactiver l’ancienne.

Avec les flèches, le focus et la vue avancent ensemble. Début et Fin atteignent les extrémités. Avec Tab, seul le focus se déplace. Entrée et Espace activent le bouton qui le porte. Les trois voyants répètent la sélection. Le texte du bouton et le trait restent utiles quand on distingue mal leur couleur.

La [première grille de NDEX](archive.fr.md#ndex-v1) donne une raison de vérifier les libellés. Trois points pleins y indiquaient une forte confiance dans un prix. Sur la fiche, ils pouvaient aussi désigner un jeu neuf ou sous scellé. Pour tester une nouvelle déclinaison, masquez les voyants. Le nom de la vue et sa position doivent rester lisibles.

## 5. Choisir les caractères et la largeur

Le mémoire emploie Unbounded pour les titres, Space Grotesk pour le texte et JetBrains Mono pour les chiffres. Le lecteur autonome accepte les familles locales `Espace` et `Jet` et utilise sinon les polices système. Il ne télécharge aucune fonte.

La règle de poche s’applique à la largeur du composant. À 460 px ou moins, le compteur, les petits pictogrammes et les inscriptions secondaires disparaissent. Le numéro de cartouche et les trois libellés restent en place. À 461 px, vérifiez le retour du compteur. Un lecteur dans une colonne étroite sur ordinateur doit aussi passer en poche.

## 6. Vérifier le retour

1. Sélectionner Éclaté puis changer les trois finitions. Le fond apparaît sous le circuit à chaque passage.
2. À 322 px et à 700 px, vérifier le numéro de la pièce et le libellé souligné. Élargir le lecteur sans le recharger.
3. Passer sur une autre touche avec Tab. Le contour se déplace, le circuit reste visible.
4. Activer Tracé au clavier. Les traits rejoignent les deux arêtes. La diode centrale s’allume.
5. Revenir à Objet. Aucun guide ne doit subsister. Refaire le parcours en mouvement réduit. Le lecteur change d’état sans attendre une animation.

Pour adapter ces règles à une commande continue, [suivre le cadran et sa légende](principles.fr.md). Pour comparer le lecteur aux versions antérieures, consulter [l’anatomie des composants](anatomy.md) et les [valeurs relevées dans les produits](measured.md).
