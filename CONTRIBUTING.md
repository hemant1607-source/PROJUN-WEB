# Contributing to PROJUN

Thank you for helping improve PROJUN, an accessible cognitive stimulation,
routine care, and reminiscence platform for seniors, family mentors, and
doctors.

## Before you start

- Search existing issues and pull requests before opening a new one.
- For a large change, open an issue first so the approach can be discussed.
- Never include real personal or health data in issues, pull requests,
  screenshots, logs, or test data. Use clearly fictional sample data.

## Local setup

Prerequisites: Node.js 18 or newer and npm 9 or newer.

```bash
npm install
npm run dev
```

Before submitting a change, verify the production build:

```bash
npm run build
```

## Pull requests

- Keep each pull request focused on one problem or feature.
- Explain what changed, why it changed, and how you tested it.
- Preserve accessibility: keyboard navigation, readable text sizes,
  high-contrast support, and reduced-motion support should keep working.
- Do not commit secrets, API keys, `.env` files, or real user data.
- Update the README when setup, commands, or user-facing behaviour changes.

## Reporting bugs

Include the page or feature, the steps to reproduce the problem, what you
expected, what happened instead, and your browser and device. Remove any
personal or health information before posting.

## License

By contributing, you agree that your contributions will be licensed under
the MIT License. See [LICENSE](LICENSE).
