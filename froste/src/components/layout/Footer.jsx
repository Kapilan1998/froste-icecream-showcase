import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Send } from 'lucide-react'
import { FaInstagram, FaFacebookF, FaTiktok, FaYoutube } from 'react-icons/fa6'
import { FaXTwitter } from 'react-icons/fa6'
import { Heart } from 'lucide-react'
import { GALLERY } from '../../data/gallery'
import { useToast } from '../ui/Toast'
import { scrollToId } from '../../utils/scroll'

const SOCIALS = [
  { icon: FaInstagram, label: 'Instagram' },
  { icon: FaXTwitter, label: 'X' },
  { icon: FaFacebookF, label: 'Facebook' },
  { icon: FaTiktok, label: 'TikTok' },
  { icon: FaYoutube, label: 'YouTube' },
]

export default function Footer() {
  const toast = useToast()
  const [email, setEmail] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast('Please enter a valid email address 📮')
      return
    }
    toast('Welcome to the Frosté family! 🍦 Check your inbox.')
    setEmail('')
  }

  return (
    <footer className="relative bg-[#0a0908] pt-24">
      {/* Wave divider */}
      <div className="absolute -top-px left-0 right-0 -translate-y-full leading-none">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-14 w-full sm:h-20">
          <path
            d="M0,50 C180,90 360,10 540,35 C720,60 900,5 1080,30 C1260,55 1350,20 1440,45 L1440,90 L0,90 Z"
            fill="#0a0908"
          />
        </svg>
      </div>

      <div className="section-shell grid gap-14 pb-16 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <span
              className="grid h-11 w-11 place-items-center rounded-2xl text-xl"
              style={{ background: 'var(--accent-soft)', boxShadow: '0 0 24px var(--glow)' }}
            >
              🍦
            </span>
            <span className="font-display text-2xl font-bold text-shimmer">Frosté</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
            Artisanal small-batch ice cream, churned at dawn from single-farm dairy.
            Every scoop brings happiness — that is not a slogan, it is our recipe.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {SOCIALS.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#home"
                onClick={(e) => e.preventDefault()}
                aria-label={label}
                className="glass grid h-10 w-10 place-items-center rounded-full text-white/60 transition-all duration-300 hover:-translate-y-1 hover:text-[var(--accent)] hover:shadow-[0_0_20px_var(--glow)]"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">Explore</h4>
          <ul className="space-y-3 text-sm text-white/60">
            {[['Flavors', '#flavors'], ['Build Your Scoop', '#builder'], ['Gallery', '#gallery'], ['Our Story', '#about'], ['FAQ', '#faq']].map(([label, href]) => (
              <li key={href}>
                <button onClick={() => scrollToId(href)} className="cursor-pointer transition hover:translate-x-1 hover:text-[var(--accent)] inline-block">
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Instagram preview */}
        <div>
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">@froste.cream</h4>
          <div className="grid grid-cols-3 gap-2">
            {GALLERY.slice(0, 6).map((g) => (
              <div
                key={g.id}
                className={`group relative grid aspect-square cursor-pointer place-items-center overflow-hidden rounded-xl bg-gradient-to-br ${g.gradient}`}
              >
                <span className="text-xl transition-transform duration-300 group-hover:scale-125">{g.emoji}</span>
                <span className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Heart size={16} className="text-white" fill="currentColor" />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">The Scoop Letter</h4>
          <p className="mb-4 text-sm text-white/50">
            Seasonal drops, secret flavors, and 10% off your first tub.
          </p>
          <form onSubmit={subscribe} className="glass flex items-center gap-2 rounded-full p-1.5 focus-within:border-[var(--accent-soft)]">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/30"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-stone-950 transition-transform duration-300 hover:scale-110 bg-[var(--accent)]"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="section-shell flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/35 sm:flex-row">
          <p>© 2026 Frosté Artisan Creamery. Crafted with 🍦 and obsessive attention to temperature.</p>
          <div className="flex items-center gap-6">
            <a href="#home" onClick={(e) => e.preventDefault()} className="transition hover:text-white/70">Privacy</a>
            <a href="#home" onClick={(e) => e.preventDefault()} className="transition hover:text-white/70">Terms</a>
            <motion.button
              onClick={() => scrollToId('#home')}
              whileHover={{ y: -3 }}
              aria-label="Back to top"
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-stone-950 shadow-[0_0_20px_var(--glow)] bg-[var(--accent)]"
            >
              <ArrowUp size={15} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}