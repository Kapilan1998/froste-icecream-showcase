# AGENTS.md — Froste Ice Cream Showcase

This file orients any AI coding agent (Claude Code, Cursor, Copilot Workspace, etc.) picking up
work on this repo. Read this before making changes. Log what you did in `docs/CHANGELOG.md`
(see bottom of this file for the convention).

## 1. What this project is

Froste is a single-page, animation-heavy marketing/showcase site for a fictional artisanal ice
cream brand. There is no backend, no routing, no database, no auth — it's one long scrollable
page composed of sections, built to demonstrate polished front-end interaction design (hero
parallax, flavor theming, scroll reveals, an interactive "build your own scoop" flow).

## 2. Repo layout (important!)

```
froste-icecream-showcase/          <- git root (this is where .git and .gitignore live)
├── docs/                          <- you are here
│   ├── AGENTS.md
│   └── CHANGELOG.md
├── README.md
└── froste/                        <- the actual Vite app (run all commands from here)
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── postcss.config.js
    ├── scaffold.mjs               <- one-off script that scaffolded empty files; not part of the build
    └── src/
        ├── main.jsx               <- ReactDOM root
        ├── App.jsx                <- page composition, top-level providers
        ├── styles/index.css       <- Tailwind entry + custom CSS (@property registrations, utility classes like .glass, .section-shell, .text-shimmer, animations)
        ├── assets/                <- (currently just a README placeholder — no real image/font assets checked in yet)
        ├── utils/
        │   ├── cn.js              <- trivial classnames joiner (filters falsy, no tailwind-merge dedup)
        │   └── scroll.js          <- module-level Lenis singleton + scrollToId(selector) helper
        ├── hooks/
        │   ├── useFlavorTheme.jsx <- FlavorProvider/useFlavorTheme context (see §4)
        │   ├── useLenis.js        <- initializes Lenis + syncs with GSAP ScrollTrigger ticker
        │   ├── useMousePosition.js<- normalized (-0.5..0.5) mouse x/y as framer-motion motion values
        │   └── useCountUp.js      <- animated number count-up (used for stats)
        ├── data/                  <- plain JS arrays/objects — the "content" layer, no fetching
        │   ├── flavors.js         <- 8 flavors, each with colors/gradient/emoji/price (drives Hero + Collection + theme)
        │   ├── collection.js      <- product/collection card data
        │   ├── builder.js         <- VESSELS, SCOOP_OPTIONS, TOPPINGS, TOPPING_SPOTS for ScoopBuilder
        │   ├── testimonials.js
        │   ├── faq.js
        │   └── gallery.js
        └── components/
            ├── layout/            <- Navbar, MobileMenu, Footer
            ├── hero/              <- Hero, IceCreamCone, FlavorSwitcher, OrbitingIngredients, Scene3D (lazy R3F)
            ├── sections/          <- About, Collection, ScoopBuilder, WhyUs, Gallery, Testimonials, FAQ, Contact
            └── ui/                <- reusable primitives: Accordion, Card, MagneticButton, Modal, Reveal, SectionHeading, Toast
```

**All npm/vite commands run inside `froste/`**, not the git root:
```
cd froste
npm install
npm run dev       # vite dev server
npm run build     # production build -> froste/dist
npm run preview   # preview the production build
```

## 3. Tech stack

| Concern            | Library                        | Notes |
|---------------------|--------------------------------|-------|
| UI framework        | React 19                       | function components + hooks only, no class components |
| Build tool           | Vite 6 (`@vitejs/plugin-react`)| no SSR, no router |
| Styling              | Tailwind CSS 4 (`@tailwindcss/postcss`) | utility-first; custom tokens/animations added in `src/styles/index.css` |
| Animation (declarative) | Framer Motion 12             | `motion.*` components, `AnimatePresence`, `useMotionValue`/`useTransform`/`useSpring`/`useMotionTemplate` — used for almost all UI animation (hero parallax, section reveals, ScoopBuilder transitions, toasts, modals) |
| Animation (scroll/timeline) | GSAP 3 + `ScrollTrigger` plugin | registered once in `useLenis.js`; used where scroll-driven timelines are needed beyond what Framer Motion's `whileInView` gives you |
| Smooth scrolling     | `@studio-freight/lenis`        | one instance created in `useLenis`, exposed as a singleton via `utils/scroll.js` (`getLenis`/`setLenis`), driven by the GSAP ticker so Lenis and ScrollTrigger stay in sync |
| 3D                   | `@react-three/fiber` + `@react-three/drei` | only in `components/hero/Scene3D.jsx`, lazy-loaded (`React.lazy`) and wrapped in `Suspense` so it doesn't block initial hero paint |
| Carousel             | Swiper                         | check `Gallery.jsx` / `Testimonials.jsx` for usage |
| Icons                | `lucide-react`, `react-icons`  | lucide preferred for new UI; react-icons present as a secondary set |

