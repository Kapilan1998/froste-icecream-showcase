import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const active = open === i
        return (
          <div
            key={i}
            className={cn(
              'glass overflow-hidden rounded-2xl transition-colors duration-500',
              active && 'border-[var(--accent-soft)]'
            )}
          >
            <button
              onClick={() => setOpen(active ? -1 : i)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left"
            >
              <span
                className={cn(
                  'font-display text-lg transition-colors duration-500',
                  active ? 'text-[var(--accent)]' : 'text-white/90'
                )}
              >
                {item.q}
              </span>
              <motion.span
                animate={{ rotate: active ? 45 : 0 }}
                transition={{ duration: 0.35 }}
                className="shrink-0 rounded-full border border-white/15 p-2 text-white/70"
              >
                <Plus size={16} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="px-6 pb-6 text-sm leading-relaxed text-white/60">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}