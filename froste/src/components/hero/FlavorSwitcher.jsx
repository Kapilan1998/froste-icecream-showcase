import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useFlavorTheme } from '../../hooks/useFlavorTheme'
import { FLAVORS } from '../../data/flavors'
import { cn } from '../../utils/cn'

export default function FlavorSwitcher() {
  const { flavor, index, setIndex, next, prev } = useFlavorTheme()

  return (
    <div className="section-shell relative z-20 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-3xl px-6 py-5 sm:flex-row sm:justify-between"
      >
        {/* Current flavor + arrows */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={prev}
            aria-label="Previous flavor"
            className="glass grid h-10 w-10 cursor-pointer place-items-center rounded-full text-white/70 transition-all duration-300 hover:border-[var(--accent-soft)] hover:text-white"
          >
            <ChevronLeft size={18} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={flavor.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="min-w-[190px] text-center sm:text-left"
            >
              <p className="font-display text-lg text-white">
                {flavor.emoji} {flavor.name}
              </p>
              <p className="text-xs text-white/45">{flavor.tagline} · ${flavor.price}/pint</p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={next}
            aria-label="Next flavor"
            className="glass grid h-10 w-10 cursor-pointer place-items-center rounded-full text-white/70 transition-all duration-300 hover:border-[var(--accent-soft)] hover:text-white"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Thumbnails with active glow ring */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {FLAVORS.map((f, i) => (
            <button
              key={f.id}
              onClick={() => setIndex(i)}
              aria-label={`Select ${f.name}`}
              className={cn(
                'grid h-11 w-11 cursor-pointer place-items-center rounded-full text-lg transition-all duration-500',
                i === index ? 'scale-110 bg-white/10' : 'bg-white/5 opacity-55 hover:opacity-100'
              )}
              style={i === index ? { boxShadow: '0 0 0 2px var(--accent), 0 0 26px var(--glow)' } : undefined}
            >
              {f.emoji}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}