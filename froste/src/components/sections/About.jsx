import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart, Leaf, Sparkles } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { useCountUp } from '../../hooks/useCountUp'

gsap.registerPlugin(ScrollTrigger)

function Stat({ end, suffix, label, decimals = 0 }) {
  const [ref, value] = useCountUp(end, { decimals })
  return (
    <div ref={ref}>
      <p className="font-display text-4xl text-[var(--accent)] sm:text-5xl">
        {value}
        <span className="text-2xl">{suffix}</span>
      </p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-white/45">{label}</p>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)

  // GSAP timeline orchestration: photo parallax + floating badges counter-drift
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.about-visual',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
      tl.fromTo('.about-photo', { yPercent: 12, scale: 1.14 }, { yPercent: -12, scale: 1.02, ease: 'none' })
        .fromTo('.about-badge-1', { y: 46 }, { y: -34, ease: 'none' }, 0)
        .fromTo('.about-badge-2', { y: -24 }, { y: 44, ease: 'none' }, 0)
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="relative py-28">
      <div className="section-shell grid items-center gap-16 lg:grid-cols-2">
        {/* Visual */}
        <Reveal className="about-visual relative">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl shadow-black/50">
            <div className="about-photo grid aspect-[4/5] place-items-center bg-gradient-to-br from-amber-900/80 via-stone-900 to-rose-950">
              <div className="text-center">
                <span className="block text-[9rem] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]">🍨</span>
                <p className="mt-4 font-display text-2xl italic text-white/80">The Frosté Atelier</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-white/40">Churn day, 5:40 AM</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--glow),transparent_55%)] opacity-40 transition-all duration-700" />
          </div>

          {/* Floating badges */}
          <div className="about-badge-1 glass-strong absolute -left-4 top-10 rounded-2xl px-5 py-4 shadow-xl sm:-left-8">
            <p className="font-display text-2xl text-[var(--accent)]">2012</p>
            <p className="text-[10px] uppercase tracking-widest text-white/50">Crafting since</p>
          </div>
          <div className="about-badge-2 glass-strong absolute -right-4 bottom-12 rounded-2xl px-5 py-4 shadow-xl sm:-right-8">
            <p className="flex items-center gap-2 font-display text-xl text-white">
              <Sparkles size={16} className="text-[var(--accent)]" /> Handcrafted
            </p>
            <p className="text-[10px] uppercase tracking-widest text-white/50">Never industrial</p>
          </div>
        </Reveal>

        {/* Story */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our Story"
            title="Born in a tiny kitchen,"
            highlight="perfected for a decade"
          />
          <Reveal delay={0.1}>
            <p className="text-sm leading-relaxed text-white/60 sm:text-base">
              Frosté began with one copper churn, two obsessive founders, and a stubborn belief:
              ice cream made the slow way — single-farm dairy at dawn, organic fruit at peak season,
              zero shortcuts — tastes like a memory you haven't made yet.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
              Today we still churn in small batches of 40 pints or fewer. Every flavor is tasted
              at exactly −12°C, because that is the moment truth lives in ice cream.
            </p>
          </Reveal>

          {/* Mission / Vision */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.15}>
              <div className="glass h-full rounded-2xl p-5 transition-colors duration-500 hover:border-[var(--accent-soft)]">
                <Heart size={18} className="text-[var(--accent)]" />
                <h4 className="mt-3 font-display text-lg text-white">Our Mission</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-white/50">
                  Turn ordinary afternoons into small ceremonies of joy, one perfect scoop at a time.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.22}>
              <div className="glass h-full rounded-2xl p-5 transition-colors duration-500 hover:border-[var(--accent-soft)]">
                <Leaf size={18} className="text-[var(--accent)]" />
                <h4 className="mt-3 font-display text-lg text-white">Our Vision</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-white/50">
                  A world where dessert is honest — traceable farms, clean labels, uncompromised craft.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Stats */}
          <Reveal delay={0.28}>
            <div className="mt-10 flex items-center gap-10 border-t border-white/10 pt-8 sm:gap-14">
              <Stat end={50} suffix="+" label="Flavors" />
              <Stat end={100} suffix="K+" label="Happy Scoops" />
              <Stat end={4.9} suffix="★" label="Rating" decimals={1} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}