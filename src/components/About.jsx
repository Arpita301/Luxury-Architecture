"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

/* =========================================================
   CONFIGURATION
========================================================= */

const EASE = [0.22, 1, 0.36, 1];

const COLORS = {
  background: "#EEEAE1",
  text: "#24211C",
  gold: "#A18450",
  muted: "#716B61",
};

/* ---------------------------------------------------------
   EXPERTISE CARDS
   Swap each `image` for its own photo when you have them.
   (All three point at your existing image for now, framed
   differently with `position`, so the section works today.)
--------------------------------------------------------- */
const EXPERTISE = [
  {
    number: "01",
    title: "Architecture",
    tag: "Form · Structure · Light",
    description:
      "Thoughtfully designed structures that sit quietly in their setting and age with grace.",
    image: "/images/about-interior.png",
    position: "20% 50%",
  },
  {
    number: "02",
    title: "Interior Design",
    tag: "Material · Texture · Detail",
    description:
      "Spaces with character and purpose, composed down to the last finish and fixture.",
    image: "/images/about-interior.png",
    position: "50% 50%",
  },
  {
    number: "03",
    title: "Spatial Experience",
    tag: "Flow · Atmosphere · Living",
    description:
      "A refined way of living, where every room moves with the people inside it.",
    image: "/images/about-interior.png",
    position: "85% 50%",
  },
];

/* =========================================================
   INK BLEED INSPIRED WORD ANIMATION
========================================================= */

function InkWord({ word, progress, start, end }) {
  const reducedMotion = useReducedMotion();

  const opacity = useTransform(progress, [start, end], [0.75, 1]);
  const blur = useTransform(progress, [start, end], ["blur(1px)", "blur(0px)"]);
  const y = useTransform(progress, [start, end], [12, 0]);

  return (
    <motion.span
      className="inline-block mr-[0.22em]"
      style={{
        opacity: reducedMotion ? 1 : opacity,
        filter: reducedMotion ? "none" : blur,
        y: reducedMotion ? 0 : y,
      }}
    >
      {word}
    </motion.span>
  );
}

function InkBleedText({ text, progress, className = "" }) {
  const words = text.split(" ");

  return (
    <span className={`block ${className}`}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(start + 1 / words.length, 1);

        return (
          <InkWord
            key={`${word}-${index}`}
            word={word}
            progress={progress}
            start={start}
            end={end}
          />
        );
      })}
    </span>
  );
}

/* =========================================================
   FADE UP ANIMATION
========================================================= */

function Reveal({ children, delay = 0, className = "" }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reducedMotion ? 0 : 1,
        delay: reducedMotion ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   ANIMATED GOLD LINE
========================================================= */

function GoldLine({ className = "" }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.span
      className={`block h-px origin-left bg-[#A18450] ${className}`}
      initial={reducedMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0 : 1.2, ease: EASE }}
    />
  );
}

/* =========================================================
   MAGNETIC BUTTON
========================================================= */

function MagneticButton() {
  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 18, mass: 0.5 });

  const handleMouseMove = (event) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.15);
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href="#projects"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="group relative inline-flex items-center justify-between gap-10 overflow-hidden border border-[#A18450] px-7 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A18450]"
    >
      <span className="absolute inset-0 origin-left scale-x-0 bg-[#24211C] transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />

      <span className="relative z-10 text-[10px] font-medium uppercase tracking-[0.2em] text-[#24211C] transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">
        Discover Our Work
      </span>

      <ArrowUpRight
        size={17}
        strokeWidth={1.3}
        className="relative z-10 text-[#A18450] transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
      />
    </motion.a>
  );
}

/* =========================================================
   EXPAND IMAGE CARDS
   Desktop: horizontal accordion, hovered card grows wide.
   Mobile : vertical stack, tapped card grows tall.
========================================================= */

