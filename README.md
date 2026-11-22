# Delvane AI marketing website

Four static pages present Delvane Business in Hungarian and English. Hungarian is the first-visit language. The language switch stores the visitor’s choice locally.

## Preview

From the repository root run:

    python -m http.server 8000

Open http://localhost:8000/. The checked-in HTML is ready to serve without installing dependencies.

## Editing

- `assets/copy.js` contains the independently authored editions and fictional product records.
- `assets/site.js` renders navigation, page sections and product interactions. `assets/workspace.js` provides the calendar, inbox search and automation sequence.
- `assets/site.css` defines the responsive layouts, materials and reduced-motion behaviour.
- Run `node build.cjs` after changing copy or templates to regenerate the four Hungarian HTML entry points. The same templates power language switching in the browser.
- `assets/apartment.svg` is the architectural cutaway. Regenerate it after geometry changes with `python assets/render-apartment.py`.

The showcase uses local sample data. The demo CTA opens an email to hello@delvane.app.
