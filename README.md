# Project Serenity

A local prototype for international nurses preparing to work in Germany. Open `index.html` in a browser. The page shell stays in place. JavaScript fills the main area.

## How a page is chosen

The address after `#/` is the route. `#/glossary` opens the glossary. An empty hash is the homepage. `render()` in `app.js` reads `location.hash`, picks a function, and sets `#main`.

## Files

Scripts load in this order. Each one uses `defer`, so they run top to bottom after the HTML is parsed.

1. `experience.js` — dark mode, reading progress, and a small entrance motion.
2. `content.js` — the lists the pages are built from. Chapters are `[id, title, summary]`. Glossary rows are `[short form, German, English, category, example]`.
3. `passport.js` — the checklist. Progress stays in this browser only.
4. `app.js` — page HTML and the router.
5. `language.js` — swaps exact English strings already on the page for German. It does not call a translation service, so it has to run last.

`styles.css`, `modern.css`, `passport.css`, and `mobile.css` are the layout. They load before the scripts.

The login form talks to a local server that is not part of this folder. With `index.html` opened as a file, that form stays disabled.
