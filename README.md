# UNU: A Gallery of Shared Blackness

In Igbo and in Jamaican Patois, *unu* /oo-noo/ means "all of you". UNU is a digital gallery by [Arinze Obiezue](https://www.heyarinze.com/) of what different Black cultures around the world have in common.

It's a plain static site, with no build step and nothing to install.

## Run it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. To put it online, serve this folder from any static host, such as GitHub Pages (Settings → Pages → deploy from the `main` branch, root folder).

## What's where

| Path | What it holds |
| --- | --- |
| `data/cards.js` | The 768 cards: title, category, communities, score, places |
| `data/details.js` | Each card's full text, picture credit, sources and research papers |
| `data/pieces.js` | The 105 longer pieces |
| `data/families.js` | The 103 family trees |
| `data/historians.js` | The For Historians page |
| `data/places.js` | Each place's map position, community and region |
| `js/pages.js` | Every page's layout |
| `js/oware.js`, `js/weave.js`, `js/map.js`, `js/listen.js` | The game, the woven cloths, the card maps, reading aloud |
| `css/style.css` | Colours, type and layout, light and dark |

The text and card pictures come from the PDF copy of UNU made on 30 December 2026.

## Credits

Every card links to its sources, and every picture's caption names who made it and its licence. Those licences still apply to the pictures in `img/cards`. No experts or culture custodians have checked the gallery yet.

Coastlines are from [Natural Earth](https://www.naturalearthdata.com/) through [world-atlas](https://github.com/topojson/world-atlas). Fonts are Mona Sans and Inter, from Google Fonts.
