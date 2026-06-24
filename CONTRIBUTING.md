# Contributing

Thank you for helping improve `baseball-video-html`.

## Access Model

Use a least-privilege workflow:

- Contributors should work from forks or short-lived branches.
- Changes should be proposed with pull requests.
- Direct collaborator access should be reserved for trusted maintainers.
- Keep each pull request focused and easy to review.

## Before Opening a Pull Request

Check that your change:

- Does not include secrets, API keys, tokens, credentials, or `.env` files.
- Does not include private personal information or private course material.
- Does not add third-party scripts, analytics, trackers, or remote assets without explaining the security impact.
- Preserves the static, dependency-free nature of the app unless the maintainer approves otherwise.
- Keeps HTML, CSS, and JavaScript readable and scoped.

## Security-Sensitive Changes

Open an InfoSec review issue or request reviewer attention when a change affects:

- Browser security headers.
- External resources.
- Authentication or authorization.
- User input handling.
- Storage, cookies, or network requests.
- Repository permissions or deployment settings.

## Review Expectations

Maintainers should review the diff, confirm no private data is included, and verify that the static site still works before merging.
