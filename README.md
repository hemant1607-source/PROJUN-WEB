# PROJUN 🧠✨
> **PLAY. REMEMBER. CONNECT.**  
> *AI-Powered Cognitive Wellness, Memory Reminiscence & Multi-Role Healthcare Companion Platform*

---

## 🌟 Overview
**PROJUN** is a modern, high-precision cognitive wellness and routine care platform designed for senior citizens, supportive family mentors, accredited medical practitioners, and administrators.

Built with dark-mode glassmorphism aesthetics, sensory chimes, interactive mascot animations, double-ring magnetic cursor precision, and 26 modular, cleanly separated pages, PROJUN provides a welcoming, accessible, and clinically calibrated environment for daily brain fitness, routine management, and memory reminiscence.

---

## ✨ Key Features & Architecture

### 1. 🚪 Focused Direct Login & OTP Recovery
- **Dedicated Entry**: Clean, uncluttered Login Page (`PUBLIC_LOGIN`) as the primary default entry screen.
- **100% Manual Authentication**: Clean, secure sign-up without automatic dummy data or forced pre-fills.
- **Forgot Password with 6-Digit OTP**: 4-step mobile OTP verification with live countdown timers, SMS gateway simulation, and password reset.

### 2. 👤 Dedicated User Profile & Preferences
- **Custom Profile**: Manage Full Name, Preferred Calling Name, Mobile Number, Email, and Mascot Avatars (`👴`, `👵`, `🌸`, `🦚`, `🧘‍♂️`, etc.).
- **Emergency Contact**: Direct mentor / emergency helpline links for seniors.
- **Sensory & Accessibility Preferences**: Instant font scaling (Normal, Large, XL), high-contrast borders, audio chimes, and voice narration.
- **In-Page Security**: Integrated password change and secure session logout.

### 3. 📋 Daily Tasks & Routine Checklist
- **Step-by-Step Daily Checklist**: Medication, Hydration, Nutritious Meal, Mind Workout, Gentle Walk, and Family Call.
- **Tactile Senior Controls**: Large, accessible checkboxes with positive audio feedback chimes and celebration confetti upon completion.
- **Category Filtering**: Filter by All, To-Do, Medication, Brain Games, Daily Habits, or Completed.
- **Custom Routine Task Modal**: Add custom recurring routines with custom times, categories, and notes.

### 4. 🎮 12 Calibrated Cognitive Agility Activities
- 🃏 **Memory Match**: Spatial card pairing with harmonic audio cues.
- 🖼️ **Picture Recall**: Visual stimulus retention and recognition.
- 📖 **Word Recall**: Semantic vocabulary focus and verbal agility.
- 🔢 **Number Recall**: Forward and reverse digit span challenges.
- 🧩 **Pattern Recognition**: Abstract geometric sequences and matrix logic.
- 🌻 **Simple Calculation / Number Garden**: Arithmetic agility and processing speed.
- 🔍 **Object Matching**: Categorical and contextual pairing.
- 🎶 **Sequence Memory**: Multi-octave musical tone and pattern recall.
- 🔎 **Attention Challenge**: Selective visual focus and spot-the-difference.
- 🧺 **Category Sorting**: Executive sorting and conceptual clustering.
- 📸 **Family Photo Recall**: Personalized family memories and nostalgic prompts.
- 📅 **Routine Sequencing**: Everyday multi-step temporal planning.

### 5. 👥 4 Distinct Sovereign Workspaces
- **👴 Senior Citizens**: Big touch targets, high contrast, voice assistance, daily streak journeys, photo journals, and melodic Indian classical raags.
- **🤝 Family Mentors / Caregivers**: Real-time progress monitoring, cognitive trend charts, reminder scheduling, and encrypted family messaging.
- **🩺 Healthcare Professionals**: Clinical cognitive score indexes, verified accreditation directories (AIIMS, NIMHANS, Apollo), and progress reports.
- **🛡️ System Administrators**: Tamper-evident audit trails, user role oversight, and system security monitors.

---

## 🗺️ 26 Modular Pages Sitemap

