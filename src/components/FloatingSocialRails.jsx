import React from "react";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/ndayiringiye",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ndayiringiye-david-2aa403326/",
    icon: Linkedin,
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: Twitter,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: Instagram,
  },
];

export default function FloatingSocialRails() {
  return (
    <>
      {/* Left Fixed Social Icons Rail */}
      <aside
        aria-label="Social media links"
        className="hidden lg:flex fixed bottom-0 left-7 xl:left-10 z-40 flex-col items-center gap-5 text-slate-400"
      >
        <ul className="flex flex-col items-center gap-5">
          {SOCIAL_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="block p-1.5 text-slate-400 hover:text-[#2c7cf6] hover:-translate-y-1 transition-all duration-200"
                >
                  <Icon className="w-[19px] h-[19px]" />
                </a>
              </li>
            );
          })}
        </ul>
        <span
          aria-hidden="true"
          className="w-[1.5px] h-24 bg-gradient-to-b from-[#2c7cf6]/80 to-slate-700/40"
        />
      </aside>

      {/* Right Fixed Vertical Email Rail */}
      <aside
        aria-label="Email contact link"
        className="hidden lg:flex fixed bottom-0 right-7 xl:right-10 z-40 flex-col items-center gap-5 text-slate-400"
      >
        <a
          href="mailto:ndayiringiyedavid394@gmail.com"
          style={{ writingMode: "vertical-rl" }}
          className="font-mono text-xs tracking-[0.14em] text-slate-400 hover:text-[#2c7cf6] hover:-translate-y-1 transition-all duration-200 py-1"
        >
          ndayiringiyedavid394@gmail.com
        </a>
        <span
          aria-hidden="true"
          className="w-[1.5px] h-24 bg-gradient-to-b from-[#2c7cf6]/80 to-slate-700/40"
        />
      </aside>
    </>
  );
}

