import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, Flame, ShoppingBag, Star } from 'lucide-react'
import { CATEGORIES, PRODUCTS, BADGE_STYLES } from '../../data/collection'
import SectionHeading from '../ui/SectionHeading'
import { TiltCard } from '../ui/Card'
import Modal from '../ui/Modal'
import { useToast } from '../ui/Toast'
import { cn } from '../../utils/cn'

function Stars({ rating }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={13}
          className={i <= Math.round(rating) ? 'text-[var(--accent)]' : 'text-white/20'}
          fill="currentColor"
        />
      ))}
    </span>
  )
}

export default function Collection() {
  const [category, setCategory] = useState('All')
  const [quickView, setQuickView] = useState(null)
  const toast = useToast()

  const filtered = category === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)

  return (
    <section id="flavors" className="relative py-28">
      {/* Ambient flavor glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-25 blur-3xl transition-all duration-700"
        style={{ background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
      />

      <div className="section-shell">
        <SectionHeading
          eyebrow="The Collection"
          title="Signature flavors,"
          highlight="obsessively perfected"
          subtitle="Every recipe is churned in batches of 40 pints or fewer. When a batch is gone, it is gone until tomorrow."
        />

        {/* Filter tabs */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                'relative cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors duration-300',
                category === cat ? 'text-stone-950' : 'text-white/55 hover:text-white'
              )}
            >
              {category === cat && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full shadow-[0_0_24px_var(--glow)] bg-[var(--accent)]"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                />
              )}
              <span className="relative">{cat}</span>
            </button>
          ))}
        </div>

        {/* Product grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="glass group h-full overflow-hidden rounded-3xl transition-colors duration-500 hover:border-[var(--accent-soft)]">
                  {/* Visual */}
                  <div className={cn('relative grid h-52 place-items-center overflow-hidden bg-gradient-to-br', p.gradient)}>
                    <span className="text-7xl drop-shadow-[0_16px_28px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6">
                      {p.emoji}
                    </span>
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      {p.badges.map((b) => (
                        <span key={b} className={cn('rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide', BADGE_STYLES[b])}>
                          {b}
                        </span>
                      ))}
                    </div>
                    <span className="glass absolute right-3 top-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white/80">
                      <Flame size={11} className="text-[var(--accent)]" /> {p.kcal} kcal
                    </span>
                    {/* Quick view */}
                    <button
                      onClick={() => setQuickView(p)}
                      className="absolute inset-x-4 bottom-3 flex translate-y-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-black/60 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-all duration-400 group-hover:translate-y-0 hover:bg-[var(--accent)] hover:text-stone-950"
                    >
                      <Eye size={14} /> Quick View
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-5" style={{ transform: 'translateZ(30px)' }}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg leading-snug text-white">{p.name}</h3>
                      <span className="font-display text-lg text-[var(--accent)]">${p.price}</span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/50">{p.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Stars rating={p.rating} />
                        <span className="text-[11px] text-white/40">({p.reviews.toLocaleString()})</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-white/35">{p.category}</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Quick view modal */}
      <Modal open={!!quickView} onClose={() => setQuickView(null)}>
        {quickView && (
          <div>
            <div className={cn('grid h-56 place-items-center bg-gradient-to-br sm:h-64', quickView.gradient)}>
              <span className="text-8xl drop-shadow-[0_20px_36px_rgba(0,0,0,0.5)]">{quickView.emoji}</span>
            </div>
            <div className="p-7 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--accent)]">{quickView.category}</p>
                  <h3 className="mt-1 font-display text-3xl text-white">{quickView.name}</h3>
                </div>
                <span className="font-display text-3xl text-[var(--accent)]">${quickView.price}</span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <Stars rating={quickView.rating} />
                <span className="text-xs text-white/45">
                  {quickView.rating} · {quickView.reviews.toLocaleString()} reviews · {quickView.kcal} kcal / scoop
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/60">{quickView.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {quickView.ingredients.map((ing) => (
                  <span key={ing} className="glass rounded-full px-3.5 py-1.5 text-xs text-white/70">
                    {ing}
                  </span>
                ))}
              </div>

              <button
                onClick={() => {
                  toast(`${quickView.emoji} ${quickView.name} added to your order!`)
                  setQuickView(null)
                }}
                className="mt-8 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-4 text-sm font-bold text-stone-950 shadow-[0_0_32px_var(--glow)] transition-transform duration-300 hover:scale-[1.02] bg-[var(--accent)]"
              >
                <ShoppingBag size={16} /> Add to Order — ${quickView.price}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}