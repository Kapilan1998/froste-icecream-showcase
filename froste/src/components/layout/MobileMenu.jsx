import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaInstagram, FaTiktok, FaXTwitter } from 'react-icons/fa6'
import { scrollToId, getLenis } from '../../utils/scroll'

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

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
}
const item = {
  hidden: { opacity: 0, y: 46 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    const lenis = getLenis()
    if (open) lenis?.stop()
    else lenis?.start()
    return () => lenis?.start()
  }, [open])

  const go = (href) => { onClose(); setTimeout(() => scrollToId(href), 80) }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'circle(0% at 92% 5%)' }}
          animate={{ clipPath: 'circle(150% at 92% 5%)' }}
          exit={{ clipPath: 'circle(0% at 92% 5%)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[98] flex flex-col overflow-hidden bg-stone-950 xl:hidden"
        >
          {/* Flavor-tinted ambience */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60 transition-all duration-700"
            style={{ background: 'radial-gradient(700px circle at 80% 10%, var(--glow), transparent 60%)' }}
          />

          <motion.nav
            variants={container}
            initial="hidden"
            animate="show"
            className="section-shell relative z-10 flex flex-1 flex-col justify-center gap-1 pt-24"
          >
            {LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                variants={item}
                onClick={() => go(link.href)}
                className="group flex cursor-pointer items-baseline gap-4 py-1.5 text-left"
              >
                <span className="text-xs font-mono text-[var(--accent)]">0{i + 1}</span>
                <span className="font-display text-3xl text-white/80 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[var(--accent)] sm:text-4xl">
                  {link.label}
                </span>
              </motion.button>
            ))}

            <motion.div variants={item} className="mt-10 flex items-center gap-5 text-white/50">
              <FaInstagram size={20} className="cursor-pointer transition hover:text-[var(--accent)]" />
              <FaTiktok size={18} className="cursor-pointer transition hover:text-[var(--accent)]" />
              <FaXTwitter size={18} className="cursor-pointer transition hover:text-[var(--accent)]" />
              <span className="ml-2 text-xs tracking-widest uppercase">hello@froste.cream</span>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}