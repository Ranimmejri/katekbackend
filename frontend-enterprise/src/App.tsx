import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { Team } from './components/Team'
import { Testimonials } from './components/Testimonials'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <div className="bg-white dark:bg-slate-950 transition-colors duration-300">
        <Navbar />
        <Hero />
        <Services />
        <Projects />
        <Team />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  )
}
