import { createContext, useContext, useEffect, useState } from 'react'
import { FLAVORS } from '../data/flavors'

const FlavorContext = createContext(null)

export function FlavorProvider({ children }) {
  const [index, setIndex] = useState(0)
  const flavor = FLAVORS[index]

  // Push flavor tokens into the animatable CSS custom properties.
  // Because --accent/--glow are @property-registered with a transition on :root,
  // EVERY consumer on the page cross-fades in perfect sync (700ms).
  useEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--accent', flavor.accent)
    root.setProperty('--accent-soft', flavor.accentSoft)
    root.setProperty('--glow', flavor.glow)
  }, [flavor])

  const next = () => setIndex((i) => (i + 1) % FLAVORS.length)
  const prev = () => setIndex((i) => (i - 1 + FLAVORS.length) % FLAVORS.length)

  return (
    <FlavorContext.Provider value={{ flavor, index, setIndex, next, prev }}>
      {children}
    </FlavorContext.Provider>
  )
}

export function useFlavorTheme() {
  return useContext(FlavorContext)
}