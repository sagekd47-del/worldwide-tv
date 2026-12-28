# THE GRAND TRANSITION — 2026 → 2027

A lightweight, responsive New Year celebration website built with plain HTML, CSS and vanilla JavaScript.

## What's included
- Cinematic year-transition landing page and responsive layouts.
- Live countdown to **1 January 2027, 00:00 East Africa Time (UTC+3)**.
- Canvas-based lightweight fireworks and locally generated optional chime sound.
- English / Kiswahili language switch for key navigation and introductory copy.
- 2026 farewell, memory vault, 2027 intentions, rotating wishes and guestbook.
- Share support using the device share sheet, with clipboard fallback.
- No Node.js, npm, Vite, build step, API key, database or paid service required.

## Preview locally
Open `public/index.html` in a modern browser. For a more realistic local web-server preview, serve the `public` directory with any static file server.

## Deploy on Wasmer
This project follows Wasmer's static-site layout:
- `public/` contains all website assets.
- `settings/config.toml` configures the static web server.
- `Staticfile` points the static site root to `public`.

You can upload the project through Wasmer's static-site workflow or connect the project repository to Wasmer. For the CLI workflow, install and log in to Wasmer, then follow the current Wasmer static-site quickstart:
https://docs.wasmer.io/edge/guides/static-site/

The Wasmer static-site template documents deployment with `wasmer deploy`. Depending on the current CLI/template workflow, Wasmer may ask you to initialize or create the app before the first deployment.

## Important functionality notes
- Countdown uses the explicit East Africa time offset `+03:00`, not the visitor's device timezone.
- Intentions and guestbook entries use browser `localStorage`. They are private to the browser/device where they are entered; they are **not** shared with other visitors and may be cleared if browser data is removed.
- To make the guestbook public and synchronized across visitors, connect a backend/database (not included in this static-only edition).
- Sound is generated with the browser Web Audio API after the visitor taps the sound button. Browsers generally block autoplay until user interaction.
- Google Fonts are optional remote typography. If offline, the site falls back to system serif/sans-serif fonts.
- Fireworks and animations respect reduced-motion preferences where practical.

## Project structure
```text
Grand_Transition_2026_2027/
├── public/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── assets/
│       └── favicon.svg
├── settings/
│   └── config.toml
├── Staticfile
└── README.md
```
