# UNU: A Gallery of Shared Black Heritage

In Igbo, *unu* /oo-noo/ means "all of you". In Jamaican Patois it's *unuh*. UNU is a digital gallery by [Arinze Obiezue](https://www.heyarinze.com/) of what we've found so far that different Black cultures around the world have in common.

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
| `data/museum.json` | All the content: cards, pieces, family trees, sources, picture credits, About and Research |
| `data/contact.json` | Where contributions go. Add an address in `to` or a form link in `form`, and the Contribute page appears |
| `trees.js` | Draws and grows the family trees |
| `app.js`, `style.css` | The site itself, including the moving cloth, the thread map, the Culture Wall and the oware game |
| `img/cards/` | Card pictures, named by card id |
| `img/wall/` | Smaller copies of the same pictures, for the Culture Wall. When you add or change a card picture, add a 480px-wide copy here too |
| `img/` | Pictures for the pieces, the game board, the broom and the logo sketch |
| `audio/` | Recordings for 791 of the artifacts, in AI voices from ElevenLabs and Aethex |
| `sfx/` | The games' sounds: dice for Ludi, and seeds on wood for Oware |
| `fonts/` | Mona Sans. Inter, the body font, loads from Google Fonts |

## Credits

Every card links to its sources, and every picture's caption names who made it and its licence. Those licences still apply to the pictures here. No experts or culture custodians have checked the gallery yet.

## Voice agent

Binta, the voice agent, is powered by [Aethex](https://aethexai.com). Her calls go through `api/guide/[action].mjs`, which runs on Vercel and needs `AETHEX_API_KEY` in the project's environment variables. The "Take a tour" button stays hidden until the key is there. Set `GUIDE_OFF` to `1` to switch her off and `GUIDE_DAILY` to change how many tours a day the whole site gets (40 unless set). Redeploy after changing either.
