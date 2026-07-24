import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const tree = [
  'index.html',
  'package.json',
  'postcss.config.js',
  'vite.config.js',
  'src/main.jsx',
  'src/App.jsx',
  'src/assets/README.md',
  'src/styles/index.css',
  'src/utils/cn.js',
  'src/utils/scroll.js',
  'src/hooks/useLenis.js',
  'src/hooks/useMousePosition.js',
  'src/hooks/useCountUp.js',
  'src/hooks/useFlavorTheme.jsx',
  'src/data/flavors.js',
  'src/data/collection.js',
  'src/data/testimonials.js',
  'src/data/faq.js',
  'src/data/gallery.js',
  'src/data/builder.js',
  'src/components/ui/Toast.jsx',
  'src/components/ui/MagneticButton.jsx',
  'src/components/ui/Modal.jsx',
  'src/components/ui/Card.jsx',
  'src/components/ui/Accordion.jsx',
  'src/components/ui/SectionHeading.jsx',
  'src/components/ui/Reveal.jsx',
  'src/components/layout/Navbar.jsx',
  'src/components/layout/MobileMenu.jsx',
  'src/components/layout/Footer.jsx',
  'src/components/hero/Hero.jsx',
  'src/components/hero/IceCreamCone.jsx',
  'src/components/hero/FlavorSwitcher.jsx',
  'src/components/hero/OrbitingIngredients.jsx',
  'src/components/hero/Scene3D.jsx',
  'src/components/sections/About.jsx',
  'src/components/sections/Collection.jsx',
  'src/components/sections/ScoopBuilder.jsx',
  'src/components/sections/WhyUs.jsx',
  'src/components/sections/Gallery.jsx',
  'src/components/sections/Testimonials.jsx',
  'src/components/sections/FAQ.jsx',
  'src/components/sections/Contact.jsx',
]

for (const file of tree) {
  mkdirSync(dirname(file), { recursive: true })
  const ext = file.split('.').pop()
  const note = `Frosté — paste the code for "${file}" from the full build here.`
  const header =
    ext === 'css' ? `/* ${note} */\n` :
    ext === 'md' ? `${note}\n` :
    ext === 'html' ? `<!-- ${note} -->\n` :
    `// ${note}\n`
  writeFileSync(file, header)
}

console.log(`✅ Created ${tree.length} files. Now paste the code into each one.`)