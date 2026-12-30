<img src="avatar.svg" width="140" alt="A white blackletter H with a teal raven behind it">

# johannesheinz.github.io

My personal page: <https://johannesheinz.github.io>. A raven steals the letters. I have not been able to fix that.

- Plain HTML, CSS and JavaScript, with no build step and no libraries
- No trackers, no cookies and no external requests
- Nine languages, dark and light mode
- Works with a keyboard and a screen reader, and respects reduced motion and increased contrast
- Can be installed as an app and works offline

## Run it

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Add `?lang=sv` to see another language.

## Change it

| File | What it does |
|---|---|
| `index.html`, `style.css` | Content, drawings and animation |
| `main.js` | The raven, the walking figure and the shadows |
| `languages.js` | All texts, one block per language |
| `settings.js` | Dark and light mode, saved choices |
| `app.js`, `sw.js`, `manifest.webmanifest` | Install button and offline copy |

- A new text needs an entry in all nine languages.
- A new file needs an entry in `FILES` in `sw.js`, or it is missing offline.
- Whatever lands on `main` goes live.

The font is [Familjen Grotesk](fonts/OFL.txt), under the SIL Open Font License.
