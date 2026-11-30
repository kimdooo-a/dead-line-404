# Exchange 404 · "This line was never connected"

A custom 404 page for the haX.baby 404 Hackathon, **Haunted world**.

Every missing URL is a wrong number dialled into Exchange 404, a telephone exchange that closed in 1987 but kept its night operator. The page shows the number you dialled, guesses the line you probably meant, and lets you plug a cord into the switchboard to get home.

- Live site: https://kimdooo-a.github.io/dead-line-404/
- Broken link: https://kimdooo-a.github.io/dead-line-404/this-does-not-exist
- Nested broken link: https://kimdooo-a.github.io/dead-line-404/deep/lost/page

## What it does
- **Real HTTP 404.** GitHub Pages serves `404.html` with status 404 for any missing path, shallow or nested. No redirects, no SPA catch-all.
- **Clear way out.** "Take me home" (absolute link, works in a fresh tab), "Go back one step" (falls back to home when there is no history), and a "Did you mean …?" guess.
- **It knows the way back.** The first path segment is compared with the real routes by edit distance; the closest live line blinks on the switchboard.
- **A secret.** Plug into the OPERATOR line, tap the brass plate three times, or type `4` `0` `4` to hear the operator's last log, which mentions the exact number you dialled.
- **Ledger of lost calls.** Visitors can leave a note for the next lost person (stored in `localStorage`, this browser only).
- **Sound with a mute.** Starts silent. Optional 60 Hz switchboard hum and plug clicks (Web Audio, no audio files).
- **Three languages.** English, 한국어, हिन्दी.
- **Works offline.** A service worker caches the page and still answers with status 404 when the network is gone.
- **Accessible.** Keyboard operable, visible focus, live-region status, skip link, `prefers-reduced-motion` respected plus a "Still the lamps" toggle, high-contrast palette.
- No build step, no dependencies, no external requests.

## Run locally
```
python -m http.server 8000
```
Open `http://localhost:8000/404.html`. Local static servers do not reproduce the `/dead-line-404/` base path or the 404 status, so the deployed GitHub Pages site is the reference.

Check the status code:
```
curl -I https://kimdooo-a.github.io/dead-line-404/ghost
curl -I https://kimdooo-a.github.io/dead-line-404/deep/lost/page
```

## Files
- `404.html` the error page (HTML, CSS, JS inline)
- `index.html`, `logbook/`, `about/` the lines in service
- `sw.js` offline fallback

## AI tools
Claude Code (Anthropic) was used as a coding assistant to write the HTML/CSS/JS and this README. The concept, world, story and structure were planned, chosen and edited by the author.

## License
MIT
