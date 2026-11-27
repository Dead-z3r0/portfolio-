# Abhishek Pandey — Portfolio | "Signal in the System"

> Production-ready, award-caliber personal portfolio for **Abhishek Pandey (SilverCrow)**: CS Undergrad at IIIT Vadodara, Quant Dev & AI Intern @ QuantCore, Codeforces Expert (Top 2.8%), and Knight on LeetCode.

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-black.svg)](https://lenis.darkroom.engineering/)

---

## ⚡ Design Concept: "Signal in the System"

Combines three engineering identities in a unified, editorial visual language:
1. **Competitive Programmer**: Leaderboard HUD, real rank badges (Codeforces Expert Blue, LeetCode Knight Orange, CodeChef Purple, Eolymp Emerald), horizontal bell curve distribution with glowing **Top 2.8%** marker, rating trajectory chart.
2. **Systems / Concurrency Engineer**: Interactive **Race Condition Simulator** demonstrating Naive vs. Atomic Compare-And-Swap (CAS) inventory control under 10,000 parallel investor requests, live order books, and SHA-256 cryptographic audit chain.
3. **Privacy / AI Engineer**: Interactive **Zero-Trust AI Data Sanitizer** running Hugging Face BERT NER locally inside client-side WebGPU threads with 0 bytes transmitted.

---

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom CSS Variables + Design Tokens
- **Animations**: Framer Motion + Canvas Data-Packet Particles
- **Smooth Scroll**: Lenis
- **State Management**: Zustand (Theme, Cursor, Command Palette, Modals)
- **Audio Feedback**: Web Audio API Synthesizer (Zero external audio file dependencies)
- **Icons**: Lucide React
- **Easter Eggs**: Canvas Confetti

---

## 🚀 Key Features

- **Terminal Preloader**: Interactive boot sequence (`> initializing abhishek.dev ...`) skippable with `ESC`, shown once per session.
- **Custom Cursor**: Reactive dual-ring cursor that morphs into `EXPLORE` on case study cards, magnifier on text, and crow insignia on brand logo. Disabled on touch.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Rapid navigation, deep-links to projects, quick copy email, resume download, and platform shortcuts.
- **Interactive Architecture Simulators**:
  - `Race Condition Simulator`: Toggle between Naive and CAS Engine; watch 10,000 requests fire and verify 0 over-allocation.
  - `Zero-Trust Redactor`: Sample enterprise paragraph with fake PII; sweep black redaction bars and verify 0 bytes cloud transit.
- **Easter Eggs**:
  - Type `sudo hire abhishek` anywhere to trigger a celebratory confetti cannon and jump to contact.
  - Enter the **Konami Code** (`↑ ↑ ↓ ↓ ← → ← → B A`) to trigger retro CRT green phosphor scanline mode.
- **Live IST Clock**: Real-time Indian Standard Time (UTC+5:30) tracker in footer.
- **Light/Dark & CRT Modes**: Complete color tokens designed for all visual modes.

---

## 📦 Project Structure

```text
Portfolio_web/
├── index.html                   # HTML entry point with JSON-LD SEO schema
├── package.json                 # Dependencies and build scripts
├── vite.config.ts               # Vite build configuration & path aliases
├── tailwind.config.js           # Design tokens, colors, and typography
├── src/
│   ├── App.tsx                  # Root application component
│   ├── main.tsx                 # React entry point
│   ├── data/
│   │   └── content.ts           # Single typed content file (ALL TEXT & LINKS LIVE HERE)
│   ├── components/
│   │   ├── ui/                  # Buttons, Chips, Cursor, Modals, CrowLogo, SideRail
│   │   └── demos/               # RaceConditionSimulator, ZeroTrustRedactor
│   ├── sections/                # Hero, About, Projects, Arena, Experience, Skills, Principles, Contact
│   ├── stores/                  # Zustand state stores (Theme, Cursor, Command, Modal)
│   ├── hooks/                   # useKonami, useEasterEgg, useScrollSpy
│   ├── lib/                     # utils.ts, Web Audio synthesizer, text scramble
│   └── styles/                  # globals.css, theme CSS variables, scanlines
└── public/
    ├── crow-icon.svg            # Minimal faceted origami crow logo
    ├── robots.txt
    └── sitemap.xml
```

---

## ⚙️ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Production Build
```bash
npm run build
```
Verify production bundle with:
```bash
npm run preview
```

---

## 🔧 Environment Variables (`.env.example`)

Create a `.env` file in the root if you wish to connect Formspree for contact transmissions:

```env
# Optional Formspree endpoint for contact form submissions
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

---

## 🚢 Deploying to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit of award-winning portfolio"
   git branch -M main
   git remote add origin https://github.com/Dead-z3r0/portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework Preset: **Vite**
4. Root Directory: `./`
5. Click **Deploy**.

---

## 👤 Author

**Abhishek Pandey (SilverCrow)**
- **Email**: [ap7458725@gmail.com](mailto:ap7458725@gmail.com)
- **Phone**: +91 92658 66132
- **LinkedIn**: [linkedin.com/in/abhishek-pandey-659104315](https://www.linkedin.com/in/abhishek-pandey-659104315/)
- **GitHub**: [github.com/Dead-z3r0](https://github.com/Dead-z3r0)
- **Codeforces**: [codeforces.com/profile/SilverCrow429](https://codeforces.com/profile/SilverCrow429)
- **LeetCode**: [leetcode.com/u/SilverCrow431](https://leetcode.com/u/SilverCrow431/)
- **CodeChef**: [codechef.com/users/silvercrow430](https://www.codechef.com/users/silvercrow430)
- **Eolymp**: [eolymp.com/en/users/Silvercrow_433](https://eolymp.com/en/users/Silvercrow_433)
