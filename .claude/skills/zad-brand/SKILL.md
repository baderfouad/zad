---
name: zad-brand
description: Zad's visual identity (Qatar maroon bento tiles, colors, fonts, pills, stickers, charts, RTL rules). Use whenever building or changing any page, component or chart in the Zad app.
---

# Zad brand

The look is **simple Qatar maroon bento**: big, very round white tiles on a warm light grey page, with exactly one maroon tile per page for the key number, a bold Arabic display font at calm sizes, and floating pill navigation. Simple first: no stickers, handwritten notes or illustrations.

## Color tokens (define on `:root`; dark values under `prefers-color-scheme: dark` and `[data-theme="dark"]`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--wool` | #ECEAE6 | #141012 | page background |
| `--card` | #FFFFFF | #211A1C | white tiles, pills |
| `--field` | #F4F1EE | #2B2225 | inner cards and inputs on white tiles |
| `--ink` | #1D1416 | #F3ECEE | text |
| `--ink2` | #6E5F62 | #B8A9AD | secondary text |
| `--line` | #E4DED9 | #3A2E32 | thin rules, "usual" bars |
| `--band` | #8A1538 | #7A1332 | maroon tiles, active pill, primary buttons |
| `--maroon` | #8A1538 | #E58BA6 | maroon as text (big answer number) |
| `--sand` | #E6C27A | #D3AE62 | small accent only (logo mark) |
| `--madder` | #B3261E | #F07A6E | waste, "before Zad" |
| `--palm` | #2F6F3E | #8FCB9B | saved, "with Zad", send and donate buttons |
| `--saffron` | #C98516 | #EDAA45 | tomorrow in charts |
| `--indigo` | #34406A | #9AA8DA | calendar events |

Tiles are white; one maroon tile per page holds the key number (Owner: savings, About: waste with Zad, Kitchen: first KPI). Data colours carry meaning only: red waste, green saved, saffron tomorrow, indigo calendar.

## Type
- Display: **Cairo** 800/900 for page titles, tile headings and big numbers, at calm sizes (hero about 2–3.2rem, tile headings 1.2–1.6rem).
- Text: **IBM Plex Sans Arabic** 400/500/700 for paragraphs, labels and buttons.
- Load both from Google Fonts with `display=swap` and a system fallback.

## Shapes
- Bento tiles: radius `--r-big` (22–34px), no borders, generous padding. Kitchen tiles 20px.
- Buttons, chips, tabs and fields are pills (radius 999px). Buttons squish slightly when pressed.
- No pictures or illustrations; numbers and words carry the page.

## Signature elements
- **Floating pill header**: logo pill (maroon square mark), menu pill with the current page as a solid maroon pill, and a controls pill.
- **Wordmark footer**: a maroon tile with a large white "زاد" and the white serrated hoist of Qatar's flag at its start edge.
- **Big stats in brackets**: e.g. `( ٩٪ )` for waste with Zad, `( ٩٧٪ )` for accuracy.
- **Motion**: CSS only. Tiles pop in once, the answer kg counts up; all of it off under `prefers-reduced-motion`.

## Layout
- About is one screen: hero tile, then waste stat, tomorrow's prep and Hifz Al Naama. Owner: answer tile across the top, then savings and leftovers side by side, the kitchen brief and "More details". One column under 560–860px.
- Kitchen: three pill tabs (Plan, Insights, Forecast), each a 4-column tile grid; 2 columns under 980px, 1 under 560px.
- Owner screens: big type, one idea per tile, touch targets of at least 48px.
- Side gutter at least 16px, using `max(16px, env(safe-area-inset-*))`.

## RTL
- Use logical CSS properties (`margin-inline-start`, `inset-inline-*`).
- Charts with a time axis keep `dir="ltr"` inside the SVG. Labels still use Arabic-Indic digits through `Intl.NumberFormat('ar-QA-u-nu-arab')`.
- Format dates with `ar-QA-u-ca-gregory-nu-arab` so they never switch to the Hijri calendar by accident.

## Do not
Emoji icons, gradients as decoration, stickers, handwritten notes, illustrations or photos, more than one maroon tile per page, the old Sadu band or Reem Kufi font, an all-caps eyebrow above every heading, identical shadowed cards, or `→` added to buttons.
