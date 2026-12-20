# Drawing a mechanism

[Back to Retromorphism](../README.md) · [Français](principles.fr.md) · [Design system](system.md)

## One edge for search and results

![NDEX with its directory collapsed. Search begins above the first card.](../assets/ndex-console-bureau.png)

![NDEX with its directory open. The magnifying glass and the first card have moved together.](../assets/ndex-console-ouvert.png)

Both screenshots of the app measure 1,280 × 850 pixels. Take each reading from the left edge of the original image.

| Landmark | Closed | Open | Shift |
| --- | --- | --- | --- |
| Left edge of the magnifier at y = 81 | 95 | 251 | +156 px |
| Left edge of the first card at y = 270 | 104 | 260 | +156 px |
| Gap between them | 9 | 9 | 0 px |

These numbers describe this pair of images. To adapt the layout, give the field and the grid a shared origin at the edge of the directory. Open it and close it. The magnifier should keep its position relative to the first card even when longer labels call for a wider column.

On the phone a 44-pixel tap target can hold a 32-pixel key face. Keep the six pixels above and below the face active. Try tapping the outer edges and check that you can also select the key from the keyboard.

<details><summary>See the same selection on a phone</summary>

![See the same selection on a phone](../assets/ndex-console-poche.png)

</details>

## Where does the square rest?

![A square rests on the upper left corner while a pair of compasses traces the D.](../assets/devndx-appui.jpg)

At the start of the devNDX drawing, the plate has four right angles. The square sits on the left corner while the compasses trace the D. Give the plate its finished outline too early and there is a gap under the tool.

![The square has lifted away. Four oblique strokes mark the cuts on the intact corners.](../assets/devndx-coupe.jpg)

The square lifts away. Four diagonal lines mark the cuts. The outline and the metal lose their corners together. To check the drawing, go back one frame before the cut. The plate should still be whole.

## Drive the dial and legend from one position

<p align="center">
  <img src="../assets/devndx-plan-mobile.jpg" width="41%" alt="03. The review step finds a missing delivery charge.">
  <img src="../assets/devndx-validation.jpg" width="41%" alt="04. The light moves to the hand control for approval.">
</p>

<details><summary>See the review step on desktop</summary>

![See the review step on desktop](../assets/devndx-plan-large.jpg)

</details>

In the December study, each of five services has four steps. That gives the dial twenty stops. This small model uses one integer to recover the current drawing and text, including on the way back.

```js
function position(index) {
  if (!Number.isInteger(index) || index < 0 || index >= 20) throw new RangeError()
  return {
    service: Math.floor(index / 4) + 1,
    step: index % 4 + 1,
    angle: 4.5 * index
  }
}
```

The angle measures travel from the first stop. The sign of the rotation on screen depends on how the dial is drawn.

| Zero-based stop | Service | Step | Travel |
| --- | --- | --- | --- |
| 6 | Agents | 03 · Review | 27° |
| 7 | Agents | 04 · Approval | 31.5° |
| 8 | Data | 01 | 36° |

Go back from 8 to 7. The hand control should light up again. One more click back and the highlight should move to the review cartridge. Check the value announced during keyboard navigation too.

## Where the mark appears

<picture>
  <source media="(max-width: 540px)" srcset="../assets/devndx-presse-mobile.jpg">
  <img src="../assets/devndx-presse-large.jpg" alt="The devNDX press. The monogram in the initials field also appears on the moving head above a blank brass disc." width="100%">
</picture>

In the [devNDX studio](https://devndx.ch/studio/#accueil/parcours/design), replace NDX with two letters. Look between the columns. The die has changed. The disc is still blank.

<p align="center">
  <img src="../assets/devndx-impact.jpg" width="41%" alt="The head has dropped. The tool covers the centre of the disc.">
  <img src="../assets/devndx-empreinte.jpg" width="41%" alt="The press recedes as the brass token turns to face the reader.">
</p>

The die hides the impression at the very moment it makes it. The token tilts forward so you can check the lettering. The key under your finger now takes you back to the press.

## When does metal help?

The grain of the three metal samples helps you choose a finish. The selected metal also has a check mark and a name. After the strike, you can still identify the metal without having to read the colour of a reflection.

With reduced motion the blank can give way directly to the finished token. The lettering remains legible before and after the strike.

## Try the return trip

1. Lift a cartridge. Its title should travel with it.
2. Raise the die. Check the initials on the token.
3. Close the directory. Check the gap between search and the first result.
4. Repeat with motion off. Can you still tell what you chose?

The NDEX website offers a useful frame. What goes inside depends on the task. One card is enough to show where to find its number. Comparing editions takes more than one.

## Dates

The [NDEX V1 specification](archive.md#ndex-v1) uses the term on 10 January 2026. The V2 README says “Retromorphisme SNES” on the 29th. The 7 February specification describes how the surfaces fit together. In July, the first standalone guide ruled out imitation materials. By December the devNDX studio offered a reason to revisit that rule. Someone choosing between three metals needs to compare their appearance before striking a token.

[Browse the archive](archive.md) · [Read the construction rules](rules.md)
