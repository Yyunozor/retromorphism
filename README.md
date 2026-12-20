[Français](README.fr.md)　·　[Design system](docs/system.md)　·　[Construction](docs/principles.md)　·　[Archive](docs/archive.md)

<h1>
<picture>
  <source media="(max-width: 540px)" srcset="assets/retromorphism-poche.svg">
  <img src="assets/retromorphism.svg" alt="Retromorphism. A mechanical swift flies across the devNDX studio window." width="100%">
</picture>
</h1>

**A screen fits into a shell. Search, navigation and content form a single device.**

In the devNDX studio you can pause a swift in flight, zoom in on the bird and return to the landscape. The playhead stays on the same fraction of a second. You can see how the wing folds, then find the bird against the mountain at that same instant.

Retromorphism grew out of NDEX, an app for collectors. It borrows the outlines of console cases, the travel of their keys and the way a cartridge fits into its slot. This guide follows those details into working interfaces.

## One reader, three finishes

<picture>
  <source media="(max-width: 540px)" srcset="assets/lecteurs-poche.png">
  <img src="assets/lecteurs.png" width="100%" alt="Reader 05 in Graphite, Ivoire and Plan. The three views show a closed cartridge, its construction lines and its circuit board.">
</picture>

Cartridge 05 comes from devNDX. The reader built around it is a working example you can take apart. **Objet** shows the cartridge as you would pick it up. **Tracé** extends the edges of its shell. **Éclaté** separates the label, cover, circuit board and base.

Each reader in the picture has a different finish and a different view. In a local copy of the [working example](examples/index.html) those choices are independent. Select Éclaté, then switch finishes. All four layers should stay apart.

| Proposed finish | What to look at | What changes |
| --- | --- | --- |
| Graphite | The travel of a key | A 3 px lip and a brass line around the screen |
| Ivoire | The silhouette of the object | A plain background, a terracotta selection and darker guides |
| Plan | The construction of the part | A 16 px grid, tighter corners and fixed-width labels |

[Build the reader](docs/system.md) · [Stylesheet](examples/reader.css) · [Key behaviour](examples/reader.js)

## What leaves the shelf

<picture>
  <source media="(max-width: 540px)" srcset="assets/local-390-rayon.jpg">
  <img src="assets/local-1440-rayon.jpg" width="100%" alt="Six devNDX projects. Cartridge 05 carries the title Rétromorphisme on its label.">
</picture>

Find the fifth cartridge. Cover it with your hand. You should be left with an empty slot. If the title stays on the shelf, the cartridge loses its name the moment you pick it up.

In an earlier design six large pictograms and protruding contacts took up much of each face. The 20 December shelf gives that space back to the picture and title of each project. Thin contacts still show along the edge. To count them, open the cartridge inside the reader.

*devNDX shelf, 20 December 2026. The cover uses a flight study drawn later that day.*

## NDEX · An edge that moves 156 pixels

<p>
  <img src="assets/app-jeux.png" width="74%" alt="NDEX desktop app with the directory beside the list.">
  <img src="assets/app-jeux-poche.png" width="22.6%" alt="On a phone, shortcuts sit above the same three consoles.">
</p>

Look for the blue Game Boy Advance SP. It comes third in both pictures. On a phone the shortcuts have taken over from the directory and the scan key sits under your thumb. The row is still recognisable.

The card catalogue lets us measure another relationship. In two captures, each 1,280 pixels wide, opening the directory moves the search icon from 95 to 251 px. The first result moves from 104 to 260 px. If you were to draw a third width, the useful number would be the **9 px** that separate their edges in both views.

[Inspect the original NDEX captures](docs/principles.md) · [See how the edges first met](docs/archive.md)

## Press, release, return

![Six states of key 05. A mark sits beneath the selected number. Keyboard focus goes around the outside.](assets/course-touche.png)

Tab across the keys. Which one will respond to the next press? Which one explains the picture on screen? The answers may differ. The outside ring follows the keyboard. A short line stays under the name of the selected view.

The face of a key can travel two pixels while its target keeps its full height. Otherwise a finger resting on the top edge could slip off the target at the very moment it presses down.

[Dimensions, six states and keyboard checks](docs/system.md)

## What does the material tell you?

<p>
  <img src="assets/devndx-impact.jpg" width="48%" alt="The press covers the disc as the die strikes.">
  <img src="assets/devndx-empreinte.jpg" width="48%" alt="The token turns to show the initials in the metal.">
</p>

In July the guide ruled out imitation materials. In December a visitor to the studio has to choose between brass, copper and steel. Without samples, three names leave the result to the imagination.

The press also shows where detail gets in the way. At the moment of impact the die covers the initials. The token has to turn towards you before you can read them. Shorten the stroke or skip it altogether and the same test holds. Can you check the letters and tell which metal you chose?

[Follow the compass, dial and press](docs/principles.md)

## Where the drawing began

On 10 January 2026 an early NDEX badge combined a purple corner and three lights. The specification already used the word *Retromorphism*. On the 29th the NDEX V2 README drew three outlines around the content. In February the edge dipped below the lights. By July the cutout held controls for a map of notes.

The references recorded in August shed light on those choices. The eject key on a European Super Nintendo gives your finger a broad surface. The ribs of a Game Boy cartridge leave its label clear. Technical drawings of handheld consoles show exactly where a leader line should end. All three ideas turn up in the studio.

![The DEV study pairs a 35 by 17 dot display with three sizes of the studio mark.](assets/etude-dev-led-fin-1011.png)

In November the studio mark provided a useful counterexample. The dot matrix carries the letters at large sizes. At 96 pixels it obscures them. The small version keeps DEV in gold and drops the glass.

[NDEX V1](docs/archive.md#ndex-v1) · [NDEX V2](docs/archive.md#ndex-v2) · [Memoria in Émergence](docs/archive.md#memoria) · [October layouts](docs/archive.md#october) · [Earlier versions of the guide](docs/history.md)

## Using this repository

| Task | Start here |
| --- | --- |
| Put the reader in a mockup | The [design system](docs/system.md) and the three files of the [example](examples/index.html) |
| Join search to a directory | The [app measurements](docs/principles.md) and [component recipes](docs/anatomy.md) |
| Find an original value | The [product comparison](docs/measured.md), [historical CSS](tokens/core.css) and [December measurements](tokens/measured-2026-12-03.md) |
| Review an interface | The [17 rules](docs/rules.md) and [illustrated archive](docs/archive.md) |

The NDEX captures use sample data. The three reader finishes are proposals for this guide. Their values live with the example, separate from measurements of the products.
