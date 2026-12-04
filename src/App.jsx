"use client"

import { ThemeProvider } from "./Component/theme-provider"
import Header from "./Component/Head"
import Hero3D from "./Component/Hero3D"
import FloatingSocialRails from "./components/FloatingSocialRails"
import Hero from "./Component/Home"
import About from "./Pages/AboutuS"
import Services from "./components/Services"
import Experience from "./components/Experience"
import Skills from "./components/Skills"
import Projects from "./Pages/ProjectsSection"
import Blog from "./components/Blog"
import Testimonials from "./Component/Communities"
import Contact from "./Pages/Contact"
import Footer from "./Component/Footer"

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <Hero3D />
        <FloatingSocialRails />
        <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <Services />
          <Experience />
          <Skills />
          <Projects />
          <Blog />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        </div>
      </div>
    </ThemeProvider>
  )
  
}






