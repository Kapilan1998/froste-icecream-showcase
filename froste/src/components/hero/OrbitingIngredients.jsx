import { AnimatePresence, motion, useTransform } from 'framer-motion'
import { useFlavorTheme } from '../../hooks/useFlavorTheme'

const POSITIONS = [
  { top: '4%', left: '6%', depth: 1.5, dur: 7, delay: 0, size: 'text-4xl' },
  { top: '10%', right: '2%', depth: 0.8, dur: 9, delay: 0.8, size: 'text-5xl' },
  { top: '44%', left: '-8%', depth: 1.2, dur: 8, delay: 0.4, size: 'text-3xl' },
  { top: '50%', right: '-10%', depth: 1.7, dur: 6.5, delay: 1.2, size: 'text-4xl' },
  { bottom: '12%', left: '8%', depth: 0.9, dur: 10, delay: 0.6, size: 'text-3xl' },
  { bottom: '6%', right: '12%', depth: 1.3, dur: 7.5, delay: 1, size: 'text-2xl' },
]

function Floater({ mouseX, mouseY, depth, dur, delay, size, pos, children }) {
  const px = useTransform(mouseX, [-0.5, 0.5], [-22 * depth, 22 * depth])
  const py = useTransform(mouseY, [-0.5, 0.5], [-15 * depth, 15 * depth])

  return (
    <motion.div
      style={{ x: px, y: py, ...pos }}
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.3 }}
      transition={{ duration: 0.6 }}
      className="pointer-events-none absolute z-10"
    >
      <span
        className={`block ${size} animate-float drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]`}
        style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
      >
        {children}
      </span>
    </motion.div>
  )
}

export default function OrbitingIngredients({ mouseX, mouseY }) {
  const { flavor } = useFlavorTheme()

  return (
    <AnimatePresence>
      <motion.div key={flavor.id} className="absolute inset-0">
        {POSITIONS.map((p, i) => {
          const { depth, dur, delay, size, ...pos } = p
          return (
            <Floater key={i} mouseX={mouseX} mouseY={mouseY} depth={depth} dur={dur} delay={delay} size={size} pos={pos}>
              {flavor.floaters[i % flavor.floaters.length]}
            </Floater>
          )
        })}
      </motion.div>
    </AnimatePresence>
  )
}