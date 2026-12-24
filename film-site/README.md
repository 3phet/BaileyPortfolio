# Film site

Plain files, nothing to install or build.

| File | What it does |
| --- | --- |
| `content.js` | Every word, film link and photo. Edit this one most. |
| `styles.css` | The look. Colours and lettering are at the top. |
| `player.js` | The YouTube player. |
| `site.js` | Puts the content on the pages. |
| `direct.js` | The "Direct the look" panel. |

**See it on your computer:** YouTube refuses to play inside a page opened by double-click. In this folder run
`python3 -m http.server 8000`, then open http://localhost:8000.

**Add a film:** put its image in `stills/`, copy one of the lines under `films` in `content.js`, and paste its YouTube link.
The film must be public or unlisted, with "Allow embedding" on in YouTube Studio.

**Before it goes public:** replace the placeholders, set `notice` to `''` and `showDirectPanel` to `false`.
