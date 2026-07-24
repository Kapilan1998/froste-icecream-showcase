import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function SectionHeading({ eyebrow, title, highlight, subtitle, align = 'center' }) {
  const centered = align === 'center'
  return (
    <div className={cn('mb-14 max-w-2xl', centered ? 'mx-auto text-center' : 'text-left')}>
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]"
      >
        <span className="h-px w-8 bg-[var(--accent)]" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-[var(--accent)]" />}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.08 }}
        className="font-display text-4xl leading-tight text-white sm:text-5xl"
      >
        {title}{' '}
        {highlight && <em className="italic text-[var(--accent)]">{highlight}</em>}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-4 text-sm leading-relaxed text-white/55 sm:text-base"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}