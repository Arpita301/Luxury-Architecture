
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const LOGO = "/images/logo.png";
const MENU_BG = "/images/forest-retreat.png";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Interiors", href: "#interiors" },
];

export default function Navbar() {
  const navbarRef = useRef(null);
  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const reduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // ================= SCROLL BEHAVIOR =================

  useEffect(() => {
    const handleScroll = () => {
      const about = document.getElementById("about");

      if (!about || !navbarRef.current) return;

      setScrolled(
        about.getBoundingClientRect().top <=
          navbarRef.current.getBoundingClientRect().height
      );
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);
    window.addEventListener("load", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("load", handleScroll);
    };
  }, []);

  // ================= MOBILE SCROLL LOCK =================

  useEffect(() => {
    if (!menuOpen) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtml = html.style.overflow;
    const previousBody = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }

      if (e.key === "Tab") {
        const elements = [
          menuButtonRef.current,
          ...(mobileMenuRef.current?.querySelectorAll(
            "a[href], button:not([disabled])"
          ) || []),
        ].filter(Boolean);

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      html.style.overflow = previousHtml;
      body.style.overflow = previousBody;

      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      {/* ================= DESKTOP NAVBAR ================= */}

      <header
        ref={navbarRef}
        className={`fixed inset-x-0 top-0 z-[9999]
          transition-all duration-700
          ${
            scrolled
              ? "lg:border-b lg:border-line lg:bg-background/90 lg:backdrop-blur-xl"
              : "lg:bg-transparent"
          }`}
      >
        <nav
          aria-label="Desktop navigation"
          className="mx-auto hidden h-[100px]
          max-w-[1600px] grid-cols-[1fr_auto_1fr]
          items-center px-10 lg:grid xl:px-16"
        >
          {/* Desktop Logo */}

          <a
            href="#home"
            aria-label="Home"
            className="group inline-flex w-fit"
          >
            <div className="relative h-[85px] w-[160px]">
              <Image
                src={LOGO}
                alt="Golden Forest Retreat"
                fill
                priority
                sizes="160px"
                className="object-contain object-left
                transition-transform duration-500
                group-hover:scale-105"
              />
            </div>
          </a>

          {/* Desktop Navigation Links */}

          <ul className="flex items-center gap-6 xl:gap-10">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="group relative whitespace-nowrap
                  text-sm font-medium text-white/80
                  transition-colors duration-300 hover:text-gold"
                >
                  {link.name}

                  <span
                    className="absolute -bottom-2 left-0
                    h-px w-0 bg-gold transition-all
                    duration-300 group-hover:w-full"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}

          <div className="flex justify-end">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3
              whitespace-nowrap border border-gold/60
              px-6 py-3 text-sm text-gold
              transition-all duration-300
              hover:bg-gold hover:text-black"
            >
              Get in Touch

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1"
              />
            </a>
          </div>
        </nav>

        {/* ================= FLOATING MOBILE NAVBAR ================= */}

        <div
          className="px-3 sm:px-5 lg:hidden"
          style={{
            paddingTop: "max(12px, env(safe-area-inset-top))",
          }}
        >
          <motion.nav
            aria-label="Mobile navigation controls"
            initial={reduced ? false : { y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className={`relative flex h-[76px] items-center
              justify-between rounded-[22px] border
              px-4 sm:h-[86px] sm:px-6
              transition-all duration-500
              ${
                menuOpen
                  ? "border-[#c5a36a]/20 bg-[#10130f]/95"
                  : scrolled
                    ? "border-white/10 bg-[#10130f]/90 backdrop-blur-2xl shadow-2xl"
                    : "border-white/15 bg-black/20 backdrop-blur-xl"
              }`}
          >
            {/* Mobile Logo */}

            <a
              href="#home"
              onClick={closeMenu}
              aria-label="Home"
              tabIndex={menuOpen ? -1 : 0}
              className="relative block shrink-0"
            >
              <div
                className="relative h-[65px] w-[135px]
                sm:h-[75px] sm:w-[155px]"
              >
                <Image
                  src={LOGO}
                  alt="Golden Forest Retreat"
                  fill
                  priority
                  sizes="(max-width: 640px) 135px, 155px"
                  className="object-contain object-left"
                />
              </div>
            </a>

            {/* Custom Animated Hamburger */}

            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="text-[9px] font-medium
                tracking-[0.25em] text-white/60"
              >
                {menuOpen ? "CLOSE" : "MENU"}
              </span>

              <motion.button
                ref={menuButtonRef}
                type="button"
                whileTap={reduced ? undefined : { scale: 0.9 }}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={`relative flex h-12 w-12
                  items-center justify-center rounded-full
                  border transition-colors duration-500
                  ${
                    menuOpen
                      ? "border-[#c5a36a] bg-[#c5a36a]"
                      : "border-[#c5a36a]/50 bg-black/10"
                  }`}
              >
                <motion.span
                  className={`absolute h-px w-[22px]
                    ${
                      menuOpen
                        ? "bg-[#10130f]"
                        : "bg-[#d5b779]"
                    }`}
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 0 : -4,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.4,
                    ease: EASE,
                  }}
                />

                <motion.span
                  className={`absolute h-px
                    ${
                      menuOpen
                        ? "bg-[#10130f]"
                        : "bg-[#d5b779]"
                    }`}
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? 0 : 4,
                    width: menuOpen ? 22 : 15,
                    x: menuOpen ? 0 : 3.5,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.4,
                    ease: EASE,
                  }}
                />
              </motion.button>
            </div>
          </motion.nav>
        </div>
      </header>

      {/* ================= CINEMATIC MOBILE MENU ================= */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={mobileMenuRef}
            id="mobile-menu"
            role="region"
            aria-label="Mobile site navigation"
            data-lenis-prevent
            initial={
              reduced
                ? false
                : {
                    clipPath: "inset(0% 0% 100% 0%)",
                    opacity: 0,
                  }
            }
            animate={{
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
            }}
            exit={{
              clipPath: "inset(0% 0% 100% 0%)",
              opacity: 0,
            }}
            transition={{
              duration: reduced ? 0 : 0.7,
              ease: EASE,
            }}
            className="fixed inset-0 z-[9998]
            h-[100dvh] overflow-y-auto overscroll-contain
            bg-[#10130f] lg:hidden"
          >
            {/* Cinematic Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
              inset-0 overflow-hidden"
            >
              <motion.div
                initial={reduced ? false : { scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, ease: EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={MENU_BG}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover object-center opacity-25"
                />
              </motion.div>

              <div
                className="absolute inset-0
                bg-gradient-to-b from-[#10130f]
                via-[#10130f]/85 to-[#10130f]/95"
              />

              {/* Soft Golden Glow */}

              <div
                className="absolute -right-32 top-1/3
                h-[350px] w-[350px] rounded-full
                bg-[#c5a36a]/10 blur-[120px]"
              />

              {/* Decorative Vertical Line */}

              <div
                className="absolute bottom-0 right-8 top-0
                w-px bg-gradient-to-b
                from-transparent via-[#c5a36a]/15
                to-transparent"
              />
            </div>

            {/* ================= MENU CONTENT ================= */}

            <div
              className="relative z-10 mx-auto flex
              min-h-full max-w-[600px] flex-col
              px-7 sm:px-12"
              style={{
                paddingTop:
                  "calc(max(12px, env(safe-area-inset-top)) + 100px)",
                paddingBottom:
                  "max(24px, env(safe-area-inset-bottom))",
              }}
            >
              {/* Small Editorial Label */}

              <motion.div
                initial={reduced ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.6,
                  delay: reduced ? 0 : 0.2,
                  ease: EASE,
                }}
                className="mb-6 flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[#c5a36a]" />

                <span
                  className="text-[10px] uppercase
                  tracking-[0.35em] text-[#c5a36a]"
                >
                  Explore
                </span>
              </motion.div>

              {/* ================= ANIMATED LINKS ================= */}

              <nav aria-label="Mobile menu links">
                <ul className="border-t border-white/10">
                  {links.map((link, i) => (
                    <motion.li
                      key={link.name}
                      initial={
                        reduced
                          ? false
                          : { opacity: 0, y: 30 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduced ? 0 : 0.7,
                        delay: reduced ? 0 : 0.2 + i * 0.08,
                        ease: EASE,
                      }}
                      className="group relative
                      overflow-hidden border-b border-white/10"
                    >
                      {/* Link Hover Background */}

                      <div
                        className="pointer-events-none absolute
                        inset-0 -translate-x-full
                        bg-gradient-to-r from-[#c5a36a]/10
                        to-transparent transition-transform
                        duration-500 group-hover:translate-x-0"
                      />

                      <a
                        href={link.href}
                        onClick={closeMenu}
                        className="relative flex items-center
                        justify-between gap-4 py-4
                        sm:py-5"
                      >
                        <div className="flex items-center gap-4">
                          {/* Number */}

                          <span
                            className="self-start pt-2
                            text-[10px] tracking-widest
                            text-[#c5a36a]/80"
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>

                          {/* Editorial Typography */}

                          <span
                            className="font-serif
                            text-[clamp(36px,10vw,60px)]
                            font-normal leading-[1.05]
                            tracking-[-0.04em]
                            text-[#f1eee6]
                            transition-all duration-500
                            group-hover:translate-x-2
                            group-hover:text-[#c5a36a]"
                          >
                            {link.name}
                          </span>
                        </div>

                        {/* Circular Arrow */}

                        <span
                          className="flex h-9 w-9 shrink-0
                          items-center justify-center
                          rounded-full border
                          border-[#c5a36a]/30
                          text-[#c5a36a]
                          transition-all duration-500
                          group-hover:border-[#c5a36a]
                          group-hover:bg-[#c5a36a]
                          group-hover:text-black"
                        >
                          <ArrowUpRight
                            size={18}
                            strokeWidth={1.3}
                          />
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* ================= MOBILE CTA ================= */}

              <motion.div
                initial={
                  reduced
                    ? false
                    : { opacity: 0, y: 25 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : 0.65,
                  ease: EASE,
                }}
                className="mt-auto pt-10"
              >
                <p
                  className="mb-4 text-[9px] uppercase
                  leading-relaxed tracking-[0.22em]
                  text-[#c5a36a]/80"
                >
                  Let&apos;s create something beautiful
                </p>

                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="group relative flex w-full
                  items-center justify-between
                  overflow-hidden rounded-md
                  bg-[#c5a36a] px-6 py-5
                  text-[#10130f]"
                >
                  {/* Shimmer Effect */}

                  <span
                    className="pointer-events-none absolute
                    inset-0 -translate-x-full
                    bg-gradient-to-r from-transparent
                    via-white/25 to-transparent
                    transition-transform duration-700
                    group-hover:translate-x-full"
                  />

                  <span className="relative text-sm font-semibold">
                    Get in Touch
                  </span>

                  <ArrowUpRight
                    size={21}
                    strokeWidth={1.5}
                    className="relative transition-transform
                    duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1"
                  />
                </a>

                {/* Bottom Caption */}

                <div
                  className="mt-6 flex items-center
                  justify-center gap-2"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full
                    bg-[#c5a36a]"
                  />

                  <p
                    className="text-[10px]
                    tracking-wide text-white/40"
                  >
                    Studio visits by appointment.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
