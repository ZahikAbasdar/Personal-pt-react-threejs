# Zahik Abas — Portfolio

Ultra-smooth 3D developer portfolio built with React + Three.js + Framer Motion.

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Three.js** + **React Three Fiber** + **@react-three/drei**
- **Framer Motion** — section entrance animations
- **Tailwind CSS** — utility-first styling
- **Custom cursor** — RAF-based, zero layout thrashing

## Performance Targets

- `dpr={[1, 1.5]}` — capped device pixel ratio
- Instanced particles (80 × 1 draw call)
- No postprocessing, no shadows
- IntersectionObserver scroll reveals
- `will-change: transform` on cursor

## Getting Started

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy

**Netlify** — drag the `dist/` folder into the Netlify dashboard, or:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir dist
```

**Vercel** — push to GitHub and connect the repo. `vercel.json` is included.

## Project Structure

```
src/
├── components/
│   ├── CustomCursor.tsx   # RAF cursor with dot + lagging ring
│   ├── Navbar.tsx         # Scroll-aware nav with mobile menu
│   ├── Hero.tsx           # Fullscreen R3F canvas hero
│   ├── Scene.tsx          # 3D: TorusKnot + instanced particles
│   ├── About.tsx          # Bio + trait cards
│   ├── Experience.tsx     # Animated timeline
│   ├── Projects.tsx       # 8-card hover grid
│   ├── Skills.tsx         # Categorized skill pills
│   ├── Achievements.tsx   # Stats + platform links
│   ├── Certifications.tsx # 7-cert colored grid
│   ├── Contact.tsx        # Social links + CTA
│   └── Footer.tsx
├── hooks/
│   └── useReveal.ts       # IntersectionObserver scroll hook
├── styles/
│   └── globals.css        # CSS vars, cursor, animations
├── App.tsx
└── main.tsx
```
