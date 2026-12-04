import { useState } from "react"
import { motion } from "framer-motion"
import { Linkedin, Instagram, Facebook, Github } from "lucide-react"

import smartimage from "../../public/images/smartimage.png"

const FallbackShape = () => (
  <svg viewBox="0 0 400 560" className="w-full h-full" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="tube" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4c1d95" />
        <stop offset="45%" stopColor="#4338ca" />
        <stop offset="100%" stopColor="#7c3aed" />
      </linearGradient>
      <pattern id="mesh" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <path d="M0 0H9M0 0V9" stroke="#f472b6" strokeWidth="0.9" />
      </pattern>
    </defs>
    <g strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M170 545 C35 470 15 300 125 235 C235 170 350 110 290 50 C215 -15 90 85 135 215 C175 330 320 330 350 215"
        stroke="#f472b6" strokeWidth="92" opacity="0.7"
      />
      <path
        d="M170 545 C35 470 15 300 125 235 C235 170 350 110 290 50 C215 -15 90 85 135 215 C175 330 320 330 350 215"
        stroke="url(#tube)" strokeWidth="84"
      />
      <path
        d="M170 545 C35 470 15 300 125 235 C235 170 350 110 290 50 C215 -15 90 85 135 215 C175 330 320 330 350 215"
        stroke="url(#mesh)" strokeWidth="84" opacity="0.55"
      />
      <path
        d="M150 520 C50 450 40 310 130 255 C220 200 330 130 285 75"
        stroke="#ffffff" strokeWidth="7" opacity="0.4"
      />
    </g>
  </svg>
)

const Hero = () => {
  const [shapeFailed, setShapeFailed] = useState(false)

  const handleHire = () => {
    const el = document.getElementById("contact")
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const handleDownloadCV = () => {
    const link = document.createElement("a")
    link.href = "public/DavidNdayiringiyeResume_fullstack.pdf"
    link.download = "David_Ndayiringiye_CV.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/ndayiringiye-david-2aa403326/", label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instragram.com/ndyringiye", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Github, href: "https://github.com/ndayiringiye", label: "GitHub" },
  ]

  const glow = "shadow-[0_0_14px_hsl(var(--primary)/0.55)]"

  return (
    <section
      id="home"
      style={{ fontFamily: "'Poppins', sans-serif" }}
      className="relative overflow-hidden flex items-center bg-[#eef0ff] dark:bg-background"
    >
      <div className="w-full px-6 sm:px-10 lg:px-12 pt-20 pb-4 lg:pt-16 lg:pb-4">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-0 items-center">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-last lg:order-first text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-[#3d4059] dark:text-foreground leading-tight">
              Hi! I&apos;m David
            </h1>
            <h2 className="mt-2 text-2xl sm:text-[2rem] font-semibold text-[#3d4059] dark:text-foreground">
              And I&apos;m <span className="text-primary">Full-Stack Engineer</span>
            </h2>
            <p className="mt-4 max-w-[490px] xl:max-w-[540px] mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-[#3d4059] dark:text-muted-foreground">
              With knowledge in web and mobile development, I offer the best projects resulting in quality work.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 justify-center lg:justify-start text-left">
              <div>
                <p className="font-semibold text-[#14141f] dark:text-foreground">Email :</p>
                <a href="mailto:ndayiringiyedavid394@gmail.com" className="break-all sm:break-normal text-[15px] text-[#5b5f77] dark:text-muted-foreground hover:text-primary">
                  ndayiringiyedavid394@gmail.com
                </a>
              </div>
              <div>
                <p className="font-semibold text-[#14141f] dark:text-foreground">Github :</p>
                <a href="https://github.com/ndayiringiye" target="_blank" rel="noopener noreferrer" className="break-all sm:break-normal text-[15px] text-[#5b5f77] dark:text-muted-foreground hover:text-primary">
                  github.com/ndayiringiye
                </a>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-4 justify-center lg:justify-start">
              <button
                onClick={handleDownloadCV}
                className={`h-[48px] px-5 sm:h-[55px] sm:px-6 rounded-md bg-primary text-[#111] text-base font-medium tracking-wider hover:brightness-110 transition ${glow}`}
              >
                Download CV
              </button>
              <button
                onClick={handleHire}
                className={`h-[48px] px-5 sm:h-[55px] sm:px-6 rounded-md border-2 border-primary text-primary bg-transparent text-base font-medium tracking-wider hover:bg-primary hover:text-white transition ${glow}`}
              >
                Hire Me Now!
              </button>
            </div>

            <div className="mt-7 flex flex-wrap gap-4 justify-center lg:justify-start">
              {socialLinks.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`w-[50px] h-[42px] flex items-center justify-center rounded-md border-2 border-primary text-primary hover:bg-primary hover:text-white transition ${glow}`}
                  >
                    <Icon size={20} />
                  </a>
                )
              })}
            </div>
          </motion.div>
          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-first lg:order-last relative h-[320px] sm:h-[380px] md:h-[420px] lg:h-[450px] xl:h-[480px] 2xl:h-[540px]"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute top-0 left-1/2 -translate-x-[95%] lg:translate-x-0 lg:left-[8%] h-full w-[62%] sm:w-[55%] lg:w-[48%]"
            >
              {shapeFailed ? (
                <FallbackShape />
              ) : (
                <img
                  src="/images/shape.png"
                  alt=""
                  onError={() => setShapeFailed(true)}
                  className="w-full h-full object-contain"
                />
              )}
            </motion.div>
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-[18%] lg:translate-x-0 lg:left-auto lg:right-[4%] w-[200px] h-[255px] sm:w-[260px] sm:h-[330px] md:w-[280px] md:h-[355px] lg:w-[305px] lg:h-[375px] xl:w-[330px] xl:h-[405px] 2xl:w-[360px] 2xl:h-[445px] rounded-[50%] overflow-hidden border-[3px] border-white shadow-[0_0_40px_hsl(var(--primary)/0.45)] bg-[#eee]">
              <img src={smartimage} alt="David Ndayiringiye" className="w-full h-full object-cover" loading="eager" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero












