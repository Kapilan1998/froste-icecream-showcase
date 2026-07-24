import { Suspense, lazy } from 'react'
import {
  AnimatePresence, motion, useMotionTemplate, useSpring, useTransform,
} from 'framer-motion'
import { ChevronDown, Play, Sparkles, Star } from 'lucide-react'
import { useFlavorTheme } from '../../hooks/useFlavorTheme'
import { useMousePosition } from '../../hooks/useMousePosition'
import { scrollToId } from '../../utils/scroll'
import { cn } from '../../utils/cn'
import MagneticButton from '../ui/MagneticButton'
import FlavorSwitcher from './FlavorSwitcher'
import OrbitingIngredients from './OrbitingIngredients'
import IceCreamCone from './IceCreamCone'

const Scene3D = lazy(() => import('./Scene3D'))

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const { flavor } = useFlavorTheme()
  const { x, y } = useMousePosition()

  // Mouse-driven spotlight
  const spotX = useTransform(x, (v) => 50 + v * 36)
  const spotY = useTransform(y, (v) => 40 + v * 36)
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${spotX}% ${spotY}%, var(--glow), transparent 65%)`

  // Product tilt + parallax
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-11, 11]), { stiffness: 120, damping: 18 })
  const parallaxX = useTransform(x, [-0.5, 0.5], [-22, 22])
  const parallaxY = useTransform(y, [-0.5, 0.5], [-16, 16])

  return (
    <section id="home" className="relative flex min-h-screen flex-col overflow-hidden pt-20">
      {/* 1 — Flavor gradient mesh (crossfaded) */}
      <AnimatePresence>
        <motion.div
          key={flavor.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className={cn('absolute inset-0 bg-gradient-to-br', flavor.gradient)}
        />
      </AnimatePresence>

      {/* 2 — Vignette + 3 — Mouse spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
      <motion.div style={{ background: spotlight }} className="absolute inset-0" />

      {/* 4 — Lightweight R3F decorative layer */}
      <Suspense fallback={null}>
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <Scene3D />
        </div>
      </Suspense>

      {/* Content */}
      <div className="section-shell relative z-10 grid flex-1 items-center gap-12 pb-16 pt-10 lg:grid-cols-2 lg:gap-6 lg:pt-0">
        {/* Copy column */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-[0.25em] uppercase text-white/70"
          >
            <Sparkles size={13} className="text-[var(--accent)]" />
            Artisanal · Small Batch · Since 2012
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.12, ease }}
            className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-6xl xl:text-7xl"
          >
            Every Scoop
            <br />
            Brings{' '}
            <em className="text-shimmer italic">Happiness</em>
          </motion.h1>

          <div className="mt-6 min-h-[56px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={flavor.id}
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="mx-auto max-w-md text-sm leading-relaxed text-white/60 sm:text-base lg:mx-0"
              >
                <span className="font-semibold text-[var(--accent)]">{flavor.name} — </span>
                {flavor.description}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.28, ease }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <MagneticButton
              onClick={() => scrollToId('#flavors')}
              className="text-stone-950 shadow-[0_0_36px_var(--glow)] bg-[var(--accent)]"
            >
              Explore Menu
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollToId('#about')}
              className="glass text-white hover:border-[var(--accent-soft)]"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--accent)] text-stone-950">
                <Play size={11} fill="currentColor" />
              </span>
              Watch Story
            </MagneticButton>
          </motion.div>

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}
            className="mt-10 flex items-center justify-center gap-8 text-xs text-white/45 lg:justify-start"
          >
            <span className="flex items-center gap-1.5">
              <Star size={13} className="text-[var(--accent)]" fill="currentColor" />
              4.9 from 12k+ reviews
            </span>
            <span className="h-3 w-px bg-white/15" />
            <span>100% Natural Dairy</span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <span className="hidden sm:block">Fresh Daily</span>
          </motion.div>
        </div>

        {/* Product column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
          className="relative"
        >
          <motion.div style={{ rotateX, rotateY, transformPerspective: 1100 }} className="relative mx-auto w-[290px] sm:w-[360px] lg:w-[430px]">
            <motion.div style={{ x: parallaxX, y: parallaxY }} className="relative">
              <OrbitingIngredients mouseX={x} mouseY={y} />

              {/* Accent halo behind product */}
              <div
                className="absolute left-1/2 top-1/2 -z-10 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl transition-all duration-700 animate-pulse-glow"
                style={{ background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
              />

              <motion.div
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="[filter:drop-shadow(0_35px_45px_rgba(0,0,0,0.6))_drop-shadow(0_0_80px_var(--glow))]"
              >
                <IceCreamCone />
              </motion.div>

              {/* Ground shadow */}
              <div className="absolute -bottom-8 left-1/2 h-8 w-3/5 -translate-x-1/2 rounded-full bg-black/70 blur-2xl" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Flavor selector */}
      <FlavorSwitcher />

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToId('#about')}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="relative z-10 mx-auto mb-6 hidden cursor-pointer flex-col items-center gap-2 text-white/40 transition-colors hover:text-white/80 sm:flex"
        aria-label="Scroll down"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 p-1.5">
          <span className="h-2 w-1 rounded-full bg-[var(--accent)] animate-bounce-soft" />
        </span>
        <ChevronDown size={14} className="-mt-1" />
      </motion.button>
    </section>
  )
}