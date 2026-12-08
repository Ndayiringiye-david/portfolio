import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, ArrowRight, Sparkles, ExternalLink, ChevronUp } from "lucide-react";

const EDUCATION_ITEMS = [
  {
    id: 1,
    title: "Advanced Software Engineering Job Simulation",
    provider: "Walmart Global Tech (Forage)",
    year: "2026",
    description:
      "Completed practical engineering tasks in Advanced Data Structures, Software Architecture, Relational Database Design, and Data Munging. Issued July 18, 2026 (Verification Code: 6a589100cbe9a0722fb0df97).",
    certLink: "/certificates/walmart-certificate.pdf",
  },
  {
    id: 2,
    title: "Software Development & Mobile Application Development",
    provider: "kLab Academy (DSE Program)",
    year: "2026",
    description:
      "Completed the kLab Academy training program under the Digital Skills for Employability (DSE) Program, gaining advanced skills in React Native mobile development, HTML, CSS, JavaScript, React, Tailwind CSS, Node.js, Express.js, REST APIs, MongoDB, Git & GitHub, and Figma. Issued July 15, 2026.",
    certLink: "/certificates/klab-certificate.pdf",
  },
  {
    id: 3,
    title: "Digital Skills for Employability Startup Hackathon 2026",
    provider: "DOT Rwanda & Intango TSS (InzuTrust)",
    year: "2026",
    description:
      "Awarded Certificate of Participation as a member of team InzuTrust in the Digital Skills for Employability Startup Hackathon 2026, recognized for creativity, teamwork, and building market-ready digital solutions.",
    certLink: "https://go.fliplink.me/view/A77D2872-5363-47AC-AADD-CE8334965139",
  },
  {
    id: 4,
    title: "Intermediate Web Development Training (Software Developer)",
    provider: "Intango TSS (DSE Program)",
    year: "2026",
    description:
      "Completed 14 weeks of intensive training under the Digital Skills for Employability (DSE) Program covering HTML, CSS, JavaScript, React.js, Node.js, MySQL/MongoDB, UI/UX Design, Graphic Design, and 10 ICDL modules.",
    certLink: "https://go.fliplink.me/view/995E0BBB-9BD7-457E-9C00-7A12A7533E90",
  },
  {
    id: 5,
    title: "ICDL Profile Certificate",
    provider: "ICDL Africa",
    year: "2026",
    description:
      "Earned the ICDL Profile Certificate (Candidate No. RW10017647) across 9 core digital modules: Computer & Online Essentials, Cyber Security, Artificial Intelligence, E-Commerce, Cloud Computing, Spreadsheets, Presentation (Advanced), Data Analytics, and Teamwork. Issued February 10, 2026.",
    certLink: "https://go.fliplink.me/view/BC74FB88-CAF7-4651-BB35-3B9E835C6140",
  },
        {
    id: 6,
    title: "12-Month Software Development Certificate Programme",
    provider: "Alight Tech-School (Rwanda)",
    year: "2026",
    description:
      "Successfully completed the 12-Month Software Development Certificate Programme at Alight Tech-School (issued November 16, 2026), gaining hands-on expertise in full-stack web and mobile application development, application architecture, database integration, REST APIs, and Figma UI/UX design.",
    certLink: "https://drive.google.com/file/d/1p_XaNmbeMQAi73OEMFbc9IgWDrWN8qnL/view?usp=sharing",
    confirmLink: "https://drive.google.com/file/d/1HMzDXMuR9JviUzc4KmIE8dR2fqYuZKPI/view?usp=sharing",
  },
  {
    id: 7,
    title: "Front-End Web Development",
    provider: "Meta",
    year: "2025",
    description:
      "I successfully completed Meta's React Specialization, gaining practical expertise in building modern, scalable, and high-performance web applications. This program deepened my knowledge of component-based architecture, state management, routing, API integration, performance optimization, and industry-standard UI development. Through real-world projects and best-practice workflows, I learned to deliver clean, responsive, and production-ready React applications that align with professional software engineering standards.",
    certLink: "/certificates/klab-certificate.pdf",
  },
  {
    id: 8,
    title: "Full-Stack Software Developer",
    provider: "IBM",
    year: "2025",
    description:
      "An extensive program covering both front-end and back-end development with real-world, project-based training. The certificate builds strong expertise in HTML, CSS, JavaScript, React, Node.js, Express, Python, Django, REST APIs, SQL/NoSQL databases, containers (Docker), cloud deployment on IBM Cloud, CI/CD pipelines, Git/GitHub, and Agile development practices. Through hands-on labs and full-stack applications, I gained end-to-end engineering experience.",
    certLink: "/certificates/klab-certificate.pdf",
  },
  {
    id: 9,
    title: "Bachelor in Computer Science",
    provider: "University of the People",
    year: "2024",
    description:
      "Completed core coursework in algorithms, data structures, relational databases, operating systems, computer networks, and software engineering principles, culminating in a full-stack capstone project.",
    certLink: "/certificates/klab-certificate.pdf",
  },
    {
    id: 99,
    title: "Andela Technical Leadership Program",
    provider: "Andela Rwanda Ltd",
    year: "2022 – 2023",
    description:
      "Successfully completed the intensive Andela Technical Leadership Program held from November 7, 2022 to September 1, 2023, focusing on full-stack software engineering, technical leadership, and collaborative product delivery.",
    certLink: "https://drive.google.com/file/d/18eYiw1xdA3OGeKLoh4q6ryKjXviQCEqv/view?usp=sharing",
  },
  {
    id: 10,
    title: "Iteme Program Certificate of Completion",
    provider: "Kepler",
    year: "2023",
    description:
      "Completed Kepler's Iteme instructional program focused on English, Mathematics, Technology, and Professional Competencies to support transition into higher education and career paths.",
    certLink: "https://go.fliplink.me/view/010F664B-F25F-4C75-A7BF-B68FCC4AAF9D",
  },
];

