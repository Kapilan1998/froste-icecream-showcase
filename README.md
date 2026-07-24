# Froste — Ice Cream Showcase

A modern, animation-rich showcase website for an artisanal ice cream brand. Built as a
single-page React application with dynamic flavor-based theming, smooth scrolling, 3D hero
visuals, and an interactive scoop builder.

## Features

- **Dynamic flavor theming** — selecting a flavor cross-fades the entire page's accent colors
  via animatable CSS custom properties.
- **Interactive hero** — mouse-driven parallax/tilt, orbiting ingredient animation, and a
  lazy-loaded 3D decorative scene.
- **Build-your-own scoop** — a multi-step flow for choosing a vessel, scoops, and toppings with
  a live animated preview and running total.
- **Smooth scrolling** — page-wide inertia scrolling synced with scroll-triggered animations.
- **Fully responsive** sections: About, Collection, Scoop Builder, Why Us, Gallery,
  Testimonials, FAQ, and Contact.

## Tech Stack

| Concern            | Technology                                   |
|---------------------|-----------------------------------------------|
| UI Framework         | React 19                                      |
| Build Tool           | Vite 6                                        |
| Styling              | Tailwind CSS 4                                |
| Animation            | Framer Motion, GSAP (ScrollTrigger)           |
| Smooth Scrolling     | Lenis                                         |
| 3D Graphics          | React Three Fiber, drei, Three.js             |
| Carousel             | Swiper                                        |
| Icons                | Lucide React, React Icons                     |

## Project Structure

```
froste-icecream-showcase/
├── docs/               # Project documentation and agent/session change log
├── README.md           # This file
└── froste/             # Vite application
    └── src/
        ├── components/ # layout, hero, sections, and ui components
        ├── data/        # static content (flavors, collection, builder options, etc.)
        ├── hooks/       # shared hooks (flavor theme, smooth scroll, mouse position, count-up)
        ├── utils/       # small shared utilities
        └── styles/      # global CSS and Tailwind entry point
```

See [`docs/AGENTS.md`](docs/AGENTS.md) for a detailed architecture and contribution reference.

## Getting Started

```bash
cd froste
npm install
npm run dev
```

Then open the local URL printed in the terminal (typically `http://localhost:5173`).

### Available Scripts

| Command           | Description                          |
|--------------------|---------------------------------------|
| `npm run dev`      | Start the local development server    |
| `npm run build`    | Build the production bundle           |
| `npm run preview`  | Preview the production build locally  |

## Documentation

- [`docs/AGENTS.md`](docs/AGENTS.md) — architecture overview, folder structure, tech stack, and
  conventions for anyone (human or AI agent) contributing to this project.
- [`docs/CHANGELOG.md`](docs/CHANGELOG.md) — running log of changes made across work sessions.

## License

This project is currently unlicensed / private. Update this section if a license is chosen.
