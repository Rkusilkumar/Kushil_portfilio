# Kusilkumar R — Portfolio

A polished, animated portfolio for **Kusilkumar R**, Frontend Developer & System Engineer.

Built with React 18 + Vite + Framer Motion, featuring multi-ring orbital animations,
cursor-reactive glow, parallax hero, and smooth scroll-triggered reveals.

## ✨ Features

- **Multi-ring orbital animation** — 3 concentric rings rotating at different speeds, holding
  your tech stack (React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind, Bootstrap,
  Docker, n8n, Zapier, D-ID, Claude, ChatGPT, Gemini)
- **Counter-rotation** — icons stay upright while orbits spin
- **Pause on hover** — hover the stage to freeze the orbits and inspect any chip
- **Cursor glow** — a soft aurora light follows your cursor across the page
- **Parallax hero** — the center content drifts subtly with your mouse
- **Scroll reveals** — every section fades and slides in as you scroll
- **Responsive** — looks great from 360px mobile to ultrawide desktop
- **Accessibility** — respects `prefers-reduced-motion`, keyboard friendly, ARIA labels

## 🚀 Getting started

```bash
# Install dependencies
npm install

# Run the dev server (opens at http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## 📁 Project structure

```
src/
├── components/
│   ├── Navbar.jsx        ← Fixed nav with scroll-blur effect
│   ├── CursorGlow.jsx    ← Cursor-following aurora light
│   ├── OrbitRing.jsx     ← One orbital ring with N chips
│   ├── TechChip.jsx      ← One floating tech icon
│   └── Footer.jsx
├── sections/
│   ├── Hero.jsx          ← Hero with orbital animation + parallax
│   ├── About.jsx         ← 3-card highlights section
│   ├── Skills.jsx        ← Tech stack categorised in cards
│   └── Contact.jsx       ← Call-to-action with orbital background
├── data/
│   └── profile.js        ← Your info, skills, social links (edit here!)
├── styles/
│   └── global.css        ← CSS variables, animations, resets
├── App.jsx
└── main.jsx
```

## ✏️ Customising

Edit `src/data/profile.js` to update:
- Your name, title, tagline
- Email + social links (GitHub, LinkedIn)
- Tech stack on each orbital ring
- Skill categories
- Stats (years experience, projects, etc.)

To change colors, edit the CSS variables at the top of `src/styles/global.css`:

```css
--accent-violet: #a78bfa;
--accent-blue: #60a5fa;
--accent-emerald: #34d399;
```

## 🎨 Tech stack used

- **React 18** — UI library
- **Vite** — lightning-fast dev server + bundler
- **Framer Motion** — smooth, declarative animations
- **react-icons** — 5,000+ icons from popular icon libraries
- **Inter** + **Space Grotesk** — modern fonts loaded from Google Fonts

## 📜 License

MIT — feel free to use as a template for your own portfolio. Just please update the name
and personal details before deploying. 😄
