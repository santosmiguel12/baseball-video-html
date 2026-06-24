# Static Hosting Security Headers

The app is designed to work with a strict browser security posture because all CSS and JavaScript are local files and no third-party resources are required.

Recommended headers for hosts that support custom HTTP headers:

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()
```

## GitHub Pages Note

GitHub Pages does not provide per-repository custom response headers for this static site. GitHub currently supplies HTTPS/HSTS and caching headers, but the project cannot enforce the full recommended header set on GitHub Pages alone.

If the project needs enforceable custom headers, deploy behind a host or edge service that supports them.

## Verification

After deployment, verify headers with:

```bash
curl -I https://santosmiguel12.github.io/baseball-video-html/
```