No state management library (Redux/Zustand/etc.) — state is local `useState`/`useMemo` per
component, plus two small global contexts (`FlavorProvider`, `ToastProvider`).

## 4. Key architectural patterns to understand before editing

### Flavor theming (the trick of this codebase)
`hooks/useFlavorTheme.jsx` holds the currently selected flavor (index into `data/flavors.js`)
in React state, and on every change writes 3 CSS custom properties onto `document.documentElement`:
`--accent`, `--accent-soft`, `--glow`. These are registered as animatable `@property` values in
`src/styles/index.css` with a CSS transition, so **every component that references
`var(--accent)` etc. in Tailwind arbitrary-value classes (e.g. `bg-[var(--accent)]`,
`shadow-[0_0_36px_var(--glow)]`) cross-fades together in ~700ms**, without prop drilling or
per-component animation code. If you add a new flavor-aware element, just reference these CSS
vars — don't wire up new state.

### Smooth scroll singleton
`utils/scroll.js` is intentionally a plain module (not a hook/context) holding a mutable
reference to the Lenis instance, so any file — including non-component utility code — can call
`scrollToId('#about')` without needing access to context. `useLenis()` is called once, in `App.jsx`.

### Toasts
`components/ui/Toast.jsx` exports its own `ToastProvider` + `useToast()` — used by `ScoopBuilder`
to confirm "added to order".

### Section anchor IDs
Sections use `id="home"`, `id="about"`, `id="flavors"`, `id="builder"`, etc. — the Navbar and
various CTAs call `scrollToId('#id')`. If you rename a section's id, grep for the old string
across `Navbar.jsx`, `MobileMenu.jsx`, `Hero.jsx`, `Footer.jsx` first.

## 5. Conventions observed in the existing code (follow these)

- Function components, named exports for hooks/utils, default export for components.
- Tailwind utility classes directly in JSX; arbitrary values (`bg-[var(--accent)]`) used freely
  for anything theme-driven. No CSS modules, no styled-components.
- `cn()` (from `utils/cn.js`) used for conditional class joining — it's a bare filter+join, not
  a `tailwind-merge`/`clsx` replacement, so don't rely on it to dedupe conflicting classes.
- Motion transitions commonly reuse an `ease = [0.22, 1, 0.36, 1]` easing curve constant defined
  per-file — keep new animations visually consistent with this.
- Data (copy, prices, options) lives in `src/data/*.js` as plain exported arrays/objects, kept
  separate from components — add new content there, not inline in JSX.
- No test suite currently exists. No CI config currently exists. No TypeScript — this is plain
  JS/JSX with no type checking, so double check prop shapes manually.

## 6. Git / hygiene

- The git root is `froste-icecream-showcase/` (this folder), **not** `froste/`.
- `.gitignore` at the git root excludes `node_modules/`, build output (`dist/`), env files, and
  editor/OS junk — see it for the full list.
- `froste/scaffold.mjs` is a leftover one-time generator script (writes placeholder files); it's
  not part of the app and not run by any npm script. Safe to ignore unless asked to clean it up.

## 7. Working across multiple agent sessions

- Before starting work, read `docs/CHANGELOG.md` to see what the last session(s) did.
- After finishing a unit of work, append an entry to `docs/CHANGELOG.md` (see the template at
  the top of that file) — date, what changed, why, and any follow-ups left for the next agent.
- Keep this AGENTS.md up to date if you change the architecture described above (e.g. add a
  router, state library, new global context, or restructure folders) — treat drift here as a bug.
