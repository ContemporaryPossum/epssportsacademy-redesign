# EPS Sports Academy website (redesign)

Static website for EPS Sports Academy, Kuala Lumpur. Plain HTML, CSS and JavaScript, no build step.

| File | What it is |
| --- | --- |
| `index.html` | Home page: hero film, class finder, activities, story, videos, parents |
| `cca.html` | CCA: the six activities, how classes run, how to join, FAQ |
| `holiday-camp.html` | Holiday camps, hours and booking |
| `careers.html` | Roles, internship, application form (opens an email) |
| `contact.html` | Contact details, enquiry form (opens WhatsApp), map |
| `404.html` | Page not found |
| `styles.css`, `main.js` | All styling and behaviour |
| `hero-film.mp4`, `hero-film-mobile.mp4`, `hero-poster.jpg` | Home page film (wide, phone, still) |
| `_headers`, `_redirects` | Read by Cloudflare: caching, security headers, old links |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare deploy settings |
| `worker.js` | Serves the videos in parts so they play in Safari |

## Colours

Deep green `#194d30`, green `#1f623c`, logo green `#95bb3a`, pale green page `#eff6ea`, white boxes, and `#15281c` for text. No yellow. The colours are set at the top of `styles.css`.

## Publishing

Every commit to `main` is deployed by Cloudflare with `npx wrangler deploy`.

## Images made with AI

`basketball.jpg`, `street-dance.jpg` and the hero film were generated and stand in until real ones are available. To replace one, upload a file with the same name.
