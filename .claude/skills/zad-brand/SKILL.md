---
name: zad-brand
description: Zad's visual identity (colors, fonts, Qatar maroon band with the flag's serrated edge, tiles, charts, RTL rules). Use whenever building or changing any page, component or chart in the Zad app.
---

# Zad brand

The look is **Qatar maroon**: a white page, the maroon of Qatar's flag for the brand, and the flag's serrated edge as the one decorative signature. Formal, national and calm. Professional and minimal, never a generic SaaS template.

## Color tokens (define on `:root`; dark values under `prefers-color-scheme: dark` and `[data-theme="dark"]`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--wool` | #FFFFFF | #141012 | page background |
| `--card` | #FAF6F7 | #1E181A | blocks and tiles |
| `--ink` | #1D1416 | #F3ECEE | text |
| `--ink2` | #6E5F62 | #B8A9AD | secondary text, axis labels |
| `--line` | #EADFE2 | #3A2E32 | borders, "usual amount" bars |
| `--maroon` | #8A1538 | #E07898 | brand: big answer number, ticket total, selected tab, primary door |
| `--band` | #8A1538 | #5E0E27 | header and footer band |
| `--madder` | #B3261E | #F07A6E | waste, "before Zad", warnings |
| `--saffron` | #C98516 | #EDAA45 | tomorrow in charts |
| `--palm` | #2F6F3E | #8FCB9B | savings, "with Zad", donate and send buttons |
| `--indigo` | #34406A | #9AA8DA | calendar events, third chart series |

Maroon is the brand and is not a data colour. Data colours carry meaning: red is waste or before, green is saved or with Zad, saffron is tomorrow, indigo is a calendar event. Keep these the same everywhere.

## Type
- One family: **IBM Plex Sans Arabic** (400/500/700) from Google Fonts with `display=swap` and a system-ui fallback, for both Arabic and English.
- Page titles 700 with slight negative tracking; section headings 700 at about 18px; tile headings 700 at 15px.
- Big-number tiles: 34–44px bold. Labels: 14–15px bold. Captions: 12–13px in `--ink2`.

## Signature elements
- **Serrated edge**: the header is a maroon band whose bottom edge is a row of small points, like the serration on Qatar's flag; the footer band has the same points facing up. Built with CSS masks (`.serr.down`, `.serr.up`). Use it only in those two places.
- **Prep ticket**: the About hero shows tomorrow's prep as a kitchen order slip with perforated edges, dotted leaders between dish and kg, a maroon total, and a green "62 kg less than usual" label. Straight, with a soft shadow.
- **Plates**: in the Owner view, daily waste can be shown as a plate whose red slice is the waste share.

## Layout
- Owner: one centered column, max 760px. Blocks have a 16px radius and a 1px `--line` border. Only four blocks are visible (answer, kitchen brief, savings, leftovers); everything else folds under "More details".
- Kitchen: three tabs (Plan, Insights, Forecast), each a 4-column tile grid with a 12px gap. Tiles are flat with a 6px radius and a 1px `--line` border, in the style of Power BI. Use 2 columns under 980px and 1 under 560px.
- Side gutter: at least 16px, using `max(16px, env(safe-area-inset-*))`.

## RTL
- Use logical CSS properties (`margin-inline-start`, `inset-inline-*`).
- Charts with a time axis keep `dir="ltr"` inside the SVG. Labels still use Arabic-Indic digits through `Intl.NumberFormat('ar-QA-u-nu-arab')`.
- Format dates with `ar-QA-u-ca-gregory-nu-arab` so they never switch to the Hijri calendar by accident.

## Do not
Emoji icons, gradients as decoration, the old Sadu band or Reem Kufi font, an all-caps eyebrow above every heading, identical shadowed cards, or `→` added to buttons.
