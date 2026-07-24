import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

export function useCountUp(end, { duration = 2, decimals = 0 } = {}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, end, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(parseFloat(v.toFixed(decimals))),
    })
    return () => controls.stop()
  }, [inView, end, duration, decimals])

  return [ref, value]
}