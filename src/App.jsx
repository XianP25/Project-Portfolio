import { useEffect, useState } from 'react'
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Journey from './components/Journey'
import Navigation from './components/Navigation'
import Projects from './components/Projects'
import Skills from './components/Skills'


function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <Navigation scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <Skills />
         <Projects /> 
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