| # | Page / View | Component | Description |
|---|---|---|---|
| 1 | `PUBLIC_LOGIN` | `LoginPage.tsx` | Clean direct entry login |
| 2 | `PUBLIC_REGISTER` | `SignUpPage.tsx` | Manual account creation |
| 3 | `PUBLIC_FORGOT_PASSWORD` | `ForgotPasswordPage.tsx` | 6-Digit OTP password recovery |
| 4 | `USER_PROFILE` | `UserProfilePage.tsx` | User profile & accessibility settings |
| 5 | `TASKS_MANAGER` | `TasksManagerPage.tsx` | Daily tasks & routine checklist |
| 6 | `PUBLIC_LANDING` | `LandingPage.tsx` | Platform overview & exploration |
| 7 | `PUBLIC_ABOUT` | `AboutPage.tsx` | Mission & scientific background |
| 8 | `PUBLIC_FEATURES` | `FeaturesPage.tsx` | Cognitive agility capabilities |
| 9 | `PUBLIC_HOW_IT_WORKS` | `HowItWorksPage.tsx` | 4-step workflow guide |
| 10 | `PUBLIC_EXPLORE` | `ExploreActivitiesPage.tsx` | Activity catalog |
| 11 | `PUBLIC_FOR_FAMILIES` | `ForFamiliesPage.tsx` | Family Mentors portal information |
| 12 | `PUBLIC_FOR_DOCTORS` | `ForDoctorsPage.tsx` | Healthcare specialists & centers |
| 13 | `PUBLIC_USER_GUIDANCE` | `UserGuidancePage.tsx` | Senior accessibility manual |
| 14 | `PUBLIC_ACCESSIBILITY` | `AccessibilityPage.tsx` | Visual & auditory settings |
| 15 | `PUBLIC_CONTACT` | `ContactPage.tsx` | Contact & emergency helplines |
| 16 | `ELDERLY_HOME` | `ElderlyHome.tsx` | Senior dashboard & daily hub |
| 17 | `GAMES_HUB` | `GamesHub.tsx` | 12 Cognitive agility activities hub |
| 18 | `MIND_JOURNEY` | `MindJourneyProgress.tsx` | Mind Journey health analytics |
| 19 | `MEMORY_JOURNAL` | `MemoryJournal.tsx` | Photo memories & reminiscence |
| 20 | `MUSIC_REMINISCENCE` | `MusicReminiscence.tsx` | Indian Classical Raags & audio therapy |
| 21 | `CAREGIVER_DASHBOARD` | `CaregiverDashboard.tsx` | Caregiver & Mentor hub |
| 22 | `CAREGIVER_REMINDERS` | `CaregiverReminders.tsx` | Care routine creator & manager |
| 23 | `CAREGIVER_MESSAGES` | `CaregiverMessages.tsx` | Senior-caregiver chat |
| 24 | `DOCTOR_DASHBOARD` | `DoctorDashboard.tsx` | Doctor consultation hub |
| 25 | `DOCTOR_REPORT` | `DoctorReportView.tsx` | Clinical longitudinal report |
| 26 | `ADMIN_DASHBOARD` | `AdminDashboard.tsx` | Admin audit & security console |

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation
```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

### Production Build
```bash
npm run build
```

---

## 📱 Converting to Mobile App (Android / iOS)
This project is built with standard Vite + React and is ready for native packaging with Capacitor:
```bash
# Install Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios

# Initialize Capacitor
npx cap init "PROJUN" "com.projun.app" --web-dir "dist"

# Build & Add Platforms
npm run build
npx cap add android
npx cap add ios
npx cap sync
```

---

## 🛠 Tech Stack
- **Frontend Framework**: React 19 + TypeScript + Vite
- **Design System**: Dark-First Glassmorphism Vanilla CSS Design Tokens
- **Icons**: Lucide React
- **Animations**: CSS Keyframe Physics (`cuteFloat`, `heartFloatUp`) + Canvas Confetti
- **Audio & Speech**: Browser Web Audio Synthesizer + Web Speech Synthesis API

---

## 📄 License
This project is developed for cognitive wellness, memory support, and healthcare accessibility.
