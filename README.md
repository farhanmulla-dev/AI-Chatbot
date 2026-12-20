# CampusConnect – Smart College Assistant Chatbot

**Assignment:** Assignment 1 – Chatbot Development  
**Student Name:** Mohammad Farhan Ahmad Husen Mulla  
**Platform Name (Assignment Metadata):** Botpress  
**Actual Implementation:** Custom-coded standalone web application (React + TypeScript + Vite + Rule-Based Intent Engine)

> **Important Transparency Note:**  
> *Botpress* is listed as the Platform Name solely per the assignment metadata specification. The chatbot itself has been **independently custom-developed** using modern web technologies (React, TypeScript, Vite, HTML5, CSS3, Lucide Icons, and a custom rule-based intent recognition engine) and does **not** use Botpress Studio, Botpress APIs, Botpress workflows, or any paid external AI services.

---

## Overview

**CampusConnect** is an interactive virtual college support assistant designed to help prospective students, existing students, parents, and campus visitors obtain clear, structured answers to common institutional inquiries across 10 core categories:

1. **Admissions** (application steps & eligibility guidance)
2. **Courses & Programs** (illustrative UG & PG catalog)
3. **Fee Information** (fee structure & payment guidance)
4. **Library** (illustrative sample timings, services & borrowing rules)
5. **Examination** (timetables, exam forms, hall tickets & results guidance)
6. **Scholarships** (merit-based, need-based & government schemes)
7. **Hostel Facilities** (residential overview & administration contact)
8. **Transportation** (shuttle/bus overview & transport desk guidance)
9. **Campus Facilities** (classrooms, labs, library, seminar halls, sports, cafeteria, support)
10. **Contact Support** (department directory with clearly labeled sample placeholders)

Plus **Welcome & Greeting**, **Help**, **Gratitude**, and **Fallback Handling** for unsupported or out-of-scope queries.

---

## Features

- **Rule-Based Intent Engine (`src/chatbot/intentEngine.ts`)**: Case-insensitive text normalization, synonym mapping, exact phrase & keyword scoring, bounded typo tolerance, negative disambiguation (e.g., distinguishing `"hostel fee"` or `"bus charges"` from general `"college fee"`, and preventing `"book a flight"` from triggering `"library"`), and confidence-threshold fallback handling.
- **Dashboard-Style Responsive UI**: Clean SaaS layout with a persistent topic sidebar on desktop, collapsible drawer on mobile/tablet (`100dvh` dynamic viewport layout), typing indicator, timestamps, contextual quick-reply chips, and conversation reset.
- **IME-Safe & Accessible**: Explicit form labels, keyboard navigation, `:focus-visible` indicators, `aria-live="polite"` log updates, reduced-motion CSS support, and IME composition guards on `Enter` submission.
- **Client-Side Persistence**: Conversation state is persisted in `localStorage` and restored cleanly across page reloads until reset.

---

## Project Structure

```text
CampusConnect/
├── src/
│   ├── components/       # Header, Sidebar, ChatWindow, MessageBubble, QuickReplies, TypingIndicator, ChatInput, WelcomeBanner
│   ├── data/             # knowledgeBase.ts (structured intents, synonyms, responses)
│   ├── chatbot/          # intentEngine.ts & types.ts
│   ├── styles/           # global.css (responsive dashboard layout & accessible design tokens)
│   ├── App.tsx
│   └── main.tsx
├── public/               # favicon.svg
├── docs/
│   ├── screenshots/      # Genuine browser screenshots of all interactions & mobile layout
│   ├── conversation-flow.png
│   └── testing-results.md
├── tests/                # Vitest unit tests for intent recognition & disambiguation
├── .github/workflows/    # GitHub Pages automated deployment workflow
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── CampusConnect_Assignment1_Report.docx
└── CampusConnect_Assignment1_Report.pdf
```

---

## How to Run Locally

### Prerequisites
- Node.js `v18+` (verified with `v22.18.0`)
- npm `v9+` (verified with `v10.9.3`)

### 1. Install Dependencies
```bash
cd CampusConnect
npm install
```

### 2. Run Unit Tests
```bash
npm test
```

### 3. Start the Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`) in your web browser.

### 4. Build Production Bundle
```bash
npm run build
```
Preview the production build locally with:
```bash
npm run preview
```

---

## Free Static Hosting / GitHub Pages Deployment

The project uses relative asset paths (`base: './'` in `vite.config.ts`) and includes `.github/workflows/deploy.yml` for one-click static deployment to **GitHub Pages**:

1. Create a new public repository on GitHub (e.g., `CampusConnect`).
2. Initialize git inside `CampusConnect/` and push to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial CampusConnect chatbot submission"
   git branch -M main
   git remote add origin https://github.com/<your-username>/CampusConnect.git
   git push -u origin main
   ```
3. In the GitHub repository, open **Settings → Pages → Source** and choose **GitHub Actions**.
4. The workflow automatically runs tests, builds `dist/`, and publishes the live site at `https://<your-username>.github.io/CampusConnect/`.
