# Dessiner un mécanisme

[Retour au rétromorphisme](../README.fr.md) · [English](principles.md) · [Design system](system.fr.md)

## Un même bord pour la recherche et ses résultats

![NDEX avec le répertoire réduit. La recherche commence au-dessus de Mélodelfe.](../assets/ndex-console-bureau.png)

![NDEX avec le répertoire ouvert. La loupe et la première carte ont suivi le même déplacement.](../assets/ndex-console-ouvert.png)

Les deux captures du banc de l’application font 1 280 × 850 pixels. Mesurez à partir du bord gauche de chacune, sur les images à leur taille d’origine.

| Repère | Réduit | Ouvert | Déplacement |
| --- | --- | --- | --- |
| Bord de la loupe, ligne 81 | 95 | 251 | +156 px |
| Bord de Mélodelfe, ligne 270 | 104 | 260 | +156 px |
| Écart entre les deux | 9 | 9 | 0 px |

La mesure vaut pour ces images. Pour adapter le dessin, partez du bord du volet et placez la recherche et la grille par rapport à ce même bord. Ouvrez et refermez. La loupe doit retrouver sa place au-dessus des cartes, même si les libellés ont besoin d’une colonne plus large.

Sur téléphone, changez de disposition. Une touche peut occuper 44 pixels de hauteur alors que son relief n’en mesure que 32. Laissez six pixels actifs au-dessus et au-dessous. Essayez le premier et le dernier pixel, puis vérifiez le choix au clavier.

<details><summary>Voir la même sélection sur téléphone</summary>

![Voir la même sélection sur téléphone](../assets/ndex-console-poche.png)

</details>

## Où poser l’équerre ?

![L’équerre s’appuie sur le coin supérieur gauche du rectangle. Le compas trace le D.](../assets/devndx-appui.jpg)

Au début du tracé de devNDX, la plaque a quatre angles droits. L’équerre se pose à gauche, le compas ouvre le D. Si on donnait d’emblée son contour final à la plaque, le coin manquerait sous l’instrument.

![L’équerre a quitté la plaque. Quatre diagonales marquent les coins encore entiers.](../assets/devndx-coupe.jpg)

L’équerre se retire. Les quatre traits obliques indiquent où couper. Le trait et le métal perdent leurs coins ensemble. Pour vérifier le dessin, revenez une image avant la coupe. La pièce doit encore être entière.

## Une seule position pour la roue et la légende

<p align="center">
  <img src="../assets/devndx-plan-mobile.jpg" width="41%" alt="03. L’agent de relecture repère les frais de livraison manquants.">
  <img src="../assets/devndx-validation.jpg" width="41%" alt="04. La lumière rejoint la commande de validation. La personne décide.">
</p>

<details><summary>Détail de la relecture sur ordinateur</summary>

![Détail de la relecture sur ordinateur](../assets/devndx-plan-large.jpg)

</details>

Dans l’étude de décembre, cinq offres ont chacune quatre étapes. La roue a donc vingt arrêts. On peut retrouver le dessin et le texte à partir d’un seul entier. Ce petit modèle décrit les arrêts, y compris après un retour en arrière.

```js
function position(index) {
  if (!Number.isInteger(index) || index < 0 || index >= 20) throw new RangeError()
  return {
    offre: Math.floor(index / 4) + 1,
    etape: index % 4 + 1,
    angle: 4.5 * index
  }
}
```

L’angle mesure la course depuis le premier arrêt. Le sens de rotation à l’écran dépend du dessin de la roue.

| Arrêt depuis zéro | Offre | Étape | Course |
| --- | --- | --- | --- |
| 6 | Agents | 03 · Relecture | 27° |
| 7 | Agents | 04 · Validation | 31,5° |
| 8 | Données | 01 | 36° |

Revenez de 8 à 7. Le dessin doit rallumer la manette. Au cran précédent, c’est la cartouche de relecture qui reprend la lumière. Vérifiez aussi la valeur annoncée au clavier.

## Quand la presse se ferme

<picture>
  <source media="(max-width: 540px)" srcset="../assets/devndx-presse-mobile.jpg">
  <img src="../assets/devndx-presse-large.jpg" alt="La presse de devNDX. Le monogramme du champ Initiales se retrouve sur le coulisseau, juste au-dessus du disque de laiton." width="100%">
</picture>

Dans [l’atelier de devNDX](https://devndx.ch/studio/#accueil/parcours/design), remplacez NDX par deux lettres. Regardez entre les montants de la presse. Le poinçon a changé. Le disque, lui, est encore vierge.

<p align="center">
  <img src="../assets/devndx-impact.jpg" width="41%" alt="Le coulisseau est descendu. L’outil masque le centre du disque.">
  <img src="../assets/devndx-empreinte.jpg" width="41%" alt="La presse passe au second plan. Le jeton de laiton se présente de face.">
</p>

Le poinçon cache l’empreinte au moment où elle apparaît. Le jeton se redresse ensuite pour qu’on puisse la lire. La touche « Frapper le jeton » devient « Revenir à la presse ». Sous le doigt, c’est toujours la même touche.

## Quand garder le métal ?

Sur les trois échantillons de la presse, le grain sert à choisir une finition. Le métal sélectionné porte aussi une coche et un nom. Même une fois le jeton frappé, on peut retrouver la matière choisie sans avoir à deviner la couleur d’un reflet.

Quand le mouvement est réduit, on peut passer directement du disque vierge à la pièce frappée. La lecture des initiales reste possible avant et après.

## Essayer le dessin en sens inverse

1. Retirez la cartouche. Son titre doit partir avec elle.
2. Remontez le poinçon. Les lettres choisies doivent se lire sur la pièce.
3. Refermez le répertoire. La recherche et le premier résultat doivent garder leur écart.
4. Refaites le trajet sans animation. Où peut-on encore lire le choix ?

La vitrine de NDEX apporte une idée de châssis. Pour décider combien de commandes garder à l’intérieur, partez du travail en cours. Voir comment lire un numéro prend une seule carte. Comparer des éditions en demande plusieurs.

## Repères

Le terme anglais figure dans la [spécification de NDEX V1](archive.fr.md#ndex-v1) du 10 janvier 2026. Le README de la V2 emploie « Retromorphisme SNES » le 29. La spécification du 7 février décrit l’emboîtement des surfaces. En juillet, le premier recueil autonome écarte l’imitation des matériaux. L’atelier de devNDX donne en décembre une raison de revoir cette règle. Si le visiteur choisit entre trois métaux, il doit pouvoir comparer leur aspect avant la frappe.

[Parcourir les archives](archive.fr.md) · [Lire les règles de construction](rules.md)
