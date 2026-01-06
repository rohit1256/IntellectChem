import HeroSection from './components/hero-section'
import ModuleSection from './components/module-section'
import './app.css'

export const App = () => {
  return (
    <div className="app">
      <HeroSection />
      <ModuleSection />
    </div>
  )
}

export default App
