# Measured

The detail behind the [README](../README.md): the four appliances that use
the language, the values they share and where they part. The NDEX app and
Memoria were read on 2026-08-01, the NDEX television and devNDX on
2026-12-03.

## Four appliances

Retromorphism was born on **NDEX** — a Swiss price index for retro games and
Pokémon cards — and later adopted by **Memoria**, an instrument that shows the
shape of a knowledge base. A design language that only ever dressed the product
it was made for has proved nothing; this one survived a port to an appliance of
a different nature, and it did not survive unchanged.

Since then it has reached two more. On 2026-12-03 it runs on four:

- **The NDEX app**, the origin. It falls back to a light material when the
  visitor has not chosen one; since 2026-11-13 its settings offer three, cream,
  dark and graphite.
- **The NDEX television**, the v2. It is the front page of
  [nd-x.app](https://nd-x.app), dark only, and dressed by a versioned token file
  in which every token carries a usage note.
- **Memoria**, the adopter.
- **devNDX**, the site of a studio, at [devndx.ch](https://devndx.ch). Dark,
  with no token file of its own. A shared stylesheet it loads declares 25 of
  the 41 colour tokens of the v2 file under their v2 names, 22 of them at the
  v2 value, and all six of its radii. Each scene names its other colours for
  itself.

So the repository is in two layers:

- **The core** — what the NDEX app and Memoria resolve to the same value,
  measured 2026-08-01, with the principles and rules drawn from both. The two
  newer appliances are checked against it below.
- **The dialects** — where the appliances legitimately differ. None is a drift
  to be corrected: a language that produces only one device is a template.

#### The television

[nd-x.app](https://nd-x.app) opens on a television, added to the NDEX source
on 2026-09-30: a dark set on a near-black wall, its screen above a console of
keys for power, programmes 1 to 5, source and menu. It replaced the shopfront,
which moved to [history.md](history.md) with the light captures of
the origin.

The set switches itself on a moment after a visitor arrives, starting with a
single gold line across the black screen, and the power key sends it to
standby. On a phone, standby keeps a power key, a menu key and a graduated
dial with a gold needle.

![The NDEX television switching on: a single gold line across the black screen](../assets/ndex-tv-allumage.webp)

Captured 2026-12-03 from the live site.

| Standby, phone width | Programme 4, adding NDEX to a home screen (cropped) |
|---|---|
| ![](../assets/ndex-tv-veille-telephone.webp) | ![](../assets/ndex-tv-installer.webp) |

## The measured core

Thirteen values appear in the NDEX app and in Memoria at the same value,
reached separately over several months. Read on 2026-08-01 from source and
computed styles on both sides.

On 2026-12-03 the same thirteen were looked for in the two newer appliances: in
the v2 token file, as it stood in the NDEX source of 2026-12-01, and in the 34
stylesheets that devndx.ch served with its studio page that day. A value counts as present when it appears as hex, in
`rgb()`, in `rgba()` or as a bare triplet. Every count has its command in
[measured-2026-12-03.md](../tokens/measured-2026-12-03.md).

| Token | Value | NDEX app | Memoria | NDEX v2 | devNDX |
|---|---|---|---|---|---|
| `--rm-amber` | `#E2B84E` | `retro-accent` | `--amber` | `ambre` | `--ambre`, never read |
| `--rm-gold` | `#D4A84C` | `accent-gold` | `--kraft` | `gold` | `--gold`, `--rg-or` |
| `--rm-alert` | `#FF6B6B` | `diode-red` | `--warn` | `diode-red` | `--diode-red` |
| `--rm-accent-dark` | `#9B74F2` | `retro-accent` | `--accent` | `violet` | `--violet`, never read |
| `--rm-violet-muted` | `#7C6B9E` | `accent-muted` | `--accent` | — | — |
| `--rm-ink` | `#2A2832` | `text-1` | `--text` | — | — |
| `--rm-ink-muted` | `#5A5370` | `text-3` | `--muted` | — | — |
| `--rm-ink-faint` | `#7C7890` | `text-2` | `--faint` | — | — |
| `--rm-rule` | `#A8A0BC` | `border-2` | `--line` | — | — |
| `--rm-bg-dark` | `#1E1D24` | `app-bg` | `--bg` | — | one gradient stop |
| `--rm-rule-dark` | `#4F4764` | `border-1` | `--line` | — | — |
| `--rm-rule-2-dark` | `#3A3845` | `border-2` | `--line2` | — | two 1px hairlines, one diode |
| `--rm-ink-dark` | `rgba(255,255,255,.90)` | `text-1` | `--text` | — | — |

Four of the thirteen are in the v2 file and six are in devNDX. Four are found
in every source read, both codebases in August and the v2 file and devNDX in
December: amber, gold, alert red and the violet `#9B74F2`. devNDX declares the
amber and the violet under their v2 names, `--ambre` and `--violet`, and
nothing served with its studio page reads either property.

## Version 2

The television is dressed by a token file named *Rétromorphisme v2 NDEX*,
version 2, with a single theme, dark. Each of its 105 tokens carries a usage
note that says what the value is for and where it goes. A script compiles the
file to CSS, 90 custom properties and 17 type classes, and the output asks not
to be edited by hand. The file no longer dresses the television alone. Outside
the television's own folder, 12 source files import its stylesheet in code
(comments and documentation left out): one is the page that shows the television, and the others include
eight files of the app's screens and its bottom navigation. Read on 2026-12-03
from the NDEX source of 2026-12-01; the commands are in
[measured-2026-12-03.md](../tokens/measured-2026-12-03.md).

| Family | Tokens |
|---|---|
| Colour | 41 |
| Type styles | 17, in 5 groups |
| Spacing | 15 |
| Radius | 6 |
| Shadow | 10 |
| Duration | 9 |
| Easing | 4 |
| Opacity | 3 |

**Groups the core does not carry.** Relief for keys and plastic caps, made of
insets and a hard 2px ledge; a pressed key stays where it is and darkens.
Recessed boxes, slabs and windows cut into the shell. Glows for telltales and
diodes. A four-step green LCD ramp, noted as decoration and never text. Named
radii: glass 16px, window 12px, key 10px, then 6px, 4px and fully round. Nine
durations from 150 ms to 3400 ms, and four easings, one of them a spring. Two
tokens, the 3400 ms duration `luit` and the opacity `luit-bas`, are declared,
and nothing in the NDEX source reads them.

**What survives from the core.** The v2 file keeps the core's signal colours at
the same value and replaces its grounds.

- Kept: amber, the colour of the Source door when no door is chosen; gold, for
  display text, the selected chip, the call to action and the power telltale;
  violet, the colour of the Retro door; alert red, the standby diode on the
  power key. The two dark shell levels, `s2` `#36353A` and `s3` `#27262A`, are
  kept too, each noted as taken from the base, and so is the 1px black frame,
  as `ink` `#000000`.
- Replaced: the light canvas and `s1`, the muted violet, the four ink colours,
  the three rule colours and the dark background. The whole page is now `mur`
  `#050408`, the shell of the set is `coque` `#141319`, and text is the ivory
  `#f4f1f9`.

**Diodes.** The television's file and the app's diode constants agree on gold
and red, and part on the rest.

| Diode | Television (v2 file) | App (diode constants) |
|---|---|---|
| gold | `#f4c95d` | `#F4C95D` |
| red | `#ff6b6b` | `#FF6B6B` |
| blue | `#a98cf6` | `#6FA8FF` |
| off | `#3a3740` | `#D9D4E4` |
| green | — | `#5FD38C` |

**The green diode.** On 2026-11-13 the app's diode constants gained a fourth
lit colour, green `#5FD38C`, and a rule written beside it: green marks an
identity the scanner is sure of, and it never marks a price. The television's
file does not carry it.

## Where the dialects part

Measured 2026-08-01, the NDEX app and Memoria open side by side. Each side is
right for its appliance.

| Trait | NDEX (origin) | Memoria (adopter) |
|---|---|---|
| Frame | `1px solid #000` | `2px solid var(--outline)` |
| Diode | 12px, 8px gap | 6, 8 or 9px |
| Movement | diodes breathe (2000 ms loop) | chrome deliberately static |
| Hexagon | forbidden | carries the count |
| Corner radii | `6px 6px 14px 14px` on the tab bar | families of `16/16/22/22`, `18/18/12/12` |
| Default theme | light, served over a dark preference | dark |

The first version of this table gave the NDEX diode as 16px. The app's diode
constants said 12px, 8px gap, on 2026-08-07, and so do `tokens/core.json`
and the diode recipe in [anatomy.md](anatomy.md); the cell now
follows them.

Strip the colour, keep frames, grooves and radii, and ask whether it still
reads as one appliance: the answer is **two**. A language honest about that is
usable; one that hides it is a template that fits neither product.

The two newer appliances, read on 2026-12-03, the v2 file from the NDEX source
and devNDX from the stylesheets its site serves:

| Trait | NDEX television (v2) | devNDX |
|---|---|---|
| Tokens | one file, 105 tokens with usage notes | no token file; 320 custom properties, 136 of them colours; a shared stylesheet declares 25 v2 colour tokens by name |
| Theme | dark only | dark |
| Frame | `ink` `#000000`, the 1px black frame | eight 1px black borders; the most frequent border colour is an ivory hairline at .09 alpha |
| Diode | 8px glow (`diode-on`); size not read | 5 to 14px wide, none at 12px |
| Corner radii | named: 16, 12, 10, 6, 4px and round | most used: `50%`, `12px`, `10px`; none of the core's moulded module radii |
| Ivory `244,241,249` | at 6 alphas | at 34 alphas |
| Golds | not counted | 9 distinct values over 16 properties named `-or`, `-gold`, `-brass` or `-tone` |
| Type faces | Space Grotesk, JetBrains Mono, Press Start 2P; Unbounded for titles | the same four, declared as font variables in the shared stylesheet; Press Start 2P is `--font-pixel` |

The colourless test above has not been run on these two.

## The four principles, in full

**Matter over shadow.** Depth is surface levels and frames, never drop
shadows. The NDEX app inverts it, with dark shells *inside* a light canvas.
Memoria, the NDEX television and devNDX stack dark on dark.

```
canvas #E3E0EA  ← the page
  s1   #D9D4E0  ← cards, panels
    s2 #36353A  ← dark shells: search, tabs, footer
      s3 #27262A ← grooves, dividers
```

> **Revised 2026-12-03.** *Never drop shadows* was already too strong when it
> was written. This repository's own recipes break it: rule 11 in
> [rules.md](rules.md) ends on a soft shadow, `0 8px 24px`, and the
> diode recipe in [anatomy.md](anatomy.md) glows at `0 0 7px`. The v2
> file goes further and makes shadow a family of ten tokens. Four of them are
> insets blurred at an offset, for recessed boxes and pressed keys; the window,
> for one, is `inset 0 2px 10px`. Raised parts and edges get a hard 1px or 2px
> ledge with no blur. The only blur these tokens cast outside an element is a
> glow at zero offset, for the telltales, the diodes and the gold call to
> action. In the NDEX source of 2026-12-01, the one stylesheet that reads the
> telltale glow sets it as a `box-shadow`. Outside the tokens, the television's
> own stylesheet casts blurred shadows at an offset, such as
> `drop-shadow(0 6px 8px rgba(0,0,0,0.7))` under a fan of small cartridges.
> The television leaves the inversion too: its page is a near-black wall and
> its shell is dark. The NDEX app still falls back to its light material.

**Two type registers, never three.** A grotesque to read; a monospace in
small caps, wide tracking, to label. The monospace label is what says
*instrument* rather than *website*.

> **Revised 2026-12-03.** The television breaks this rule. The v2 file names
> three families: Space Grotesk to read, JetBrains Mono to label and to set
> figures, and a pixel face, Press Start 2P, kept to the displays in four
> styles for LCD, LED and chips. The television's font loader adds a fourth
> face, Unbounded, for titles, which the token file does not name. The devNDX
> stylesheets declare the same four faces, the pixel one as `--font-pixel`.
> The rule was written from the NDEX app and Memoria in July 2026, and
> `tokens/core.json` still states it as it was then.

**Asymmetric radii by position.** A module on the left is not a module on the
right — `16px 8px 32px 16px` on the left, `8px` in the centre, mirrored on
the right. The shell is moulded, not tiled.

**Status before text.** Diodes carry state at a glance; the label explains,
the diode is read first.

`tokens/core.json` is unchanged since 2026-07-29, and the revisions above are
absent from it: it still says *two registers, never three*, and it still counts
the shared values as eight light and five dark.
