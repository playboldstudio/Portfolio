import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Apps } from './components/Apps'
import { About } from './components/About'
import { CallToAction } from './components/CallToAction'
import { Footer } from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Apps />
        <About />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}
