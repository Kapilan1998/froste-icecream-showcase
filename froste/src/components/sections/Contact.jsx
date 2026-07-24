import { useState } from 'react'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { useToast } from '../ui/Toast'
import { cn } from '../../utils/cn'

const HOURS = [
  ['Monday — Friday', '10:00 — 22:00'],
  ['Saturday', '10:00 — 23:00'],
  ['Sunday', '11:00 — 21:00'],
]

export default function Contact() {
  const toast = useToast()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please tell us your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address'
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) return
    toast(`Message sent, ${form.name.split(' ')[0]}! 🍨 We reply within 24 hours.`)
    setForm({ name: '', email: '', message: '' })
    setErrors({})
  }

  const inputClass = (key) =>
    cn(
      'w-full rounded-xl border bg-white/5 px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/25 focus:bg-white/10',
      errors[key] ? 'border-rose-500/70' : 'border-white/10 focus:border-[var(--accent)]'
    )

  return (
    <section id="contact" className="py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Come say"
          highlight="hello"
          subtitle="Visit the flagship atelier, plan an event, or just tell us your dream flavor."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: details + map */}
          <Reveal>
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { icon: MapPin, label: 'Flagship Atelier', value: '88 Mercer St, SoHo, NYC' },
                  { icon: Phone, label: 'Scoop Hotline', value: '+1 (212) 555-0148' },
                  { icon: Mail, label: 'Email', value: 'hello@froste.cream' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="glass rounded-2xl p-5 transition-colors duration-500 hover:border-[var(--accent-soft)]">
                    <Icon size={18} className="text-[var(--accent)]" />
                    <p className="mt-3 text-[10px] uppercase tracking-widest text-white/40">{label}</p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-white/80">{value}</p>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="glass relative h-64 overflow-hidden rounded-3xl">
                <div className="absolute inset-0 [background:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:36px_36px]" />
                <div
                  className="absolute inset-0 opacity-40 transition-all duration-700"
                  style={{ background: 'radial-gradient(400px circle at 50% 45%, var(--glow), transparent 65%)' }}
                />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="relative mx-auto grid h-12 w-12 place-items-center rounded-full text-stone-950 shadow-[0_0_30px_var(--glow)] bg-[var(--accent)]">
                    <MapPin size={20} />
                    <span className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-30" />
                  </span>
                  <p className="mt-3 text-xs font-semibold text-white/80">Frosté Flagship — SoHo</p>
                  <p className="text-[10px] text-white/40">Interactive map placeholder</p>
                </div>
              </div>

              {/* Hours */}
              <div className="glass rounded-3xl p-6">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                  <Clock size={14} className="text-[var(--accent)]" /> Business Hours
                </p>
                <div className="mt-4 space-y-2.5">
                  {HOURS.map(([day, time]) => (
                    <div key={day} className="flex items-center justify-between text-sm">
                      <span className="text-white/60">{day}</span>
                      <span className="font-medium text-white/90">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.12}>
            <form onSubmit={submit} noValidate className="glass rounded-[2rem] p-7 sm:p-9">
              <h3 className="font-display text-2xl text-white">Send us a message</h3>
              <p className="mt-1.5 text-xs text-white/45">We read every single one. Really.</p>

              <div className="mt-7 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-widest text-white/50">Name</label>
                  <input id="name" type="text" value={form.name} onChange={set('name')} placeholder="Ada Lovelace" className={inputClass('name')} />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-widest text-white/50">Email</label>
                  <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="ada@analytical.engine" className={inputClass('email')} />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-widest text-white/50">Message</label>
                  <textarea
                    id="message" rows={5} value={form.message} onChange={set('message')}
                    placeholder="I dream of a lavender honey gelato…"
                    className={cn(inputClass('message'), 'resize-none')}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
                </div>
              </div>

              <button
                type="submit"
                className="group mt-8 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-4 text-sm font-bold text-stone-950 shadow-[0_0_32px_var(--glow)] transition-all duration-300 hover:scale-[1.02] bg-[var(--accent)]"
              >
                Send Message
                <Send size={15} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}