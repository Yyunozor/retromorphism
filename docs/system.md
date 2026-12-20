# Retromorphism design system

[Overview](../README.md) · [Français](system.fr.md) · [Case studies](principles.md) · [Archive](archive.md)

The reader for cartridge 05 has a shell, a window, three keys and three lights. You can build it with three files and three drawings. Try narrowing the reader with the cartridge open.

![The Ivoire reader at 700 and 322 pixels. Tracé stays selected.](../assets/formats.png)

## 1. Assemble the reader

Open [examples/index.html](../examples/index.html) in a browser from a local copy of the repository. The example runs without a server or a package install. To embed it in another page, copy the `data-reader` block and keep the three image paths relative to that page.

| Part | Responsibility |
| --- | --- |
| [index.html](../examples/index.html) | Reading order, images, key labels, controls and announcements |
| [reader.css](../examples/reader.css) | Finishes, dimensions, key states and layout at narrow widths |
| [reader.js](../examples/reader.js) | View and finish selection, keyboard operation and position display |
| [Cartridge](../assets/retro-cartouche.webp) · [guides](../assets/retro-guides.svg) · [exploded view](../assets/retro-eclate.webp) | Original drawings from devNDX project 05 |

```html
<link rel="stylesheet" href="examples/reader.css">
<!-- Insert the data-reader block from the example here. -->
<script defer src="examples/reader.js"></script>
```

Each reader keeps its own state. `data-view="1"` means Tracé, the second view. Values 0 and 2 show the closed cartridge and the exploded view. `data-skin` selects the finish. If you change the initial setting, match the pressed buttons and the caption to it in the HTML.

## 2. Work from the edge inwards

| Part | Reader dimension | Check |
| --- | --- | --- |
| Shell | Gutter from 9 to 18 px | The window never reaches the outside edge. |
| Glass and window | 16 px base radius, 12 px inner radius | The line keeps its weight as it rounds each corner. |
| Socket | 4 px around the keys | A pressed key stays inside its slot. |
| Key | 10 px radius, at least 48 px of active height | The top and bottom of the target still respond during a press. |
| Lights | 10 px across, 8 px in the pocket layout | The order matches the three keys. |

The 16, 12 and 10 px values come from the [December measurements](../tokens/measured-2026-12-03.md). The outside radius of this reader adds the gutter to the base radius of the glass. The remaining dimensions describe this example. In the NDEX app the [August notes](measured.md) record 12 px lights with an 8 px gap.

## 3. Choose a finish

<picture>
  <source media="(max-width: 540px)" srcset="../assets/lecteurs-poche.png">
  <img src="../assets/lecteurs.png" width="100%" alt="Graphite, Ivoire and Plan. Each group of swatches shows shell, screen, type and selection.">
</picture>

| CSS property | Graphite | Ivoire | Plan |
| --- | --- | --- | --- |
| `--rm-panel` · shell | `#302E32` | `#E4DFD5` | `#112536` |
| `--rm-screen` · window | `#16151A` | `#FCF7EB` | `#071622` |
| `--rm-key` · key | `#444148` | `#FAF7EF` | `#18384C` |
| `--rm-ink` · text | `#F3EEE3` | `#2A2832` | `#E7F5FE` |
| `--rm-accent` · selection | `#ECC588` | `#994722` | `#88E2F0` |
| `--rm-on` · selected text | `#271B0E` | `#FFF7EE` | `#062331` |
| Resting lip | 3 px | 2 px | 1 px |
| Inset at the top of a selected key | 2 px | 1 px | 1 px |
| Grid | 32 px | None | 16 px |

For a catalogue, try Ivoire first. Check the edges of light objects against the window. For technical drawing, Plan tightens the radii to 6, 4 and 4 px to leave more of the grid visible. Graphite saves its brightest accents for the selection and reference marks.

Change the two selection colours as a pair. This local override tries a violet key without altering historical product measurements.

```css
.rm[data-skin="paper"] {
  --rm-accent: #59417F;
  --rm-on: #FFFAF0;
}
```

## 4. Give depth a job

![Six drawings of key 05 in Graphite.](../assets/course-touche.png)

| No. | State | Visible clue | Behaviour |
| --- | --- | --- | --- |
| 01 | Rest | Bottom lip | The key is ready. |
| 02 | Hover | Lighter face | The view stays put. |
| 03 | Press | The face sinks | The target keeps its height. |
| 04 | Selection | Fill, underline and light | One key carries `aria-pressed="true"`. |
| 05 | Focus | 3 px outside ring | Tab moves without selecting a view. |
| 06 | Unavailable | Dimmed label | Arrow keys skip a native `disabled` button. |

All three views are available in this example. State 06 covers the case of a missing drawing. If a view becomes unavailable during use, move to a view that exists before disabling the old key.

The arrow keys move focus and selection together. Home and End go to the first and last available keys. Tab moves focus alone. Enter and Space activate the focused button. The lights repeat the selected position. The label and underline can still be read without colour.

The [first NDEX grid](archive.md#ndex-v1) shows why the labels matter. Three dots meant high confidence in a price. On a game listing they could also mean new or sealed. When trying a new finish, cover the lights. You should still be able to name the view and tell which key is down.

## 5. Set type and width

The essay uses Unbounded for titles, Space Grotesk for text and JetBrains Mono for figures. The standalone reader accepts the local font names `Espace` and `Jet` and otherwise uses system fonts. It makes no font requests.

The pocket rule measures the component. At 460 px or less, the counter, key icons and secondary inscription disappear. The cartridge number and three labels stay. At 461 px, check that the counter returns. A narrow desktop column should also trigger the pocket layout.

## 6. Test the return trip

1. Select Éclaté and switch finishes. The base should remain visible below the circuit.
2. At 322 and 700 px check the cartridge number and underline. Widen the reader without reloading it.
3. Tab to a different key. The outside ring should move while the circuit remains visible.
4. Activate Tracé from the keyboard. The lines meet the edges and the middle light comes on.
5. Return to Objet. No guides should remain. Repeat with reduced motion. The reader changes state without waiting for animation.

For a continuous control, [follow the dial and its caption](principles.md). Compare the reader with the [original component recipes](anatomy.md) and the [values recorded in the products](measured.md).
