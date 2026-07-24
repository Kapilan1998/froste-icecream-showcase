// Frosté — paste the code for "src/components/sections/Testimonials.jsx" from the full build here.
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules'
import { Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import SectionHeading from '../ui/SectionHeading'
import { cn } from '../../utils/cn'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl transition-all duration-700"
        style={{ background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
      />

      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by 100,000+"
          highlight="happy scoops"
          subtitle="Critics, chefs, and the delightfully obsessed — in their own words."
        />
      </div>

      <Swiper
        modules={[EffectCoverflow, Autoplay, Pagination]}
        effect="coverflow"
        grabCursor
        centeredSlides
        loop
        slidesPerView={1.15}
        breakpoints={{ 640: { slidesPerView: 1.5 }, 1024: { slidesPerView: 2.3 } }}
        coverflowEffect={{ rotate: 22, stretch: 0, depth: 160, modifier: 1, slideShadows: false }}
        autoplay={{ delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        className="!pb-16"
      >
        {TESTIMONIALS.map((t) => (
          <SwiperSlide key={t.name} className="!h-auto py-2">
            <div className="glass mx-1 flex h-full flex-col rounded-3xl p-8 transition-colors duration-500 hover:border-[var(--accent-soft)]">
              <div className="flex items-center justify-between">
                <Quote size={28} className="text-[var(--accent)] opacity-70" />
                <span className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-[var(--accent)]" fill="currentColor" />
                  ))}
                </span>
              </div>
              <p className="mt-5 flex-1 text-sm leading-relaxed text-white/70 sm:text-[15px]">
                “{t.quote}”
              </p>
              <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
                <span
                  className={cn(
                    'grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br font-display text-sm font-bold text-white shadow-lg',
                    t.gradient
                  )}
                  style={{ boxShadow: '0 0 20px var(--glow)' }}
                >
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{t.name}</span>
                  <span className="text-xs text-white/45">{t.role}</span>
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}