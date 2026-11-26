# Pocket Rats — website

Static site for [Pocket Rats](https://jubele.github.io/pocket_rats/), served by GitHub Pages from the root of `main`.

- `index.html`, `styles.css`, `app.js`: the page (no build step).
- `assets/`: screenshots captured from the game, plus the logo.
- **APK downloads** live in this repo's Releases under the tag `apk-latest`. The game repo's CI ("Dev build (APK)") replaces `pocketrats.apk` there on every push to its `main`. The page always links to:
  `https://github.com/jubele/pocket_rats/releases/download/apk-latest/pocketrats.apk`
