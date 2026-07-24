import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { cn } from '../../utils/cn'
import { scrollToId } from '../../utils/scroll'
import MobileMenu from './MobileMenu'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Flavors', href: '#flavors' },
  { label: 'Build Scoop', href: '#builder' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-[100] transition-all duration-500',
          scrolled || menuOpen ? 'glass-strong shadow-2xl shadow-black/40' : 'bg-transparent'
        )}
      >
        <nav className="section-shell flex h-20 items-center justify-between gap-6">
          {/* Logo with ice-shimmer */}
          <button
            onClick={() => scrollToId('#home')}
            className="group flex cursor-pointer items-center gap-3"
            aria-label="Frosté home"
          >
            <span
              className="grid h-11 w-11 place-items-center rounded-2xl text-xl transition-all duration-500 group-hover:rotate-12"
              style={{ background: 'var(--accent-soft)', boxShadow: '0 0 24px var(--glow)' }}
            >
              🍦
            </span>
            <span className="font-display text-2xl font-bold tracking-wide">
              <span className="text-shimmer">Frosté</span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-6 xl:flex">
            {LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToId(link.href)}
                className="group relative cursor-pointer text-[13px] font-medium tracking-wide text-white/65 transition-colors duration-300 hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[var(--accent)] shadow-[0_0_8px_var(--glow)] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* CTA with shimmer sweep */}
            <button
              onClick={() => scrollToId('#flavors')}
              className="group relative hidden cursor-pointer items-center gap-2 overflow-hidden rounded-full px-6 py-2.5 text-sm font-semibold text-stone-950 transition-shadow duration-500 hover:shadow-[0_0_32px_var(--glow)] sm:inline-flex bg-[var(--accent)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <ShoppingBag size={15} />
              Order Now
            </button>

            {/* Morphing hamburger */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="glass relative grid h-11 w-11 cursor-pointer place-items-center rounded-full xl:hidden"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                className="absolute h-[2px] w-5 rounded-full bg-white"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                className="absolute h-[2px] w-5 rounded-full bg-white"
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}