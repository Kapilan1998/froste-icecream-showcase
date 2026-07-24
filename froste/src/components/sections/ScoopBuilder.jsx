import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useSpring, useTransform } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { VESSELS, SCOOP_OPTIONS, TOPPINGS, TOPPING_SPOTS } from '../../data/builder'
import { useToast } from '../ui/Toast'
import { cn } from '../../utils/cn'

const STEPS = ['Vessel', 'Scoops', 'Toppings']

/* ---------- Live preview pieces ---------- */
function VesselShape({ vesselId }) {
  if (vesselId === 'cone')
    return (
      <div className="relative h-24 w-28" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#EFC27A] to-[#B0762C]" />
        <div className="absolute inset-0 opacity-40 [background:repeating-linear-gradient(45deg,#8A5A22_0_3px,transparent_3px_12px),repeating-linear-gradient(-45deg,#8A5A22_0_3px,transparent_3px_12px)]" />
      </div>
    )
  if (vesselId === 'cup')
    return <div className="h-20 w-24 rounded-b-[1.6rem] border border-white/30 bg-gradient-to-b from-white/25 to-white/5 backdrop-blur-sm" />
  return (
    <div className="relative h-16 w-32 rounded-[50%_50%_45%_45%/75%_75%_30%_30%] bg-gradient-to-b from-[#F0C06A] to-[#C98A3D]">
      <div className="absolute left-1/2 top-2 h-1 w-16 -translate-x-1/2 rounded-full bg-[#8A5A22]/50" />
    </div>
  )
}

