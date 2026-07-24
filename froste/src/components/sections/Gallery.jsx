// Frosté — paste the code for "src/components/sections/Gallery.jsx" from the full build here.
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { GALLERY } from '../../data/gallery'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Modal from '../ui/Modal'
import { cn } from '../../utils/cn'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  const navigate = (dir) => {
    setLightbox((i) => (i + dir + GALLERY.length) % GALLERY.length)
  }

  return (
    <section id="gallery" className="py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments from"
          highlight="the atelier"
          subtitle="Churn days, harvest mornings, and the quiet architecture of a perfect scoop."
        />

        {/* Masonry */}
        <div className="columns-2 gap-5 md:columns-3">
          {GALLERY.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.06} className="mb-5 break-inside-avoid">
              <button
                onClick={() => setLightbox(i)}
                className={cn(
                  'group relative block w-full cursor-pointer overflow-hidden rounded-3xl bg-gradient-to-br shadow-xl shadow-black/40',
                  g.gradient, g.h
                )}
              >
                <span className="absolute inset-0 grid place-items-center text-6xl transition-transform duration-700 group-hover:scale-125 group-hover:rotate-6 sm:text-7xl">
                  {g.emoji}
                </span>
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-0 left-0 right-0 flex translate-y-6 items-end justify-between p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-left">
                    <span className="block font-display text-lg text-white">{g.title}</span>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">{g.tag}</span>
                  </span>
                  <span className="glass grid h-9 w-9 place-items-center rounded-full text-white">
                    <ZoomIn size={15} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Modal open={lightbox !== null} onClose={() => setLightbox(null)} className="max-w-3xl">
        {lightbox !== null && (
          <div>
            <div className={cn('relative grid h-[320px] place-items-center bg-gradient-to-br sm:h-[420px]', GALLERY[lightbox].gradient)}>
              <motion.span
                key={lightbox}
                initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="text-[8rem] drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)]"
              >
                {GALLERY[lightbox].emoji}
              </motion.span>
              <button
                onClick={() => navigate(-1)}
                aria-label="Previous"
                className="glass absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-white transition hover:bg-white/20"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => navigate(1)}
                aria-label="Next"
                className="glass absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-white transition hover:bg-white/20"
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="flex items-center justify-between p-6">
              <div>
                <h3 className="font-display text-2xl text-white">{GALLERY[lightbox].title}</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--accent)]">{GALLERY[lightbox].tag}</p>
              </div>
              <span className="text-sm text-white/40">{lightbox + 1} / {GALLERY.length}</span>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}