import { Navbar } from './components/Navbar/Navbar.jsx'
import { Hero } from './sections/Hero.jsx'
import { About } from './sections/About.jsx'
import { Projects } from './sections/Projects.jsx'
import { Events } from './sections/Events.jsx'
import { Footer } from './sections/Footer.jsx'

function App() {
  return (
    <div className="min-h-svh w-full bg-[#E5E8EE] text-slate-900 transition-colors duration-300 dark:bg-[#090C12] dark:text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Events />
      </main>
      <Footer />
    </div>
  )
}

export default App
