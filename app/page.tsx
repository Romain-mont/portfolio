import Hero from '@/components/sections/Hero'
import Projects from '@/components/sections/Projects'
import HybridStory from '@/components/sections/HybridStory'
import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <Projects />
      <HybridStory />
      <About />
      <Contact />
    </main>
  )
}
