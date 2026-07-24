import { motion, useMotionValue, useSpring } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function MagneticButton({ children, className, strength = 0.35, ...props }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 180, damping: 15, mass: 0.4 })

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.button
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        'group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}