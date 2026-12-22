# awargi-daze

An unofficial course on making music with [ACE-Step](https://github.com/ACE-Music/ACE-Step) 1.5, the open-source music generation model. The official site is <https://ace-step.github.io/>.

**Open it:** <https://pandeer-kumar.github.io/awargi-daze/>

## Change the guide

1. Edit a page in `src/pages/`, or the menu in `src/menu.json`.
2. Run `node src/build.mjs`. It writes the HTML pages and `search.json` in the root.
3. Commit both. GitHub Pages serves the root of `main`.

- `play.js` makes the sound examples in the browser. A ` ```play ` block in a page holds one example.
- `src/desk.html` is the composing desk. `src/controls.html` is the control reference; its text is in `params.js`, and its screens in `shots.js` and `assets/ui/`.

To preview, run `python3 -m http.server` and open <http://localhost:8000>.

Screens and some text are adapted from [ACE-Step 1.5](https://github.com/ace-step/ACE-Step-1.5) under the MIT License (`assets/LICENSE-ACE-Step-1.5.txt`).
