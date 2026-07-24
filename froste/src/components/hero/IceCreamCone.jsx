import { motion } from 'framer-motion'
import { useFlavorTheme } from '../../hooks/useFlavorTheme'

/**
 * Hand-drawn SVG triple-scoop cone.
 * Every scoop fill animates via Framer Motion in sync with the flavor engine.
 */
export default function IceCreamCone() {
  const { flavor } = useFlavorTheme()
  const { top, mid, bottom } = flavor.scoops
  const t = { transition: { duration: 0.7, ease: 'easeInOut' } }

  return (
    <svg viewBox="0 0 320 460" className="w-full" role="img" aria-label={`${flavor.name} ice cream cone`}>
      <defs>
        <linearGradient id="coneGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFC27A" />
          <stop offset="55%" stopColor="#D69C4B" />
          <stop offset="100%" stopColor="#B0762C" />
        </linearGradient>
        <clipPath id="coneClip">
          <path d="M96 258 L224 258 L169 432 Q160 446 151 432 Z" />
        </clipPath>
        <radialGradient id="scoopShine" cx="0.35" cy="0.28" r="0.95">
          <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
          <stop offset="45%" stopColor="rgba(255,255,255,0.07)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.22)" />
        </radialGradient>
      </defs>

      {/* Waffle cone */}
      <path d="M96 258 L224 258 L169 432 Q160 446 151 432 Z" fill="url(#coneGrad)" />
      <g clipPath="url(#coneClip)" stroke="#8A5A22" strokeWidth="5" opacity="0.32" fill="none">
        <path d="M60 260 L260 200 M60 300 L260 240 M60 340 L260 280 M60 380 L260 320 M60 420 L260 360 M60 460 L260 400" />
        <path d="M60 200 L260 260 M60 240 L260 300 M60 280 L260 340 M60 320 L260 380 M60 360 L260 420 M60 400 L260 460" />
      </g>
      <path d="M196 258 L224 258 L169 432 Q164 440 160 438 Z" fill="rgba(0,0,0,0.18)" />

      {/* Bottom scoop + drips */}
      <motion.ellipse animate={{ fill: bottom }} transition={t.transition} cx="160" cy="222" rx="88" ry="60" />
      <motion.path
        animate={{ fill: flavor.drip }} transition={t.transition}
        d="M84 244 C86 276 102 276 104 248 C108 288 128 288 130 250 C134 296 156 296 158 252 C162 282 182 282 184 250 C188 290 208 290 210 248 C214 272 230 272 232 242 L232 232 L84 232 Z"
      />

      {/* Mid + top scoops */}
      <motion.ellipse animate={{ fill: mid }} transition={t.transition} cx="160" cy="158" rx="76" ry="56" />
      <motion.ellipse animate={{ fill: top }} transition={t.transition} cx="160" cy="98" rx="60" ry="48" />

      {/* Glossy shine overlays */}
      <ellipse cx="160" cy="222" rx="88" ry="60" fill="url(#scoopShine)" />
      <ellipse cx="160" cy="158" rx="76" ry="56" fill="url(#scoopShine)" />
      <ellipse cx="160" cy="98" rx="60" ry="48" fill="url(#scoopShine)" />
      <ellipse cx="136" cy="80" rx="15" ry="8" fill="white" opacity="0.3" transform="rotate(-24 136 80)" />

      {/* Sprinkles */}
      <g opacity="0.9">
        <rect x="138" y="78" width="13" height="4.5" rx="2" fill="#FDE68A" transform="rotate(24 144 80)" />
        <rect x="168" y="72" width="13" height="4.5" rx="2" fill="#F9A8D4" transform="rotate(-30 174 74)" />
        <rect x="150" y="106" width="13" height="4.5" rx="2" fill="#A7F3D0" transform="rotate(12 156 108)" />
        <rect x="182" y="100" width="13" height="4.5" rx="2" fill="#BFDBFE" transform="rotate(-18 188 102)" />
        <rect x="124" y="100" width="13" height="4.5" rx="2" fill="#FFFFFF" transform="rotate(40 130 102)" />
      </g>

      {/* Cherry */}
      <path d="M160 40 Q170 22 185 17" stroke="#3F6212" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="160" cy="46" r="15" fill="#E11D48" />
      <circle cx="154" cy="41" r="4.5" fill="white" opacity="0.75" />
    </svg>
  )
}