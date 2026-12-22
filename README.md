# awargi-daze

An unofficial studio guide to [ACE-Step](https://github.com/ACE-Music/ACE-Step) 1.5, the open-source music generation model. The official site is <https://ace-step.github.io/>.

**Open it:** <https://pandeer-kumar.github.io/awargi-daze/>

- `index.html`: clickable screens of the real app, every control explained, fixes, combinations and a workflow for two people.
- `compose.html`: composition lessons, a chord-track maker and a song builder.
- `params.js`: the text for each control. Edit this to change the guide.
- `shots.js` and `assets/ui/`: the screens and the position of each control on them.

Plain HTML with no build step. GitHub Pages serves the root of `main`. To preview, run `python3 -m http.server` and open <http://localhost:8000>.

Screens and text are adapted from [ACE-Step 1.5](https://github.com/ace-step/ACE-Step-1.5) under the MIT License (`assets/LICENSE-ACE-Step-1.5.txt`).
