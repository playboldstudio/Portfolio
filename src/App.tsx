import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Apps } from './components/Apps'
import { About } from './components/About'
import { CallToAction } from './components/CallToAction'
import { Footer } from './components/Footer'
import { useReveal } from './hooks/useReveal'
import { AppCatalogueProvider } from './hooks/AppCatalogue'
export default function App() {
  useReveal()
  return <AppCatalogueProvider><Navbar /><main><Hero /><Apps /><About /><CallToAction /></main><Footer /></AppCatalogueProvider>
}
