import { FlavorProvider } from './hooks/useFlavorTheme'
import { ToastProvider } from './components/ui/Toast'
import { useLenis } from './hooks/useLenis'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/hero/Hero'
import About from './components/sections/About'
import Collection from './components/sections/Collection'
import ScoopBuilder from './components/sections/ScoopBuilder'
import WhyUs from './components/sections/WhyUs'
import Gallery from './components/sections/Gallery'
import Testimonials from './components/sections/Testimonials'
import FAQ from './components/sections/FAQ'
import Contact from './components/sections/Contact'

export default function App() {
  useLenis()

  return (
    <FlavorProvider>
      <ToastProvider>
        <div className="relative min-h-screen overflow-x-clip bg-stone-950 text-white antialiased">
          {/* Film grain overlay */}
          <div className="grain pointer-events-none fixed inset-0 z-[90] opacity-[0.05]" />

          <Navbar />
          <main>
            <Hero />
            <About />
            <Collection />
            <ScoopBuilder />
            <WhyUs />
            <Gallery />
            <Testimonials />
            <FAQ />
            <Contact />
          </main>
          <Footer />
        </div>
      </ToastProvider>
    </FlavorProvider>
  )
}