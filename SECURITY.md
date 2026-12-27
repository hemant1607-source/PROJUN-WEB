# Security Policy

PROJUN supports seniors, family mentors, and doctors, so security and
privacy reports are taken seriously.

## Supported versions

Only the latest code on the `main` branch is supported with security fixes.

## Reporting a vulnerability

Please do **not** open a public issue for a security problem, and never
include real personal or health data, passwords, tokens, or API keys in a
report.

Instead, report it privately to the maintainer through GitHub:
<https://github.com/hemant1607-source>

If GitHub private vulnerability reporting is enabled for this repository,
prefer that channel: **Security tab → Report a vulnerability**.

Please include:

- What the problem is and where it occurs
- Steps to reproduce it using fictional sample data only
- What impact you believe it has
- Any suggested fix, if you have one

## Secrets

Never commit secrets to this repository. Any `VITE_` environment variable
is embedded in the browser bundle and visible to every visitor, so private
API keys must stay on a server, never in this frontend.
