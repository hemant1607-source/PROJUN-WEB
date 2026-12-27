# PROJUN 🧠✨

> **PLAY. REMEMBER. CONNECT.**  
> *Cognitive Stimulation, Routine Care & Reminiscence Platform for Seniors, Mentors, and Doctors.*

---

## 🌐 Live Demo

Try PROJUN in your browser: <https://hemant1607-source.github.io/PROJUN-WEB/>

---

## 📖 Overview

**PROJUN** is a lightweight, accessible cognitive wellness platform engineered for elderly citizens, supportive family mentors, accredited medical professionals, and administrators.

The application features **22 clinically calibrated cognitive stimulation activities**, customizable daily routines, photo reminiscence albums, melodic classical audio therapy, integrated voice assistant controls, and multi-role dashboards—all styled with a dark-first, accessible glassmorphism design system.

---

## 🏗 Project Architecture & Structure

The codebase is organized so that any developer can understand how state and routing flow within 2 minutes:

```
PROJUN/
├── .github/
│   └── workflows/
│       ├── deploy.yml         # GitHub Pages automated deployment workflow
│       └── ci.yml             # Continuous Integration & TypeScript/Vite verification
├── public/                    # Static favicon, branding assets, .nojekyll
├── src/
│   ├── assets/                # App brand logo
│   ├── components/
│   │   ├── admin/             # System administrator console & audit logs
│   │   ├── caregiver/         # Family mentor hub, alerts, reminders & chat
│   │   ├── common/            # Shared UI elements (Modals, Badges, Cursors, Mascot)
│   │   ├── doctor/            # Clinical specialist portal & printable reports
│   │   ├── elderly/           # Senior daily hub, tasks, photo journal & voice assistant
│   │   ├── games/             # 22 Cognitive stimulation games & GameContainer
│   │   ├── layout/            # Navbar, mobile BottomNav, and Footer
│   │   ├── public/            # Public marketing, auth & recovery views
│   │   └── user/              # User profile & settings
│   ├── context/               # Global state providers (Accessibility, AppData, Auth, I18n)
│   ├── data/                  # Country dialing codes & phone validation
│   ├── i18n/                  # 20-Language translation dictionaries
│   ├── services/              # Core business services (AI, Analytics, Cloud, Sounds, Speech)
│   ├── styles/                # CSS design system (tokens, components, dashboard, games)
│   ├── types/                 # Consolidated TypeScript type definitions
│   ├── utils/                 # Utilities (XSS sanitizer)
│   ├── App.tsx                # Master routing & top-level view orchestration
│   ├── main.tsx               # Application bootstrap
│   └── vite-env.d.ts
├── index.html                 # HTML shell
├── package.json               # Dependencies & build scripts
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite build configuration
```

---

## ⚡ Core Concepts & Data Flow

1. **Local-First & Resilient Sync**:
   - `storageService.ts` provides local-first data caching for game sessions, reminders, mood entries, and profiles.
   - `cloudDatabaseService.ts` ensures multi-tab BroadcastChannel syncing and optional Firebase persistence.
2. **Role-Based Routing**:
   - `App.tsx` handles role-based view switching based on `useAuth()`.
   - Roles include: `ELDERLY_USER` (Patient), `CAREGIVER` (Mentor), `DOCTOR` (Specialist), and `ADMIN`.
3. **Accessibility-First**:
   - `AccessibilityContext.tsx` dynamically sets `data-text-size`, `data-high-contrast`, and `data-reduced-motion` attributes on the HTML root element.
   - Web Speech API and synthetic Web Audio provide instant voice narration and tactile feedback.

---

## 🚀 How to Run & Edit Locally

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 2. Installation
```bash
# Install all dependencies
npm install
```

### 3. Start Development Server
```bash
# Launch Vite dev server
npm run dev
```
Open your browser at `http://localhost:3000` (or `http://localhost:5173`).

### 4. Build for Production
```bash
# TypeScript verification + Vite production bundling
npm run build
```
The compiled output will be generated in the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🔄 Automated CI/CD & Deployment

This repository includes two GitHub Actions workflows:

1. **Deploy to GitHub Pages (`.github/workflows/deploy.yml`)**:
   - Automatically builds the web application upon every push to `main` branch.
   - Generates `.nojekyll` and publishes the static build artifacts directly to GitHub Pages.

2. **Continuous Integration (`.github/workflows/ci.yml`)**:
   - Triggers on pushes and Pull Requests.
   - Validates TypeScript types and verifies that the production build completes with 0 errors.

---

## 🛠 Key Commands Summary

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start local Vite development server with Hot Module Replacement (HMR) |
| `npm run build` | Validate TypeScript types and create optimized production bundle in `dist/` |
| `npm run preview` | Locally preview the production build |

---

## 🔒 Privacy & Safety

PROJUN is designed for seniors, family mentors, and doctors, so privacy and
safety come first:

- Never post real personal or health data in GitHub issues, pull requests,
  screenshots, or test data. Use clearly fictional sample data.
- Never commit secrets or API keys. Copy `.env.example` to `.env.local` for
  local values, and remember that any `VITE_` variable is visible in the
  browser bundle, so it must never hold a private key.
- To report a security problem, follow [SECURITY.md](SECURITY.md) instead
  of opening a public issue.

---

## 🤝 Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Please do not include real personal or health data in issues, pull requests, screenshots, or test data.

---

## 📄 License

PROJUN is open-source software licensed under the [MIT License](LICENSE).

