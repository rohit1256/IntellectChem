import HeroSection from './components/hero-section'
import ModuleSection from './components/module-section'
import './app.css'
import WhyIC from './components/why-ic'

export const App = () => {
  return (
    <div className="app">
      <HeroSection />
      <ModuleSection />
      <WhyIC />
    </div>
  )
}

export default App
