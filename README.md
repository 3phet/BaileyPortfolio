# Film site

A personal site for films and photography, built with [Angular](https://angular.dev) 22 and TypeScript.

## Run it

You need Node.js 24.15 or newer (or 22.22.3 or newer on version 22).

```bash
npm install     # first time only, or after package.json changes
npm start       # then open http://localhost:4200
```

The page reloads itself when you save a file.

| Command         | What it does                                        |
| --------------- | --------------------------------------------------- |
| `npm start`     | Runs the site on your computer                      |
| `npm test`      | Runs the tests                                      |
| `npm run build` | Makes the finished site in `dist/film-site/browser` |

## Where things are

| Place                        | What it holds                                        |
| ---------------------------- | ---------------------------------------------------- |
| `src/app/content/content.ts` | Every word, film link and photo. Edit this one most. |
| `src/styles.css`             | Site-wide colours and lettering                      |
| `public/`                    | Film stills and photographs                          |
| `src/app/films/`             | The films page and the page for one film             |
| `src/app/player/`            | The YouTube player                                   |
| `src/app/photography/`       | The photography page and full-size viewer            |
| `src/app/about/`             | The about page                                       |
| `src/app/look/`              | The "Direct the look" panel                          |
| `src/app/app.routes.ts`      | Which address opens which page                       |

Each component is three files with the same name: `.ts` for behaviour, `.html` for structure, `.css` for style.
Files ending in `.spec.ts` are tests.

## Add a film

1. Put an image from the film in `public/stills/`.
2. Copy one of the blocks under `films` in `content.ts` and fill it in.
3. Paste the film's YouTube link into `youtube`. It must be public or unlisted, with "Allow embedding" on.

## Add a library

`npm install <name>`, or `npx ng add <name>` for libraries made for Angular. Commit `package.json` and `package-lock.json` together.

## Before it goes public

Replace the placeholders in `content.ts`, then set `notice` to `''` and `showLookPanel` to `false`.
The web host must send every address to `index.html`, so that opening `/films/one` directly works.
