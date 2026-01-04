<!-- Copied to workspace for AI coding agents -->
# Copilot instructions for bucks2bar

Purpose
- Help AI coding agents quickly understand, edit, and extend this small static site.

Big picture
- Single-page static site: markup in `index.html`, styles in `css/styles.css`, scripts in `js/scripts.js`.
- Uses Bootstrap via CDN (see `index.html` using Bootstrap v5.3.8). No build step or bundler.

Where to make changes
- UI and layout: edit `index.html` (markup and Bootstrap classes).
- Styling: add rules to `css/styles.css`.
- Behavior: implement or update `js/scripts.js` — currently intentionally empty.

Developer workflows
- No build tools. To run locally open `index.html` in a browser or serve the folder with a simple HTTP server, e.g.:
  - Python 3: `python -m http.server 8000` (from repo root)
  - Node: `npx http-server -p 8000`

Project-specific patterns
- Keep Bootstrap usage idiomatic: prefer utility classes for spacing and layout rather than many custom CSS rules.
- Place custom JS last in the body (already following this pattern in `index.html`).
- Keep `css/` and `js/` minimal and focused; this repo expects small, hand-written additions rather than framework-driven code.

Integration points & external deps
- Bootstrap CSS and JS are loaded from CDN in `index.html`. No backend or external APIs are configured.

Examples
- Add a click handler example in `js/scripts.js`:
  - Target a button by id and update DOM content (this repo keeps logic small and DOM-centric).
- For layout changes, modify the container and Bootstrap classes in `index.html` (see the navbar and `.container` example).

What the AI should not assume
- There are no tests, CI, or package manifests in this repo. Do not add heavy build tooling without agreement.
- Avoid introducing new runtime dependencies unless the user asks for them.

When in doubt
- Ask the user whether they prefer a pure static approach (no bundler) or are open to adding a dev toolchain.

Next step
- When making changes, run the minimal local server and confirm visual/behavior changes in a browser.
