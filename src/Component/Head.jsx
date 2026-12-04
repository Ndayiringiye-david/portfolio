import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Sun, Moon, Home, User, Code, Briefcase, MessageCircle, Star } from "lucide-react"

const navItems = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About Me", href: "#about", icon: User },
  { name: "Services", href: "#skills", icon: Briefcase },
  { name: "Skills", href: "#skills", icon: Code },
  { name: "Portfolio", href: "#projects", icon: Briefcase },
  { name: "Blog", href: "#testimonials", icon: Star },
  { name: "Contact", href: "#contact", icon: MessageCircle },
]

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [theme, setTheme] = useState("light")
  const [activeName, setActiveName] = useState("Home")

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light"
    setTheme(savedTheme)
    applyTheme(savedTheme)
  }, [])

  const applyTheme = (newTheme) => {
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      let currentId = "home"
      navItems.forEach((item) => {
        const id = item.href.replace("#", "")
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) currentId = id
      })
      const match = navItems.find((n) => n.href === "#" + currentId)
      setActiveName(match ? match.name : "Home")
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    applyTheme(newTheme)
    localStorage.setItem("theme", newTheme)
  }

  const handleNavClick = (item, event) => {
    event.preventDefault()
    setIsMenuOpen(false)
    setActiveName(item.name)

    setTimeout(() => {
      const targetId = item.href.replace("#", "")
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        const headerHeight = 80
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    }, 100)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      style={{ fontFamily: "'Poppins', sans-serif" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-12 py-4">
        <div className="flex items-center justify-between">
          {/* Logo: < David /> */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(navItems[0], e)}
            className="flex items-center select-none cursor-pointer"
            aria-label="David home"
          >
            <span className="text-primary text-[1.7rem] font-bold leading-none mr-1.5">&lsaquo;</span>
            <span className="text-[1.9rem] font-bold leading-none text-[#14141f] dark:text-foreground">David</span>
            <span className="text-primary text-[2.3rem] font-light leading-none ml-2 -skew-x-6">/</span>
            <span className="text-primary text-[1.7rem] font-bold leading-none ml-0.5">&rsaquo;</span>
          </a>

          <nav className="hidden md:flex items-center space-x-9 lg:space-x-10">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ y: -2 }}
                onClick={(e) => handleNavClick(item, e)}
                className={`text-[17px] font-medium transition-colors duration-200 cursor-pointer hover:text-primary ${
                  activeName === item.name ? "text-primary" : "text-[#14141f] dark:text-foreground"
                }`}
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 py-4 border-t border-border"
            >
              <div className="flex flex-col space-y-4 bg-background/90 backdrop-blur-sm rounded-lg p-4">
                {navItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={(e) => handleNavClick(item, e)}
                      className={`flex items-center space-x-3 transition-colors duration-200 font-medium py-2 px-3 rounded-md hover:bg-muted/20 cursor-pointer hover:text-primary ${
                        activeName === item.name ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </motion.a>
                  )
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
export default Header
