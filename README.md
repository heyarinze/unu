# UNU: A Gallery of Shared Blackness

In Igbo and in Jamaican Patois, *unu* /oo-noo/ means "all of you". UNU is a digital gallery by [Arinze Obiezue](https://www.heyarinze.com/) of what different Black cultures around the world have in common.

It's a plain static site, with no build step and nothing to install.

## Run it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. It has to be served like this: opening `index.html` as a file won't load the gallery.

To put it online, serve this folder from any static host, such as GitHub Pages (Settings → Pages → deploy from the `main` branch, root folder).

## What's where

| Path | What it holds |
| --- | --- |
| `data/museum.json` | All the content: cards, pieces, family trees, sources, picture credits, About and For Historians |
| `data/contact.json` | Where contributions go. Add an address in `to` or a form link in `form`, and the Contribute page appears |
| `trees.js` | Draws and grows the family trees |
| `app.js`, `style.css` | The site itself, including the moving cloth, the thread map, the Wall and the oware game |
| `img/cards/` | Card pictures, named by card id |
| `img/wall/` | Smaller copies of the same pictures, for the Wall. When you add or change a card picture, add a 480px-wide copy here too |
| `img/nav-wood.webp` | The carved-wood menu icons: 24 frames each, one row per icon |
| `img/` | Pictures for the pieces, the game board, the broom and the logo sketch |
| `audio/` | Recordings for 348 of the cards, in AI voices from ElevenLabs |
| `fonts/` | Mona Sans. Inter, the body font, loads from Google Fonts |

## Credits

Every card links to its sources, and every picture's caption names who made it and its licence. Those licences still apply to the pictures here. No experts or culture custodians have checked the gallery yet.
