# Design system

## Colour (src/app/globals.css @theme)
| Token | Hex | Use |
|---|---|---|
| paper | #ffffff | page ground |
| wash | #f5f7fb | alternating bands, tags, mobile gallery |
| ink | #0e0f14 | headlines, dark buttons |
| body | #545b6a | mono body copy (7:1 on white) |
| faint | #8a91a0 | metadata labels |
| line | #e6e9f0 | borders and dividers |
| blue | #1463ff | primary buttons, links, active nav |
| yellow | #ffd60a | highlighter scribble, first-place badges, text selection |
| pink / purple | #ff7ab6 / #8b6cff | 3D objects only |

## Type
- Geist Sans (600–650) for headlines, tracking -0.035em, display max 6rem.
- Geist Mono for body copy (0.95rem / 1.8), labels, nav and button text (uppercase on buttons).

## Components
- `.dots` dot grid on page headers. `.win` browser frame around screenshots. Phone frame in the gallery.
- `.btn-blue` primary, `.btn-line` secondary, `.mlink` mono underline link, `.tag` stack chips.
- `<Scribble>` yellow marker stroke under one word per headline, at most once per page.

## 3D (src/components/three)
- parts.tsx: Studio lighting (no HDR downloads), Laptop, Phone, Mug, BrowserCard, clay material.
- HeroScene (home), DevicesScene (projects), LaptopScene (case studies), TrophyScene (wins).
- All respect prefers-reduced-motion and fall back to a still image without WebGL.

## Motion
One load moment in the home hero (rise + scribble draw). Hover lifts on cards. Everything else is still.
