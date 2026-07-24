let lenisRef = null

export const setLenis = (lenis) => { lenisRef = lenis }
export const getLenis = () => lenisRef

export function scrollToId(selector) {
  const el = document.querySelector(selector)
  if (!el) return
  if (lenisRef) {
    lenisRef.scrollTo(el, { offset: -72, duration: 1.5 })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}