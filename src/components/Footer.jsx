"use client";

import { ArrowUpRight, ArrowUp } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const explore = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Interiors", href: "#interiors" },
  { name: "Contact", href: "#contact" },
];

const expertise = ["Architectural Design", "Interior Design", "Space Planning", "Project Management"];

// Add real URLs. Entries with an empty href are hidden.
const socials = [
  { name: "Instagram", href: "" },
  { name: "LinkedIn", href: "" },
  { name: "Email", href: "" },
].filter((s) => s.href);

function Heading({ children }) {
  return <h3 className="mb-6 font-sans text-xs font-medium tracking-[0.2em] text-gold uppercase">{children}</h3>;
}

const linkClass = "text-sm text-muted transition-colors duration-300 hover:text-gold";

export default function Footer() {
  const reduced = useReducedMotion();

  const backToTop = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative z-20 bg-background text-foreground">
      {/* Call to action */}
      <motion.div
        className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 lg:px-16 lg:py-32"
        initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE }}
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-light leading-[1.05] tracking-[-0.03em]">
            Great design begins
            <span className="block italic text-gold">with a conversation.</span>
          </h2>
          <div className="max-w-sm">
            <p className="mb-8 text-sm leading-relaxed text-muted">
              Tell us about your project. We will help you shape it into a space that lasts.
            </p>
            <a href="#contact" className="btn btn-outline group w-fit gap-8">
              Start a project
              <ArrowUpRight
                size={18}
                strokeWidth={1.4}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Columns */}
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
        <div className="grid gap-12 border-t border-line py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-16">
          <div>
            <a href="#home" className="inline-flex flex-col">
              <span className="font-serif text-3xl tracking-[0.12em]">CASA VÉRA</span>
              <span className="mt-1 text-[9px] tracking-[0.25em] text-gold">ARCHITECTURE &amp; INTERIORS</span>
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              A design studio creating meaningful spaces through considered architecture, refined interiors and
              lasting craftsmanship.
            </p>
          </div>

          <nav aria-label="Explore">
            <Heading>Explore</Heading>
            <ul className="space-y-3">
              {explore.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className={linkClass}>
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Heading>Expertise</Heading>
            <ul className="space-y-3">
              {expertise.map((s) => (
                <li key={s}>
                  <a href="#services" className={linkClass}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Heading>Contact</Heading>
            <p className="text-sm leading-relaxed text-muted">Have a project in mind? We would love to hear from you.</p>
            <a href="#contact" className="group mt-5 inline-flex items-center gap-3 border-b border-gold/50 pb-1.5 text-sm text-gold">
              Contact the studio
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-5">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-line py-7 sm:flex-row">
          <p className="text-xs text-muted">© {new Date().getFullYear()} CASA VÉRA. All rights reserved.</p>
          <button type="button" onClick={backToTop} className="group flex items-center gap-3 text-xs text-gold">
            Back to top
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 transition-colors duration-300 group-hover:bg-gold group-hover:text-background">
              <ArrowUp size={16} strokeWidth={1.4} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}