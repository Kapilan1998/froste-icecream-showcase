import { motion, useMotionValue, useSpring } from 'framer-motion'
import { cn } from '../../utils/cn'

/** Frosted glass container */
export function Card({ children, className = '' }) {
  return <div className={cn('glass rounded-3xl', className)}>{children}</div>
}

/** 3D perspective tilt on hover */
export function TiltCard({ children, className = '', intensity = 10 }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sry = useSpring(ry, { stiffness: 200, damping: 18 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * intensity)
    rx.set(-py * intensity)
  }
  const onLeave = () => { rx.set(0); ry.set(0) }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}