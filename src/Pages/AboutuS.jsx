"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { GraduationCap, Briefcase, MapPin, Clock, Code, Server, Palette } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import smartimage from "../../public/images/smartimage.png"

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Unbounded:wght@800&family=DM+Sans:wght@400;500&display=swap"
const display = { fontFamily: "'Unbounded','Arial Black',sans-serif" }
const body = { fontFamily: "'DM Sans',system-ui,sans-serif" }

const About = () => {
  const [activeTab, setActiveTab] = useState("experience")

  // loads the heading and body fonts used by this section
  useEffect(() => {
    if (document.getElementById("about-fonts")) return
    const link = document.createElement("link")
    link.id = "about-fonts"
    link.rel = "stylesheet"
    link.href = FONT_URL
    document.head.appendChild(link)
  }, [])

  const tabs = [
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
  ]

  const services = [
    {
      icon: Code,
      title: "Frontend Development",
      description:
        "Creating responsive and interactive user interfaces with React, Next.js, and modern CSS frameworks.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Building robust APIs and server-side applications with Node.js, Express, and database integration.",
      technologies: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Designing beautiful and intuitive user experiences with modern design principles and tools.",
      technologies: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    },
  ]

  return (
    <section id="about" className="pt-20 pb-6 bg-muted/30">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div className="max-w-6xl mx-auto mb-20" style={body}>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="shrink-0"
            >
              <img
                src={smartimage}
                alt="David Ndayiringiye"
                loading="lazy"
                className="w-[260px] max-w-full aspect-[4/5] object-cover object-top border-2 border-border rounded-[28px_6px_28px_6px] ring-[6px] ring-primary/25"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2
                style={display}
                className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.05] tracking-[-0.03em] mb-6 max-w-[16ch]"
              >
                Engineer first, designer at heart.
              </h2>
              <p className="text-xl text-muted-foreground max-w-[60ch] mb-5 leading-relaxed">
                I'm a passionate developer who loves turning ideas into reality through code
              </p>
              <p className="text-lg text-muted-foreground max-w-[60ch] mb-4 leading-relaxed">
                Hi, I'm David Ndayiringiye, a passionate Full-Stack Developer with over 3+ years of hands-on
                experience in building and deploying responsive applications. My expertise with the MERN stack, along
                with proficiency in Java and Python, allows me to effectively address complex challenges.
              </p>
              <p className="text-lg text-muted-foreground max-w-[60ch] leading-relaxed">
                I practice clean UI/UX design principles and enjoy collaborating on innovative projects, particularly
                in blockchain technology. I'm passionate about making meaningful contributions to the developer
                community and continuously learning new technologies.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background/70 backdrop-blur-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  Kigali, Rwanda
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background/70 backdrop-blur-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  CAT (UTC+2)
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <Card className="border-0 bg-background/50 backdrop-blur-sm">
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

export default About
