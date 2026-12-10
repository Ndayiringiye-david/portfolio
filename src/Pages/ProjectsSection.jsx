import React, { useState } from "react"
import { motion } from "framer-motion"
import { Github, Globe, ShoppingCart, Calendar, Cloud, Smartphone, ArrowRight, ChevronUp } from "lucide-react"

import ecommerceImage from "../../public/images/ecommerce.png"
import medicalImage from "../../public/images/medical.png"
import alightImage from "../../public/images/alight.png"
import bankImage from "../../public/images/bank.png"
import inzutrustImage from "../../public/images/inzutrust.png"
import animarketingImage from "../../public/images/animarketing.png"

const Projects = () => {
  const [filter, setFilter] = useState("all")
  const [showAll, setShowAll] = useState(false)

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with modern UI, payment integration, and admin dashboard. Built with React, Node.js, and MongoDB.",
      image: ecommerceImage,
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      liveUrl: "https://ecommerce-demo.com",
      githubUrl: "https://github.com",
      icon: ShoppingCart,
      category: "fullstack",
    },
    {
      id: 2,
      title: "E-Medical Management System",
      description:
        "A comprehensive medical management system with patient records, appointment scheduling, and real-time updates.",
      image: medicalImage,
      technologies: ["React", "TypeScript", "Firebase", "Framer Motion", "Node.js", "Tailwind CSS"],
      liveUrl: "https://netlify.app",
      githubUrl: "https://github.com",
      icon: Calendar,
      category: "frontend",
    },
    {
      id: 3,
      title: "Alight Coding School",
      description:
        "A modern educational platform with course management, student tracking, and interactive learning features.",
      image: alightImage,
      technologies: ["React", "Chart.js", "Node.js", "Express", "CSS Grid"],
      liveUrl: "https://onrender.com",
      githubUrl: "https://github.com",
      icon: Cloud,
      category: "fullstack",
    },
    {
      id: 4,
      title: "Mobile Banking App",
      description:
        "A secure mobile banking interface with biometric authentication, transaction history, and budget tracking features.",
      image: bankImage,
      technologies: ["React Native", "Redux", "Node.js", "Express", "JWT"],
      liveUrl: "https://banking-ap.comp",
      githubUrl: "https://github.com",
      icon: Smartphone,
      category: "mobile",
    },
    {
      id: 5,
      title: "Animarketing",
      description:
        "A digital livestock marketplace where farmers and breeders can buy, sell and manage animals, with verified animal profiles, veterinary support and delivery tracking.",
      image: animarketingImage,
      technologies: ["Next.js", "Node.js", "PostgreSQL", "LLMs"],
      liveUrl: "#",
      githubUrl: "#",
      icon: ShoppingCart,
      category: "fullstack",
    },
    {
      id: 6,
      title: "InzuTrust",
      description:
        "A rental management platform for Rwanda with secure payments, digital leases and tenant trust scores.",
      image: inzutrustImage,
      technologies: ["Next.js", "Node.js", "PostgreSQL", "LLMs"],
      liveUrl: "https://inzutrust.vercel.app/",
      githubUrl: "#",
      icon: Cloud,
      category: "fullstack",
    },
  ]

  const categories = [
    { id: "all", label: "All Projects", count: projects.length },
    { id: "frontend", label: "Frontend", count: projects.filter((p) => p.category === "frontend").length },
    { id: "fullstack", label: "Full Stack", count: projects.filter((p) => p.category === "fullstack").length },
    { id: "mobile", label: "Mobile", count: projects.filter((p) => p.category === "mobile").length },
  ]

  const filteredProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter)
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 2)
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="text-blue-500">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my recent work in web development, featuring modern technologies and innovative solutions
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-14"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-card/80 backdrop-blur-md border border-border">
            {categories.map((category) => {
              const isActive = filter === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setFilter(category.id)
                    setShowAll(false)
                  }}
                  className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-colors duration-200 ${
                    isActive ? "text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectsTopFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-blue-500 -z-10"
                    />
                  )}
                  <span>{category.label}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold transition-colors ${isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"}`}>
                    {category.count}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {visibleProjects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                layout
              >
                <div className="group h-full flex flex-col overflow-hidden rounded-lg bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-500 border border-border">
                  <div className="relative overflow-hidden">
                    <img src={project.image} alt={project.title} className={`w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110 ${project.id === 5 ? "object-top" : ""}`} loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 right-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="absolute top-4 left-4 bg-card/90 text-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-500 transition-colors duration-300">{project.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="border border-blue-500/20 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-200 px-3 py-1 rounded-full text-sm font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex fold:flex-col gap-3">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 text-white w-full px-3 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center font-medium text-sm whitespace-nowrap">
                        <Globe className="w-4 h-4 mr-1 shrink-0" />
                        <span className="hidden fold:inline sm:hidden">Demo</span>
                        <span className="fold:hidden sm:inline">Live Demo</span>
                      </a>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white w-full px-3 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center font-medium text-sm whitespace-nowrap">
                        <Github className="w-4 h-4 mr-1 shrink-0" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {filteredProjects.length > 2 && (
          <div className="text-center mt-14">
            <motion.button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide text-white bg-[#296dff] hover:from-blue-500 hover:to-sky-400 transition-all duration-300 overflow-hidden"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <span className="relative z-10">{showAll ? "Show Less Projects" : `View More Projects (${filteredProjects.length - 2} more)`}</span>
              {showAll ? <ChevronUp className="relative z-10 w-4 h-4 transition-transform group-hover:-translate-y-0.5" /> : <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
