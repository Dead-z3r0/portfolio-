# Abhishek Pandey — Portfolio | "Signal in the System"

> Production-ready, award-caliber personal portfolio and interactive engineering showcase for **Abhishek Pandey (SilverCrow)**: B.Tech CSE Undergrad at IIIT Vadodara ('28), Quant Dev & AI Intern @ QuantCore, Codeforces Expert (Top 2.8%), and LeetCode Knight (Top 5%).

[![Live Deployment](https://img.shields.io/badge/Live_Deployment-portfolio--liart--phi--27.vercel.app-CCFF00?style=for-the-badge&logo=vercel&logoColor=black)](https://portfolio-liart-phi-27.vercel.app/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_API-Flash--Lite-4285F4?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-black?style=flat-square)](https://lenis.darkroom.engineering/)

---

## 🌐 Live URL
👉 **[https://portfolio-liart-phi-27.vercel.app/](https://portfolio-liart-phi-27.vercel.app/)**  
*(Open with `?chat=open` to launch directly into the AI Recruiter Chatbot: [portfolio-liart-phi-27.vercel.app/?chat=open](https://portfolio-liart-phi-27.vercel.app/?chat=open))*

---

## ⚡ Design Concept: "Signal in the System"

Combines three technical engineering identities into a unified, editorial dark-mode visual experience:
1. **Competitive Programmer**: Real-time rank metrics (Codeforces Expert Blue, LeetCode Knight Orange, CodeChef 4-Star, Eolymp Emerald), interactive rating trajectories, and normal bell curve distribution with a glowing **Top 2.8%** marker.
2. **Systems / Concurrency Engineer**: Interactive **Race Condition Simulator** demonstrating Naive vs. Atomic Compare-And-Swap (CAS) inventory control under 10,000 parallel investor requests, live order books, and SHA-256 cryptographic audit verification.
3. **AI & High-Performance Systems Builder**: Embedded **"Chat with My Resume" AI Assistant** powered by Google Gemini, plus the interactive **Zero-Trust AI Data Sanitizer** running local Hugging Face BERT NER on-device via WebGPU.

---

## 🚀 Key Features

### 🤖 1. Interactive "Chat with My Resume" AI
- **Strict Context Guardrails**: Injects verified resume data directly into LLM `systemInstruction`. Answers recruiter inquiries exclusively based on verified facts and politely refuses out-of-context prompts.
- **Vercel Serverless Proxy (`/api/chat`)**: Keeps API keys protected on the server side with 500-char per message limits, 6-message conversation trimming, and IP rate limiting (15 req/min).
- **Resilient Multi-Model Failover**: Automatically cascades across `gemini-flash-lite-latest`, `gemini-3.5-flash-lite`, and `gemini-3.5-flash` with zero-delay thinking config and direct client-side fallback.
- **Deep-Link Auto Open**: Opening the URL with `?chat=open` automatically expands the chat drawer (ideal for links inside PDF resumes).
- **Rich In-Chat Markdown & Formatting**: Custom-styled bullet lists with glowing lime dots (`•`), monospace tech chips, and bold white typography.

### 🎮 2. Interactive Architecture Simulators
- **Race Condition Simulator**: Live side-by-side stress test of Naive inventory allocation vs. Atomic CAS + SQLite WAL locking under 10,000 concurrent investor requests.
- **Zero-Trust AI Data Sanitizer**: Interactive client-side PII redactor running Hugging Face BERT directly on Web Workers / WebGPU with 0 bytes transmitted to any server.

### 🖥️ 3. Editorial Cyberpunk & Terminal Polish
- **Interactive Terminal Preloader**: Boot sequence (`> initializing abhishek.dev ...`) skippable with `ESC`, cached per session.
- **Custom Reactive Cursor**: Dual-ring cursor morphing into `EXPLORE` on case studies, magnifier on text, and crow insignia on brand elements (auto-disabled on touch devices).
- **Command Palette (`⌘K` / `Ctrl+K`)**: Rapid keyboard navigation, deep-links, instant email copy, resume download, and platform shortcuts.
- **Synthesized Audio Engine**: Zero-dependency Web Audio API sound synthesizer with mechanical switch, click, and hum effects.
- **Easter Eggs**:
  - Type `sudo hire abhishek` anywhere to trigger a celebratory confetti cannon.
  - Enter the **Konami Code** (`↑ ↑ ↓ ↓ ← → ← → B A`) to trigger retro CRT green phosphor scanline mode.
- **Live IST Clock**: Real-time Indian Standard Time (UTC+5:30) tracker in footer.

---

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Vite 5, Tailwind CSS
- **Animations & Effects**: Framer Motion, Canvas Particle Grid, Canvas Confetti
- **Audio Feedback**: Custom Web Audio API Synthesizer (Zero external MP3 dependencies)
- **AI & Serverless**: Google Gemini API, Vercel Serverless Functions (`/api/chat`)
- **Smooth Scroll**: Lenis
- **State Management**: Zustand
- **Icons**: Lucide React

---

## 📦 Project Structure

```text
Portfolio_web/
├── api/
│   └── chat.ts                  # Vercel Serverless API proxy with rate limiting & guardrails
├── public/
│   ├── Abhishek_Pandey_Resume.pdf# Downloadable resume PDF
│   ├── crow-icon.svg            # Minimal faceted origami crow logo
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── App.tsx                  # Root application component
│   ├── main.tsx                 # React entry point
│   ├── vite-env.d.ts            # Environment type definitions
│   ├── components/
│   │   ├── about/               # About section components & interactive lists
│   │   ├── chat/
│   │   │   └── ChatWidget.tsx   # Floating AI Recruiter Assistant UI with markdown parsing
│   │   ├── demos/
│   │   │   ├── RaceConditionSimulator.tsx  # Concurrency & CAS state machine demo
│   │   │   └── ZeroTrustRedactor.tsx       # On-device WebGPU PII sanitizer demo
│   │   └── ui/                  # Buttons, Chips, Cursor, Modals, Navbar, CommandPalette
│   ├── data/
│   │   ├── content.ts           # Typed content for all portfolio sections
│   │   └── resumeData.ts        # Official verified resume schema & Gemini system prompt
│   ├── sections/                # Hero, About, Projects, Arena, Experience, Skills, Contact
│   ├── services/
│   │   └── chatService.ts       # Resilient API communication & client fallback
│   ├── stores/                  # Zustand state stores (useChatStore, useThemeStore, etc.)
│   ├── hooks/                   # useKonami, useEasterEgg, useScrollSpy, useSound
│   └── lib/                     # utils.ts, Web Audio synthesizer, motion presets
├── tailwind.config.js           # Design tokens, custom palette, and typography
├── vite.config.ts               # Build optimization, code splitting, and aliases
└── package.json
```

---

## ⚙️ Quick Start (Local Development)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Dead-z3r0/portfolio-.git
cd portfolio-
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:
```env
# Gemini API Key for AI Resume Chatbot
GEMINI_API_KEY=your_gemini_api_key_here
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Optional Formspree endpoint for contact form
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

### 3. Start Development Server
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## 🚢 Deployment (Vercel)

The portfolio is architected for zero-configuration deployment on **Vercel**:

1. Push your changes to GitHub:
   ```bash
   git push origin main
   ```
2. In your **[Vercel Dashboard](https://vercel.com/)**:
   - Go to your Project $\rightarrow$ **Settings** $\rightarrow$ **Environment Variables**.
   - Add:
     - `GEMINI_API_KEY`: *(Your Google Gemini API Key)*
     - `VITE_GEMINI_API_KEY`: *(Same key for client dev fallback)*
   - Select **Production**, **Preview**, and **Development**.
3. Redeploy — Vercel automatically deploys the frontend SPA and routes `/api/chat` as a serverless function.

---

## 👤 Author

**Abhishek Pandey (SilverCrow)**  
*Quant Dev & AI Intern @ QuantCore · B.Tech CSE @ IIIT Vadodara*

- 🌐 **Live Portfolio**: [portfolio-liart-phi-27.vercel.app](https://portfolio-liart-phi-27.vercel.app/)
- 📧 **Email**: [ap7458725@gmail.com](mailto:ap7458725@gmail.com)
- 💼 **LinkedIn**: [linkedin.com/in/abhishek-pandey-41853531b](https://www.linkedin.com/in/abhishek-pandey-41853531b)
- 🐙 **GitHub**: [@Dead-z3r0](https://github.com/Dead-z3r0)
- ⚔️ **Codeforces**: [SilverCrow429](https://codeforces.com/profile/SilverCrow429) (Peak: 1680, Expert, Top 2.8%)
- ⚡ **LeetCode**: [SilverCrow431](https://leetcode.com/u/SilverCrow431/) (Peak: 1912, Knight, Top 5%)
- 🌟 **CodeChef**: [SilverCrow430](https://www.codechef.com/users/silvercrow430) (4-Star, 1820)
- 🏆 **Eolymp**: [SilverCrow_433](https://eolymp.com/en/users/Silvercrow_433) (Author & Expert)

---

<div align="center">
  <sub>Designed & Developed with precision by Abhishek Pandey · Vadodara, India</sub>
</div>
