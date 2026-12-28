# Thankful

A static browser start page in plain HTML, CSS and JavaScript. There are no
dependencies, build step or tests: open `index.html` in a browser to check a
change.

Pull requests check the syntax of `scripts/search.js` and that the local files
linked from `index.html` exist (`.github/workflows/ci.yml`).

- `index.html` holds the links, grouped in `linkblock` elements.
- `css/style.css` holds all the styling.
- `scripts/search.js` handles the search box. `providers` maps prefixes such as
  `-y` to search engines, and `defaultProvider` is used when none matches.
- `CNAME` sets the custom domain. Leave it in place.