function ExpandCards() {
  const [active, setActive] = useState(0);

  return (
    <div
      className="flex flex-col gap-3 lg:h-[560px] lg:flex-row lg:gap-4"
      onMouseLeave={() => {}}
    >
      {EXPERTISE.map((item, index) => {
        const isActive = active === index;

        return (
          <div
            key={item.number}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            aria-label={`${item.title}: ${item.description}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(index);
              }
            }}
            className={`group relative cursor-pointer overflow-hidden bg-[#24211C] outline-none transition-[flex,height] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A18450] motion-reduce:transition-none ${
              isActive
                ? "h-[26rem] lg:h-auto lg:flex-[4_1_0%]"
                : "h-[5.5rem] lg:h-auto lg:flex-[1_1_0%]"
            }`}
          >
            {/* Image */}
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={75}
              style={{ objectPosition: item.position }}
              className={`object-cover transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isActive
                  ? "scale-100 opacity-100 saturate-100"
                  : "scale-110 opacity-60 saturate-50"
              }`}
            />

            {/* Readability gradient */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t transition-opacity duration-700 ${
                isActive
                  ? "from-black/80 via-black/20 to-black/10 opacity-100"
                  : "from-black/70 via-black/40 to-black/40 opacity-100"
              }`}
            />

            {/* Gold frame on active */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-3 border border-[#A18450]/70 transition-opacity duration-700 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Number */}
            <span className="absolute left-5 top-4 font-serif text-sm italic text-[#d9bf86] lg:left-7 lg:top-7 lg:text-lg">
              {item.number}
            </span>

            {/* Arrow (active only) */}
            <span
              aria-hidden="true"
              className={`absolute right-5 top-4 flex h-9 w-9 items-center justify-center border border-white/40 text-white transition-all duration-700 lg:right-7 lg:top-7 ${
                isActive
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-2 opacity-0"
              }`}
            >
              <ArrowUpRight size={16} strokeWidth={1.3} />
            </span>

            {/* Collapsed vertical label (desktop only) */}
            <span
              aria-hidden="true"
              className={`absolute bottom-7 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap font-serif text-2xl text-white transition-opacity duration-500 [writing-mode:vertical-rl] lg:block ${
                isActive ? "opacity-0" : "opacity-100 delay-300"
              }`}
            >
              {item.title}
            </span>

            {/* Content */}
            <div
              className={`absolute inset-x-5 bottom-4 text-white transition-opacity duration-500 lg:inset-x-8 lg:bottom-8 ${
                isActive ? "lg:opacity-100 lg:delay-300" : "lg:opacity-0"
              }`}
            >
              <h3 className="font-serif text-2xl leading-none lg:text-[2.6rem]">
                {item.title}
              </h3>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <span className="mt-5 block text-[10px] uppercase tracking-[0.26em] text-[#d9bf86]">
                    {item.tag}
                  </span>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   MAIN ABOUT COMPONENT
========================================================= */

export default function About() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const imageRef = useRef(null);

  const reducedMotion = useReducedMotion();

  /* Scroll-controlled heading */

  const { scrollYProgress: headingProgress } = useScroll({
    target: headingRef,
    offset: ["start 95%", "start 40%"],
  });

  const firstTextProgress = useTransform(headingProgress, [0, 0.5], [0, 1]);
  const secondTextProgress = useTransform(headingProgress, [0.35, 1], [0, 1]);

  /* Scroll-controlled image */

  const { scrollYProgress: imageProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(imageProgress, [0, 1], ["-5%", "5%"]);
  const imageScale = useTransform(imageProgress, [0, 0.5, 1], [1.2, 1.08, 1.15]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden scroll-mt-24 px-6 py-24 sm:px-10 lg:px-[5%] lg:py-32 xl:py-40"
      style={{ backgroundColor: COLORS.background, color: COLORS.text }}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:grid grid-cols-4 px-[5%] opacity-[0.07]"
      >
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="border-l border-[#A18450]" />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1600px]">
        {/* ===============================================
            SECTION TOP LABEL
        =============================================== */}

        <div className="mb-14 flex items-center justify-between gap-5 lg:mb-24">
          <Reveal>
            <div className="flex items-center gap-4">
              <GoldLine className="w-10 lg:w-16" />
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#A18450] lg:text-xs">
                Our Philosophy
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <span className="hidden text-[10px] uppercase tracking-[0.3em] text-[#A18450] sm:block">
              The Art of Exceptional Living
            </span>
          </Reveal>
        </div>

        {/* ===============================================
            MAIN EDITORIAL GRID
        =============================================== */}

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
          {/* LEFT SIDE — CONTENT */}

          <div className="relative z-10">
            <h2
              ref={headingRef}
              className="font-serif font-normal text-[clamp(2.8rem,5vw,6rem)] leading-[1.06] tracking-[-0.045em]"
            >
              <InkBleedText text="We don't just" progress={firstTextProgress} />
              <InkBleedText text="design spaces." progress={firstTextProgress} />

              <span className="mt-3 block italic text-[#A18450]">
                <InkBleedText text="We shape the" progress={secondTextProgress} />
                <InkBleedText text="way you live." progress={secondTextProgress} />
              </span>
            </h2>

            <Reveal className="mt-10 lg:mt-12">
              <GoldLine className="w-20" />
            </Reveal>

            <div className="mt-8 max-w-[490px] space-y-5 text-[15px] leading-[1.9] text-[#716B61] lg:text-base">
              <Reveal delay={0.1}>
                <p>
                  At CASA VÉRA, architecture is more than structure. It is a
                  dialogue between space, light, material and human experience.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <p>
                  We create timeless environments that reflect individuality,
                  sophistication and the art of exceptional living. Every detail
                  is intentional. Every space tells a story.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="mt-10">
              <MagneticButton />
            </Reveal>
          </div>

          {/* RIGHT SIDE — ARCHITECTURAL IMAGE */}

          <div ref={imageRef} className="relative">
            {/* Decorative outline */}
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? false : { opacity: 0, x: -20, y: -20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 1.3,
                delay: 0.3,
                ease: EASE,
              }}
              className="absolute -right-3 -top-3 bottom-10 left-3 border border-[#A18450]/50 lg:-right-5 lg:-top-5"
            />

            <motion.div
              initial={reducedMotion ? false : { opacity: 0.6, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: reducedMotion ? 0 : 1.4, ease: EASE }}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#C9BDA9]"
            >
              {/* Scroll parallax and zoom */}
              <motion.div
                style={{
                  y: reducedMotion ? 0 : imageY,
                  scale: reducedMotion ? 1 : imageScale,
                }}
                className="absolute inset-0"
              >
                <Image
                  src="/images/about-interior.png"
                  alt="Luxury architectural interior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  quality={75}
                  loading="eager"
                  className="object-cover"
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reducedMotion ? 0 : 1,
                  delay: reducedMotion ? 0 : 0.8,
                }}
                className="absolute bottom-6 left-6 text-white lg:bottom-8 lg:left-8"
              >
                <span className="text-[10px] uppercase tracking-[0.3em]">
                  Designed With Intention
                </span>
              </motion.div>
            </motion.div>

            <Reveal
              delay={0.3}
              className="mt-6 flex items-center justify-between gap-3"
            >
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#716B61]">
                The Art of Timeless Spaces
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#A18450]">
                CASA VÉRA
              </span>
            </Reveal>
          </div>
        </div>

        {/* ===============================================
            EXPERTISE — EXPAND IMAGE CARDS
        =============================================== */}

        <div className="mt-24 lg:mt-36">
          <div className="mb-8 flex items-end justify-between gap-6 lg:mb-12">
            <Reveal>
              <h3 className="font-serif text-[clamp(2rem,3.6vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.03em]">
                What we <span className="italic text-[#A18450]">do best</span>
              </h3>
            </Reveal>

            <Reveal delay={0.15} className="hidden sm:block">
              <p className="max-w-[260px] text-right text-sm leading-relaxed text-[#716B61]">
                Hover a panel to explore each discipline.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <ExpandCards />
          </Reveal>
        </div>
      </div>
    </section>
  );
}