import { FLAVORS } from './flavors'

export const VESSELS = [
  { id: 'cone', name: 'Waffle Cone', emoji: '🍦', price: 3, note: 'Baked in-house hourly' },
  { id: 'cup', name: 'Glass Cup', emoji: '🍨', price: 2, note: 'Classic keepsake cup' },
  { id: 'brioche', name: 'Brioche Bun', emoji: '🥯', price: 4, note: 'Warm Sicilian style' },
]

export const SCOOP_OPTIONS = FLAVORS.map((f) => ({
  id: f.id,
  name: f.name,
  emoji: f.emoji,
  color: f.scoops.mid,
  price: 4,
}))

export const TOPPINGS = [
  { id: 'sprinkles', name: 'Rainbow Sprinkles', emoji: '🎊', price: 1.5 },
  { id: 'fudge', name: 'Hot Fudge', emoji: '🍫', price: 2 },
  { id: 'caramel', name: 'Salted Caramel', emoji: '🍯', price: 2 },
  { id: 'nuts', name: 'Toasted Nuts', emoji: '🥜', price: 2.5 },
  { id: 'cherry', name: 'Griotte Cherry', emoji: '🍒', price: 1 },
  { id: 'gold', name: 'Edible Gold Dust', emoji: '✨', price: 3 },
]

export const TOPPING_SPOTS = [
  { top: '0%', left: '30%', rotate: -14 },
  { top: '6%', left: '58%', rotate: 16 },
  { top: '14%', left: '18%', rotate: 8 },
  { top: '12%', left: '72%', rotate: -20 },
  { top: '22%', left: '42%', rotate: 6 },
  { top: '20%', left: '84%', rotate: -8 },
]