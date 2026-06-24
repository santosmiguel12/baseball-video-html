# Bottom of the Ninth

`baseball-video-html` is a static, dependency-free HTML canvas animation. It presents a short baseball video scene with playback controls and is published with GitHub Pages.

## Owner and Maintainer

- Owner: `@santosmiguel12`
- Primary branch: `main`
- Production site: <https://santosmiguel12.github.io/baseball-video-html/>

## Allowed Content

This repository may contain:

- Static HTML, CSS, and JavaScript for the baseball animation.
- Public documentation, issue templates, and security posture notes.
- Non-sensitive project assets that are safe for a public repository.

## Prohibited Content

Do not commit:

- Passwords, tokens, API keys, private keys, cookies, or `.env` files.
- Private email addresses, student IDs, phone numbers, home addresses, or other private personal data.
- Screenshots or logs that reveal credentials, private workspace data, or private course material.
- Generated build output, local editor files, OS metadata, dependency folders, or temporary files.

## Run Locally

Open `index.html` in a browser, or serve the folder with any static file server.

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Security Posture

- The app has no third-party dependencies.
- The app does not use cookies, local storage, session storage, forms, iframes, or external network calls.
- Dynamic text is written with `textContent`, not HTML injection.
- JavaScript and CSS are split into local files so a strict Content Security Policy can be used on hosts that support custom headers.

See [SECURITY.md](SECURITY.md) and [docs/security-headers.md](docs/security-headers.md) for reporting and deployment guidance.

## License and Reuse

No open-source license is granted at this time. All rights are reserved unless a future commit adds an explicit license.