export default function ScoopBuilder() {
  const [step, setStep] = useState(0)
  const [vessel, setVessel] = useState(null)
  const [scoops, setScoops] = useState([])
  const [toppings, setToppings] = useState([])
  const toast = useToast()

  const total = useMemo(() => {
    const v = VESSELS.find((x) => x.id === vessel)?.price ?? 0
    const s = scoops.reduce((sum, id) => sum + (SCOOP_OPTIONS.find((x) => x.id === id)?.price ?? 0), 0)
    const t = toppings.reduce((sum, id) => sum + (TOPPINGS.find((x) => x.id === id)?.price ?? 0), 0)
    return v + s + t
  }, [vessel, scoops, toppings])

  // Spring-animated price
  const priceSpring = useSpring(0, { stiffness: 120, damping: 20 })
  useEffect(() => { priceSpring.set(total) }, [total, priceSpring])
  const priceLabel = useTransform(priceSpring, (v) => `$${v.toFixed(2)}`)

  const toggleScoop = (id) => {
    setScoops((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 3 ? prev : [...prev, id]
    )
  }
  const toggleTopping = (id) => {
    setToppings((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }
  const reset = () => { setStep(0); setVessel(null); setScoops([]); setToppings([]) }

  const canContinue = step === 0 ? !!vessel : step === 1 ? scoops.length > 0 : true

  const finish = () => {
    toast(`🍨 Your custom creation ($${total.toFixed(2)}) was added to the order!`)
    reset()
  }

  return (
    <section id="builder" className="relative py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Build Your Scoop"
          title="Compose your own"
          highlight="masterpiece"
          subtitle="Three steps. Infinite combinations. Watch your creation assemble in real time."
        />

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* Steps panel */}
          <div className="glass rounded-[2rem] p-6 sm:p-9">
            {/* Step indicator */}
            <div className="mb-9 flex items-center">
              {STEPS.map((label, i) => (
                <div key={label} className={cn('flex items-center', i < STEPS.length - 1 && 'flex-1')}>
                  <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
                    <motion.span
                      animate={{
                        backgroundColor: i <= step ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
                        color: i <= step ? '#0c0a09' : 'rgba(255,255,255,0.5)',
                      }}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold"
                      style={i <= step ? { boxShadow: '0 0 20px var(--glow)' } : undefined}
                    >
                      {i < step ? <Check size={15} /> : i + 1}
                    </motion.span>
                    <span className={cn('text-[10px] uppercase tracking-widest sm:text-xs', i === step ? 'text-white' : 'text-white/40')}>
                      {label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="mx-2 h-px flex-1 bg-white/10 sm:mx-4">
                      <motion.div
                        animate={{ width: i < step ? '100%' : '0%' }}
                        className="h-full bg-[var(--accent)]"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Step content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {step === 0 && (
                  <div className="grid gap-4 sm:grid-cols-3">
                    {VESSELS.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setVessel(v.id)}
                        className={cn(
                          'cursor-pointer rounded-2xl border p-6 text-center transition-all duration-300',
                          vessel === v.id
                            ? 'border-[var(--accent)] bg-white/5 shadow-[0_0_28px_var(--glow)]'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                        )}
                      >
                        <span className="block text-4xl">{v.emoji}</span>
                        <p className="mt-3 text-sm font-semibold text-white">{v.name}</p>
                        <p className="mt-1 text-[11px] text-white/40">{v.note}</p>
                        <p className="mt-2 text-sm font-bold text-[var(--accent)]">+${v.price}</p>
                      </button>
                    ))}
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <p className="mb-4 text-xs text-white/45">
                      Choose up to 3 scoops — <span className="font-bold text-[var(--accent)]">{scoops.length}/3 selected</span>
                    </p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {SCOOP_OPTIONS.map((s) => {
                        const active = scoops.includes(s.id)
                        const disabled = !active && scoops.length >= 3
                        return (
                          <button
                            key={s.id}
                            onClick={() => toggleScoop(s.id)}
                            disabled={disabled}
                            className={cn(
                              'cursor-pointer rounded-2xl border p-4 text-left transition-all duration-300',
                              active
                                ? 'border-[var(--accent)] bg-white/5 shadow-[0_0_22px_var(--glow)]'
                                : 'border-white/10 bg-white/[0.03] hover:border-white/25',
                              disabled && 'cursor-not-allowed opacity-30'
                            )}
                          >
                            <span className="flex items-center gap-2">
                              <span className="h-4 w-4 rounded-full border border-white/20" style={{ background: s.color }} />
                              <span className="text-lg">{s.emoji}</span>
                            </span>
                            <p className="mt-2 text-xs font-semibold leading-tight text-white">{s.name}</p>
                            <p className="mt-1 text-[11px] text-[var(--accent)]">+${s.price}</p>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {TOPPINGS.map((t) => {
                      const active = toppings.includes(t.id)
                      return (
                        <button
                          key={t.id}
                          onClick={() => toggleTopping(t.id)}
                          className={cn(
                            'flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all duration-300',
                            active
                              ? 'border-[var(--accent)] bg-white/5 shadow-[0_0_22px_var(--glow)]'
                              : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                          )}
                        >
                          <span className="text-2xl">{t.emoji}</span>
                          <span className="text-left">
                            <span className="block text-xs font-semibold text-white">{t.name}</span>
                            <span className="text-[11px] text-[var(--accent)]">+${t.price.toFixed(2)}</span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Nav */}
            <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-6">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white/60 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={15} /> Back
              </button>
              {step < 2 ? (
                <button
                  onClick={() => canContinue && setStep((s) => s + 1)}
                  disabled={!canContinue}
                  className="flex cursor-pointer items-center gap-1.5 rounded-full px-7 py-3 text-xs font-bold text-stone-950 shadow-[0_0_24px_var(--glow)] transition-all duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none bg-[var(--accent)]"
                >
                  Continue <ChevronRight size={15} />
                </button>
              ) : (
                <button
                  onClick={finish}
                  className="flex cursor-pointer items-center gap-1.5 rounded-full px-7 py-3 text-xs font-bold text-stone-950 shadow-[0_0_24px_var(--glow)] transition-all duration-300 hover:scale-105 bg-[var(--accent)]"
                >
                  Add to Order 🍨
                </button>
              )}
            </div>
          </div>

          {/* Live preview */}
          <div className="glass sticky top-28 h-fit rounded-[2rem] p-7">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl text-white">Your Creation</h3>
              <button
                onClick={reset}
                aria-label="Reset builder"
                className="cursor-pointer rounded-full p-2 text-white/40 transition hover:rotate-180 hover:text-white"
              >
                <RotateCcw size={16} />
              </button>
            </div>

            <div className="relative mt-6 grid h-[320px] place-items-end justify-items-center">
              {/* Accent glow */}
              <div
                className="absolute bottom-6 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-50 blur-3xl transition-all duration-700"
                style={{ background: 'radial-gradient(circle, var(--glow), transparent 70%)' }}
              />

              {vessel || scoops.length ? (
                <div className="relative flex flex-col-reverse items-center pb-2">
                  {/* Toppings */}
                  {scoops.length > 0 && (
                    <div className="pointer-events-none absolute -top-6 left-1/2 h-24 w-40 -translate-x-1/2">
                      <AnimatePresence>
                        {toppings.map((id, i) => {
                          const t = TOPPINGS.find((x) => x.id === id)
                          const spot = TOPPING_SPOTS[i % TOPPING_SPOTS.length]
                          return (
                            <motion.span
                              key={id}
                              initial={{ opacity: 0, scale: 0, rotate: 0 }}
                              animate={{ opacity: 1, scale: 1, rotate: spot.rotate }}
                              exit={{ opacity: 0, scale: 0 }}
                              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                              className="absolute text-xl"
                              style={{ top: spot.top, left: spot.left }}
                            >
                              {t.emoji}
                            </motion.span>
                          )
                        })}
                      </AnimatePresence>
                    </div>
                  )}

                  {/* Scoops (stack upward) */}
                  <AnimatePresence>
                    {scoops.map((id, i) => {
                      const s = SCOOP_OPTIONS.find((x) => x.id === id)
                      return (
                        <motion.div
                          key={`${id}-${i}`}
                          layout
                          initial={{ opacity: 0, y: -50, scale: 0.6 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.5 }}
                          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                          className={cn('relative z-10 h-16 w-28 rounded-[50%]', i > 0 && '-mb-3')}
                          style={{
                            background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.45), ${s.color} 60%)`,
                            boxShadow: 'inset -8px -10px 18px rgba(0,0,0,0.28), 0 6px 14px rgba(0,0,0,0.3)',
                          }}
                        />
                      )
                    })}
                  </AnimatePresence>

                  {/* Vessel */}
                  {vessel && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="-mt-2"
                    >
                      <VesselShape vesselId={vessel} />
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="mb-10 grid h-44 w-44 place-items-center rounded-full border-2 border-dashed border-white/15 text-center text-xs text-white/30">
                  Your creation
                  <br /> appears here ✨
                </div>
              )}
            </div>

            {/* Price */}
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-xs uppercase tracking-widest text-white/40">Total</span>
              <motion.span className="font-display text-3xl text-[var(--accent)]">{priceLabel}</motion.span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}