const EXPERIENCE_ITEMS = [
  {
    id: 1,
    title: "Full-Stack Engineer",
    provider: "Evergrow Digital",
    year: "2026 – Present",
    description:
      "Designing and developing scalable full-stack web applications using React.js, Node.js, Express.js, and Django, with end-to-end API design, database integration (MongoDB/MySQL), and system architecture. Collaborating with cross-functional teams to build real-time features, data-driven dashboards, and intuitive UI/UX in Figma while maintaining clean code, Git workflows, security best practices, and high-availability cloud deployments.",
    certLink: null,
  },
  {
    id: 2,
    title: "AI Trainer & Workflow Architecture Specialist",
    provider: "Mindrift (Remote)",
    year: "2026",
    description:
      "Contributed to AI model training and improvement through structured evaluation, annotation, and quality assessment of AI-generated outputs. Analyzed and redesigned complex workflows to improve process efficiency, accuracy, consistency, and task execution, while developing refined workflow structures, task instructions, and evaluation criteria to support reliable AI performance and identify process gaps in AI-assisted systems.",
    certLink: null,
  },
  {
    id: 3,
    title: "Systems & Web Automation Engineer",
    provider: "Verlet Robotics",
    year: "2025 – 2026",
    description:
      "Redesigned handheld and mobile-friendly web dashboards (TypeScript, React, HTML5, CSS3) with clear labels so warehouse floor staff could run daily tasks without extra guidance. Took over existing floor endpoints, ZPL label printing queues, and ERP sync logs, cleaning up the codebase and centralizing logs into Postgres reporting views with zero downtime. Ran team sessions on clean TypeScript, SQL tuning, security basics, and practical use of AI coding tools in production.",
    certLink: null,
  },
  {
    id: 4,
    title: "Full-Stack Engineer",
    provider: "Empower Foundation (Remote)",
    year: "2024 – 2026",
    description:
      "Managed uptime and end-to-end delivery for live operations and supply chain apps across desktop and handheld screens using TypeScript, Next.js, React, Prisma, and Postgres. Built alerts to catch silent issues—such as dropped webhooks, skipped sync rows, and stalled jobs—resolving incidents the same day with clear write-ups. Maintained Shopify, 3PL, marketplace, carrier, and ERP integrations with webhook verification, rate-limit handling, and retries, while handling RBAC permissions, Postgres migrations, secret rotation, and extending internal rules with LLM APIs and MCP tools.",
    certLink: null,
  },
  {
    id: 5,
    title: "Full-Stack Engineer",
    provider: "abytechhub (Remote)",
    year: "2025",
    description:
      "Built full-stack features from mobile-friendly UI screens to database migrations using TypeScript, Next.js, React, Node.js, Prisma, and Postgres, shipping via staging to Vercel and AWS. Wrote backend services, scheduled jobs, and optimized SQL queries for warehouse software, order routing, carrier APIs, and LLM-assisted data validation, backed by Jest tests.",
    certLink: null,
  },
  {
    id: 6,
    title: "Mentor Assistant",
    provider: "Combanga Ngarama (Volunteer)",
    year: "2024 – 2025",
    description:
      "Mentored students in TypeScript, JavaScript, React, Node.js, REST APIs, and SQL, breaking down technical topics into clear, practical lessons and reviewing code for security and mobile usability.",
    certLink: null,
  },
  {
    id: 7,
    title: "Full-Stack Web Developer",
    provider: "Mapendano Voyages",
    year: "2024",
    description:
      "Built booking, customer, and internal operations web apps using TypeScript, Next.js/React, Node.js, and Postgres, integrating payment and partner APIs with reliable webhooks, retries, and RBAC security.",
    certLink: null,
  },
  {
    id: 8,
    title: "Full-Stack Web Developer",
    provider: "TechCorp Inc. (Remote)",
    year: "2023 – 2024",
    description:
      "Developed transactional web apps using TypeScript, React, Node.js, and SQL, adding automated health checks and Shopify webhook retry handlers while working directly with the founder.",
    certLink: null,
  },
  {
    id: 9,
    title: "Full-Stack Engineer Intern",
    provider: "Iremehub",
    year: "2022 – 2023",
    description:
      "Created responsive UIs and REST API endpoints with TypeScript, React, Node.js, and SQL, assisting with schema updates, auth flows, and bug fixes across staging and production.",
    certLink: null,
  },
];
export default function Experience() {
  const [activeTab, setActiveTab] = useState("education");
  const [showAll, setShowAll] = useState(false);
  const timelineRef = useRef(null);

  const allItems = activeTab === "education" ? EDUCATION_ITEMS : EXPERIENCE_ITEMS;
  const items = showAll ? allItems : allItems.slice(0, 2);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 55%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);
  const dotTop = useTransform(smoothProgress, [0, 1], ["2%", "95%"]);

  return (
    <section
      id="experience"
      className="w-full bg-[#161f2c]/85 backdrop-blur-[1px] text-white py-24 px-5 sm:px-10 font-['Poppins',sans-serif] relative overflow-hidden"
    >
      <div className="max-w-[1140px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-11"
        >
          <p className="text-xs tracking-[3.5px] uppercase text-slate-300 mb-2 inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#2c7cf6]" />
            CAREER &amp; CREDENTIALS
          </p>
          <h2 className="font-['Unbounded','Poppins',sans-serif] text-3xl sm:text-[42px] font-extrabold leading-[1.12] tracking-tight">
            <span className="block text-[#2c7cf6]">My Work</span>
            <span className="block text-white">Experience</span>
          </h2>
        </motion.div>

        <div className="flex justify-center mb-20">
          <div
            role="tablist"
            aria-label="Experience or education"
            className="inline-flex items-center bg-[#111827] p-1.5 rounded-full border border-slate-800/70"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "experience"}
              onClick={() => { setActiveTab("experience"); setShowAll(false); }}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === "experience" ? "bg-[#2c7cf6] text-[#0b111a]" : "text-slate-300 hover:text-white"
              }`}
            >
              <span>Experience</span>
              <Briefcase className="w-4 h-4" />
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "education"}
              onClick={() => { setActiveTab("education"); setShowAll(false); }}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === "education" ? "bg-[#2c7cf6] text-[#0b111a]" : "text-slate-300 hover:text-white"
              }`}
            >
              <span>Education</span>
              <GraduationCap className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div ref={timelineRef} role="tabpanel" className="relative">
          <div aria-hidden="true" className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-slate-800">
            <motion.div style={{ scaleY: lineScaleY, transformOrigin: "top" }} className="w-full h-full bg-[#2c7cf6]" />
            <motion.span
              style={{ top: dotTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#2c7cf6] border-2 border-white/85 shadow-[0_0_8px_rgba(44,124,246,0.35)] z-20 pointer-events-none flex items-center justify-center"
            >
              <span className="w-2 h-2 rounded-full bg-white" />
            </motion.span>
          </div>

          <div aria-hidden="true" className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-slate-800">
            <motion.div style={{ scaleY: lineScaleY, transformOrigin: "top" }} className="w-full h-full bg-[#2c7cf6]" />
            <motion.span
              style={{ top: dotTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#2c7cf6] border border-white/85 shadow-[0_0_6px_rgba(44,124,246,0.35)] z-20 pointer-events-none"
            />
          </div>

          <div className="flex flex-col gap-20 md:gap-24">
            {items.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="relative pl-12 md:pl-0 grid grid-cols-1 md:grid-cols-[1fr_140px_1fr] items-start gap-4 md:gap-8"
              >
                <div className="md:pr-6">
                  <h3 className="font-['Unbounded','Poppins',sans-serif] text-2xl sm:text-[26px] font-extrabold text-white leading-[1.22] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[#2c7cf6] text-base font-medium">{item.provider}</p>
                </div>

                <div className="md:flex md:justify-start md:pt-1">
                  <span className="font-['Unbounded','Poppins',sans-serif] text-2xl sm:text-[26px] font-extrabold text-white tracking-tight">
                    {item.year}
                  </span>
                </div>

                <div className="md:pl-10">
                  <p className="text-slate-300 text-[15px] leading-[1.72]">
                    {item.description}
                    {item.certLink && (
                      <>
                        {" "}
                        <a
                          href={item.certLink}
                          target={item.certLink.startsWith("#") ? undefined : "_blank"}
                          rel={item.certLink.startsWith("#") ? undefined : "noopener noreferrer"}
                          className="inline-flex items-center gap-1 text-[#2c7cf6] hover:text-[#60a5fa] font-medium hover:underline underline-offset-4 transition-colors"
                        >
                          Click here <ExternalLink className="w-3.5 h-3.5" />
                        </a>{" "}
                        to view the certificate
                        {item.confirmLink && (
                          <>
                            {" "}or{" "}
                            <a
                              href={item.confirmLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#2c7cf6] hover:text-[#60a5fa] font-medium hover:underline underline-offset-4 transition-colors"
                            >
                              confirmation letter <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </>
                        )}
                      </>
                    )}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="text-center mt-20">
          <motion.button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-lg font-semibold text-sm tracking-wide text-[#0b111a] bg-[#2c7cf6] hover:bg-[#3b82f6] transition-colors duration-200"
          >
            <span>{showAll ? "Show Less" : `View All ${activeTab === "education" ? "Credentials" : "Experience"}`}</span>
            {showAll ? <ChevronUp className="w-4 h-4" /> : <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
          </motion.button>
        </div>
      </div>
    </section>
  );
}

