# Security Policy

## Supported Scope

This repository contains a static HTML canvas animation. Security review focuses on public repository hygiene, safe static hosting, and avoiding accidental disclosure of secrets or private information.

## Reporting a Vulnerability

Do not post secrets, credentials, private personal information, or exploit details in a public issue.

For public-safe findings, open a GitHub issue with:

- A short title.
- A clear description of the issue.
- Public-safe reproduction steps.
- The expected and observed behavior.

For sensitive findings, contact the maintainer directly before sharing details publicly.

## Secret Handling

If a secret, token, key, credential, `.env` file, or private screenshot is committed:

1. Revoke or rotate the exposed credential immediately.
2. Remove the secret from the repository.
3. Review commit history and GitHub security alerts.
4. Document the remediation in a public-safe issue or PR.

## Current Security Notes

- The app is dependency-free and does not require secrets.
- Contributors should not add third-party scripts, tracking, analytics, or remote assets without a security review.
- Changes should use pull requests and focused review before merging to `main`.
