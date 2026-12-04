import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { Layers, Globe, Server, Database, Smartphone, ArrowRight } from "lucide-react";

const STACK_LAYERS = [
  {
    id: "frontend",
    tag: "01 · UI & FRONTEND",
    title: "Frontend & Interactive UI",
    subtitle: "React, Next.js, TypeScript, Tailwind CSS & Three.js",
    description:
      "Crafting responsive, sub-second interfaces with accessible design systems, fluid motion, and clean component architecture.",
    icon: Globe,
  },
  {
    id: "mobile",
    tag: "02 · MOBILE APPS",
    title: "Cross-Platform Mobile",
    subtitle: "React Native & Flutter (iOS & Android)",
    description:
      "Delivering smooth native-grade mobile applications with offline sync, push notifications, and intuitive user flows.",
    icon: Smartphone,
  },
  {
    id: "api",
    tag: "03 · API & BACKEND",
    title: "Scalable APIs & Services",
    subtitle: "Node.js, Express, Python, Django & REST / WebSockets",
    description:
      "Engineering secure authentication, real-time event pipelines, and resilient microservices built for high availability.",
    icon: Server,
  },
  {
    id: "data",
    tag: "04 · DATA & CLOUD",
    title: "Data Modeling & Cloud Ops",
    subtitle: "PostgreSQL, MongoDB, Docker & CI/CD Pipelines",
    description:
      "Designing indexed schemas, automated testing, containerized deployments, and zero-downtime cloud infrastructure.",
    icon: Database,
  },
];

function StackLayerCard({ layer, idx, activeLayer, setActiveLayer, smoothScroll }) {
  const Icon = layer.icon;
  const isSelected = activeLayer === idx;
  const offset = idx - 1.5;

  const y = useTransform(smoothScroll, [0, 0.35, 0.75, 1], [offset * 38, offset * 96, offset * 112, offset * 90]);
  const z = useTransform(smoothScroll, [0, 0.35, 0.75, 1], [-offset * 24, -offset * 68, -offset * 82, -offset * 60]);
  const cardOpacity = useTransform(smoothScroll, [0, 0.15, 0.9, 1], [0.65, 1, 1, 0.85]);

  return (
    <motion.button
      type="button"
      onClick={() => setActiveLayer(idx)}
      onMouseEnter={() => setActiveLayer(idx)}
      style={{
        y,
        z,
        opacity: cardOpacity,
        transformStyle: "preserve-3d",
        zIndex: isSelected ? 40 : 20 - idx,
      }}
      animate={{
        x: isSelected ? 18 : 0,
        scale: isSelected ? 1.06 : 1,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`absolute inset-0 rounded-3xl p-5 flex flex-col justify-between text-left border-2 transition-colors duration-300 cursor-pointer ${
        isSelected
          ? "bg-[#111827]/95 border-[#2c7cf6] shadow-[0_22px_48px_rgba(44,124,246,0.38)]"
          : "bg-[#111827]/85 border-slate-700/80 hover:border-[#3b82f6]/70 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
      }`}
    >
      <div className="flex items-center justify-between w-full">
        <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#2c7cf6]">{layer.tag}</span>
        <span className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isSelected ? "bg-[#2c7cf6] text-[#0b111a]" : "bg-[#161f2c] text-[#3b82f6]"}`}>
          <Icon className="w-4 h-4" />
        </span>
      </div>
      <div>
        <p className="font-['Unbounded','Poppins',sans-serif] text-sm sm:text-base font-bold text-white leading-snug">{layer.title}</p>
        <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{layer.subtitle}</p>
      </div>
    </motion.button>
  );
}
export default function Services() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [userLocked, setUserLocked] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 20%"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothScroll, "change", (latest) => {
    if (userLocked) return;
    if (latest < 0.28) setActiveLayer(0);
    else if (latest < 0.52) setActiveLayer(1);
    else if (latest < 0.76) setActiveLayer(2);
    else setActiveLayer(3);
  });

  const stackScale = useTransform(smoothScroll, [0, 0.45, 0.85, 1], [0.72, 1.06, 1.18, 1.1]);
  const stackRotateX = useTransform(smoothScroll, [0, 0.5, 1], [64, 50, 36]);
  const stackRotateZ = useTransform(smoothScroll, [0, 0.5, 1], [-40, -28, -16]);

  const handleSelectLayer = (idx) => {
    setUserLocked(true);
    setActiveLayer(idx);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseLeave={() => setUserLocked(false)}
      className="w-full bg-[#161f2c]/85 backdrop-blur-[1px] text-white py-24 px-5 sm:px-10 font-['Poppins',sans-serif] relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[3.5px] uppercase text-[#2c7cf6] font-semibold mb-2 inline-flex items-center gap-2">
            <Layers className="w-3.5 h-3.5" /> SCROLL TO DIVE IN
          </p>
          <h2 className="font-['Unbounded','Poppins',sans-serif] text-3xl sm:text-[42px] font-extrabold leading-[1.12] tracking-tight text-white">
            Step inside <span className="text-[#2c7cf6]">the stack.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 items-center">
          <div style={{ perspective: "1400px" }} className="min-h-[540px] sm:min-h-[600px] flex items-center justify-center relative select-none">
            <motion.div
              style={{ scale: stackScale, rotateX: stackRotateX, rotateZ: stackRotateZ, transformStyle: "preserve-3d" }}
              className="relative w-[240px] sm:w-[275px] h-[240px] sm:h-[275px] flex items-center justify-center"
            >
              {STACK_LAYERS.map((layer, idx) => (
                <StackLayerCard key={layer.id} layer={layer} idx={idx} activeLayer={activeLayer} setActiveLayer={handleSelectLayer} smoothScroll={smoothScroll} />
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[3px] uppercase text-slate-300 mb-2">FULL-STACK SERVICES</p>
            <h3 className="font-['Unbounded','Poppins',sans-serif] text-2xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
              One engineer. <span className="text-[#2c7cf6]">Every layer.</span>
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-7">
              Scroll down to dive through each layer of the stack—or click any layer to inspect how I architect, build, and ship end-to-end digital products.
            </p>
            <div className="flex flex-col gap-3 mb-8">
              {STACK_LAYERS.map((layer, idx) => {
                const Icon = layer.icon;
                const isSelected = activeLayer === idx;
                return (
                  <motion.button
                    key={layer.id}
                    type="button"
                    onClick={() => handleSelectLayer(idx)}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                      isSelected ? "bg-[#111827] border-[#2c7cf6]" : "bg-[#111827]/50 border-slate-800/80 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${isSelected ? "bg-[#2c7cf6] text-[#0b111a]" : "bg-[#161f2c] text-[#3b82f6]"}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-white">{layer.title}</h4>
                          <p className="text-xs text-[#3b82f6] font-medium">{layer.subtitle}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400">0{idx + 1}</span>
                    </div>
                    {isSelected && (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.25 }} className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-3 pt-3 border-t border-slate-800">
                        {layer.description}
                      </motion.p>
                    )}
                  </motion.button>
                );
              })}
            </div>
            <a href="#contact" className="group inline-flex items-center gap-2.5 bg-[#2c7cf6] hover:bg-[#3b82f6] text-[#0b111a] text-sm font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5">
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
