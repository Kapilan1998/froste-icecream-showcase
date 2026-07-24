export const CATEGORIES = ['All', 'Signature Tubs', 'Vegan Sorbets', 'Gelato Classics', 'Ice Cream Cakes']

export const PRODUCTS = [
  {
    id: 'choc-royale', name: 'Chocolate Fudge Royale', category: 'Signature Tubs', emoji: '🍫',
    gradient: 'from-amber-950 via-stone-900 to-amber-900', rating: 4.9, reviews: 2314, kcal: 320, price: 14,
    badges: ['Bestseller'],
    description: 'Triple-layered cocoa experience: fudge core, cocoa-nib praline, dark chocolate shards.',
    ingredients: ['72% Cocoa', 'Cream', 'Fudge Ribbon', 'Maldon Salt'],
  },
  {
    id: 'straw-velvet', name: 'Strawberry Velvet', category: 'Signature Tubs', emoji: '🍓',
    gradient: 'from-rose-950 via-pink-900 to-red-950', rating: 4.8, reviews: 1876, kcal: 280, price: 13,
    badges: [],
    description: 'Whole strawberry compote ribboned through vanilla-bean cream. Blush-pink perfection.',
    ingredients: ['Strawberries', 'Cream', 'Vanilla Bean', 'Cane Sugar'],
  },
  {
    id: 'vanilla-dream', name: 'Vanilla Bean Dream', category: 'Signature Tubs', emoji: '🍦',
    gradient: 'from-amber-900/70 via-stone-900 to-stone-950', rating: 4.9, reviews: 3102, kcal: 260, price: 12,
    badges: ['Bestseller', 'Gluten-Free'],
    description: '48-hour steeped Madagascar bourbon vanilla. The quiet luxury of the case.',
    ingredients: ['Madagascar Vanilla', 'Sweet Cream', 'Cane Sugar'],
  },
  {
    id: 'salted-caramel', name: 'Salted Caramel Crunch', category: 'Signature Tubs', emoji: '🍮',
    gradient: 'from-orange-950 via-amber-900 to-stone-950', rating: 4.7, reviews: 1543, kcal: 340, price: 14,
    badges: [],
    description: 'Burnt-butter caramel with honeycomb shards and fleur de sel sparkle.',
    ingredients: ['Caramel', 'Honeycomb', 'Fleur de Sel', 'Cream'],
  },
  {
    id: 'mango-tango', name: 'Mango Tango Sorbet', category: 'Vegan Sorbets', emoji: '🥭',
    gradient: 'from-amber-700 via-orange-800 to-yellow-950', rating: 4.8, reviews: 1287, kcal: 190, price: 12,
    badges: ['Vegan', 'Gluten-Free'],
    description: 'Alphonso mango and key lime — dairy-free liquid gold, impossibly silky.',
    ingredients: ['Alphonso Mango', 'Key Lime', 'Cane Sugar'],
  },
  {
    id: 'blueberry-sorbet', name: 'Blueberry Bliss Sorbet', category: 'Vegan Sorbets', emoji: '🫐',
    gradient: 'from-slate-950 via-indigo-950 to-purple-950', rating: 4.7, reviews: 998, kcal: 180, price: 12,
    badges: ['Vegan'],
    description: 'Wild blueberries and lavender honey (agave, vegan) in royal indigo.',
    ingredients: ['Wild Blueberries', 'Agave', 'Lavender'],
  },
  {
    id: 'lemon-basil', name: 'Lemon Basil Sorbet', category: 'Vegan Sorbets', emoji: '🍋',
    gradient: 'from-lime-900 via-emerald-950 to-stone-950', rating: 4.6, reviews: 642, kcal: 160, price: 11,
    badges: ['Vegan', 'Gluten-Free', 'New'],
    description: 'Amalfi lemon with garden basil — a palate cleanser turned headliner.',
    ingredients: ['Amalfi Lemon', 'Basil', 'Cane Sugar'],
  },
  {
    id: 'pistachio-bronte', name: 'Pistachio di Bronte', category: 'Gelato Classics', emoji: '🥜',
    gradient: 'from-emerald-950 via-teal-950 to-stone-900', rating: 5.0, reviews: 2764, kcal: 310, price: 16,
    badges: ['Bestseller'],
    description: 'DOP pistachios from Mount Etna, stone-ground daily. Our crown jewel.',
    ingredients: ['Bronte Pistachios', 'Milk', 'Cream', 'Cane Sugar'],
  },
  {
    id: 'gianduja', name: 'Hazelnut Gianduja', category: 'Gelato Classics', emoji: '🌰',
    gradient: 'from-stone-900 via-amber-950 to-stone-950', rating: 4.8, reviews: 1421, kcal: 330, price: 15,
    badges: [],
    description: 'Piedmont hazelnuts roasted dark and folded into milk chocolate gelato.',
    ingredients: ['Piedmont Hazelnuts', 'Milk Chocolate', 'Cream'],
  },
  {
    id: 'stracciatella', name: 'Espresso Stracciatella', category: 'Gelato Classics', emoji: '☕',
    gradient: 'from-zinc-950 via-stone-900 to-zinc-900', rating: 4.7, reviews: 1108, kcal: 290, price: 14,
    badges: ['Gluten-Free'],
    description: 'Single-origin espresso fior di latte shattered with dark chocolate.',
    ingredients: ['Espresso', 'Fior di Latte', 'Dark Chocolate'],
  },
  {
    id: 'brownie-cake', name: 'Fudge Brownie Cake', category: 'Ice Cream Cakes', emoji: '🎂',
    gradient: 'from-amber-950 via-stone-950 to-amber-900', rating: 4.9, reviews: 876, kcal: 450, price: 39,
    badges: ['Bestseller'],
    description: 'Layers of chocolate ice cream, warm brownie, and fudge. Serves 10 happy humans.',
    ingredients: ['Chocolate Ice Cream', 'Brownie', 'Fudge', 'Gold Leaf'],
  },
  {
    id: 'shortcake', name: 'Strawberry Shortcake', category: 'Ice Cream Cakes', emoji: '🍰',
    gradient: 'from-rose-950 via-red-950 to-pink-950', rating: 4.8, reviews: 731, kcal: 420, price: 37,
    badges: [],
    description: 'Vanilla ice cream, macerated strawberries, and vanilla sponge clouds.',
    ingredients: ['Vanilla Ice Cream', 'Strawberries', 'Sponge', 'Cream'],
  },
  {
    id: 'cookies-cake', name: 'Cookies & Cream Cake', category: 'Ice Cream Cakes', emoji: '🍪',
    gradient: 'from-stone-950 via-zinc-900 to-stone-900', rating: 4.8, reviews: 689, kcal: 460, price: 36,
    badges: ['New'],
    description: 'A monument of cookie-crumb crust, cookies ice cream, and chocolate ganache.',
    ingredients: ['Cookies Ice Cream', 'Chocolate Crumb', 'Ganache'],
  },
]

export const BADGE_STYLES = {
  Bestseller: 'bg-[var(--accent)] text-stone-950',
  Vegan: 'bg-emerald-500/90 text-emerald-950',
  'Gluten-Free': 'bg-sky-500/90 text-sky-950',
  New: 'bg-violet-500/90 text-violet-950',
}