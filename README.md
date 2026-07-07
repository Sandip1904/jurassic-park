# Jurassic Adventure Park

A production-ready, fully responsive 3D web experience built with React + Vite, Three.js (via React Three Fiber), Framer Motion, GSAP, and Tailwind CSS.

## Stack
- **React 18** + **Vite 5** — fast HMR, code-splitting via `manualChunks`
- **Three.js** + **@react-three/fiber** + **@react-three/drei** — 3D scenes
- **Framer Motion** + **GSAP** — page transitions, scroll effects
- **React Router 6** — client-side routing
- **Tailwind CSS 3** — utility-first styling with a custom jungle palette

## Architecture
```
src/
├── App.jsx                  # Routes + page transitions (lazy-loaded)
├── main.jsx                 # Entry
├── components/
│   ├── layout/              # Navbar, Footer, Layout
│   ├── feedback/            # LoadingScreen, ScrollToTop
│   ├── three/               # AmbientBackdrop, DinosaurScene (R3F)
│   └── ui/                  # Primitives (PageHeader, Section, StatGrid)
├── data/                    # Dinosaurs, attractions, tours, gallery
├── pages/                   # 8 lazy-loaded route pages
└── styles/index.css         # Tailwind + custom utilities
```

## Performance
- All pages are `React.lazy` + `Suspense`
- 3D scenes cap DPR at 1.5 and use `performance: { min: 0.5 }` to allow adaptive resolution
- Instanced meshes for ferns, motes, and trees (single draw call each)
- Dinosaurs are procedural primitives — no external GLTF assets, zero texture load time
- Tailwind tree-shaken to used classes; CSS output is ~32 kB
- `manualChunks` splits vendor into `three`, `motion`, `react`

## Scripts
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run preview  # serve dist/
```

## 3D scenes
- **AmbientBackdrop** — fixed full-page canvas (helix, ferns, particles, crystal) — runs on every page
- **DinosaurScene** — interactive R3F scene on `/dinosaurs` with `OrbitControls`, primitive-built dino, contact shadows, instanced trees, procedural volcano
