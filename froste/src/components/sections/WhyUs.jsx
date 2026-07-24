import { Award, Leaf, Milk, Sunrise, Truck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'

const FEATURES = [
  {
    icon: Milk, title: '100% Natural Dairy', span: 'md:col-span-3',
    text: 'Single-farm, pasture-raised milk delivered within hours of the morning milking. Nothing powdered, nothing reconstituted, ever.',
  },
  {
    icon: Sunrise, title: 'Fresh Daily Small Batches', span: 'md:col-span-3',
    text: 'We churn before sunrise in batches of 40 pints or fewer. What sells out, sells out — freshness cannot be warehoused.',
  },
  {
    icon: Leaf, title: 'Organic Ingredients', span: 'md:col-span-2',
    text: 'Certified-organic fruit, DOP pistachios, and single-origin cocoa. The label reads like a farmers market receipt.',
  },
  {
    icon: Truck, title: 'Fast Cold-Chain Delivery', span: 'md:col-span-2',
    text: 'Dry-ice insulated couriers deliver at −78°C within 24 hours across the city. Melted? Replaced free.',
  },
  {
    icon: Award, title: 'Award-Winning Recipes', span: 'md:col-span-2',
    text: 'Three consecutive "Best Artisan Creamery" titles and a Gelato World Tour finalist on the team.',
  },
]

const MARQUEE = ['Handcrafted', 'Small Batch', 'Single-Farm Dairy', 'Organic', 'Churned at Dawn', 'Zero Shortcuts']

export default function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden py-28">
      {/* Marquee strip */}
      <div className="mb-20 -rotate-1 border-y border-white/10 bg-white/[0.02] py-4">
        <div className="flex w-max animate-marquee gap-10">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg italic text-white/35">
              {word} <span className="text-[var(--accent)] not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="section-shell">
        <SectionHeading
          eyebrow="Why Frosté"
          title="Obsession you can"
          highlight="taste"
          subtitle="Five promises we have kept since the very first churn in 2012."
        />

        <div className="grid gap-5 md:grid-cols-6">
          {FEATURES.map(({ icon: Icon, title, text, span }, i) => (
            <Reveal key={title} delay={i * 0.08} className={span}>
              <div className="glass group h-full rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--accent-soft)] hover:shadow-[0_20px_60px_-20px_var(--glow)]">
                <span
                  className="grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  style={{ background: 'var(--accent-soft)', boxShadow: '0 0 24px var(--glow)' }}
                >
                  <Icon size={24} className="text-[var(--accent)]" />
                </span>
                <h3 className="mt-6 font-display text-xl text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}