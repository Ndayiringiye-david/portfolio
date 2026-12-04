import React from "react";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact Me", href: "#contact" },
  { label: "Services", href: "#services" },
];

const SOCIAL_ICONS = [
  { name: "Instagram", href: "https://instagram.com", icon: Instagram },
  { name: "GitHub", href: "https://github.com", icon: Github },
  { name: "Twitter", href: "https://twitter.com", icon: Twitter },
  { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
];

export default function Footer() {
  return (
    <footer className="relative w-full min-h-[540px] bg-[#050507] text-white overflow-hidden select-none">
      <img
        src="/images/profile.png"
        onError={(e) => {
          e.currentTarget.src = "/images/smartimage.png";
        }}
        alt="David Ndayiringiye"
        className="absolute inset-0 w-full h-full object-cover object-[center_20%] grayscale contrast-125 brightness-90 opacity-85 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,transparent_18%,rgba(5,5,7,0.88)_74%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#050507] via-black/35 to-black/40 pointer-events-none"
      />
      <div className="relative z-10 max-w-[1140px] mx-auto px-6 sm:px-12 py-16 sm:py-20 min-h-[540px] grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col justify-between h-full">
          <div>
            <a
              href="#home"
              aria-label="David home"
              className="inline-flex items-center select-none mb-10 group"
            >
              <span className="text-[#2c7cf6] text-3xl sm:text-4xl font-bold leading-none mr-1.5">&lsaquo;</span>
              <span className="font-['Poppins',sans-serif] text-3xl sm:text-4xl font-bold leading-none text-white group-hover:text-[#2c7cf6] transition-colors">
                David
              </span>
              <span className="text-[#2c7cf6] text-4xl sm:text-5xl font-light leading-none ml-2 -skew-x-6">/</span>
              <span className="text-[#2c7cf6] text-3xl sm:text-4xl font-bold leading-none ml-0.5">&rsaquo;</span>
            </a>

            <div className="flex items-center gap-7 mb-12">
              {SOCIAL_ICONS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="text-white hover:text-[#2c7cf6] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
          </div>

          <p className="font-['Poppins',sans-serif] text-sm sm:text-[15px] text-white/90 leading-[1.68] max-w-[360px]">
            I love engineering. I love the thrill of crafting scalable software and giving every product a story. This passion has taken me across full-stack systems and given me opportunities to build impactful solutions. Enter my world.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="w-full md:max-w-[380px] md:ml-auto">
          <ul className="flex flex-col">
            {FOOTER_LINKS.map((link, index) => (
              <li
                key={link.label}
                className={index !== FOOTER_LINKS.length - 1 ? "border-b border-white/30" : ""}
              >
                <a
                  href={link.href}
                  className="block py-4 text-right font-['Poppins',sans-serif] text-base sm:text-[17px] font-normal text-white hover:text-[#2c7cf6] hover:pr-2 transition-all duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}



