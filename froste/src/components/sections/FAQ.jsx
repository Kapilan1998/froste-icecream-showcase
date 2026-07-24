import { MessageCircle } from 'lucide-react'
import { FAQS } from '../../data/faq'
import SectionHeading from '../ui/SectionHeading'
import Accordion from '../ui/Accordion'
import Reveal from '../ui/Reveal'
import { scrollToId } from '../../utils/scroll'

export default function FAQ() {
  return (
    <section id="faq" className="py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions,"
            highlight="answered"
            subtitle="Everything about shipping, ingredients, and the science of the perfect scoop."
          />
          <Reveal delay={0.15}>
            <div className="glass rounded-3xl p-7">
              <span
                className="grid h-12 w-12 place-items-center rounded-2xl"
                style={{ background: 'var(--accent-soft)', boxShadow: '0 0 22px var(--glow)' }}
              >
                <MessageCircle size={20} className="text-[var(--accent)]" />
              </span>
              <h4 className="mt-4 font-display text-xl text-white">Still curious?</h4>
              <p className="mt-2 text-sm text-white/50">
                Our scoop concierge replies within 24 hours — usually faster, unless it is churn day.
              </p>
              <button
                onClick={() => scrollToId('#contact')}
                className="mt-5 cursor-pointer rounded-full px-6 py-3 text-xs font-bold text-stone-950 shadow-[0_0_24px_var(--glow)] transition-transform duration-300 hover:scale-105 bg-[var(--accent)]"
              >
                Ask Us Anything
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Accordion items={FAQS} />
        </Reveal>
      </div>
    </section>
  )
}