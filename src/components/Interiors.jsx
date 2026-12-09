"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

/* =========================================================
   CONFIGURATION
========================================================= */

const EASE = [0.22, 1, 0.36, 1];

const interiors = [
  {
    id: "01",
    title: "Living Spaces",
    subtitle: "Comfort meets sophistication.",
    image: "/images/coast-villa.jpg",
    description:
      "Beautifully balanced living spaces with natural textures, refined materials and a warm, welcoming atmosphere.",
  },
  {
    id: "02",
    title: "Bedrooms",
    subtitle: "A sanctuary of calm.",
    image: "/images/forest-retreat.jpg",
    description:
      "Personal retreats designed around comfort, soft lighting and understated elegance.",
  },
  {
    id: "03",
    title: "Dining Spaces",
    subtitle: "Designed for togetherness.",
    image: "/images/olive-residence.jpg",
    description:
      "Thoughtfully designed spaces that bring people together and make everyday moments memorable.",
  },
  {
    id: "04",
    title: "Luxury Kitchens",
    subtitle: "Beauty in functionality.",
    image: "/images/valley-house.jpg",
    description:
      "A seamless combination of intelligent layouts, premium finishes and contemporary craftsmanship.",
  },
];

/* =========================================================
   SMALL HELPERS
========================================================= */

function Reveal({ children, delay = 0, className = "" }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduced ? 0 : 1.1,
        delay: reduced ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/* Shortest circular distance of slide `index` from the active one */
function offsetFrom(index, active, total) {
  let d = index - active;
  if (d > total / 2) d -= total;
  if (d < -total / 2) d += total;
  return d;
}

/* =========================================================
   MAIN INTERIORS COMPONENT
   3D focus carousel: centre slide is sharp and large, its
   neighbours angle away, dim and blur. Swipe, drag, click a
   side slide, use arrows, or press ← → on the keyboard.
========================================================= */

export default function Interiors() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const total = interiors.length;
  const current = interiors[active];

  const next = () => setActive((p) => (p + 1) % total);
  const prev = () => setActive((p) => (p - 1 + total) % total);

  const handlePanEnd = (_, info) => {
    if (info.offset.x < -60 || info.velocity.x < -400) next();
    else if (info.offset.x > 60 || info.velocity.x > 400) prev();
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  return (
    <section
      id="interiors"
      className="relative z-20 scroll-mt-24 overflow-hidden bg-[#10100e] text-[#EEEAE1]"
    >
      {/* Soft gold glow behind the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-[#d4af60]/[0.07] blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-10 lg:px-16 lg:py-32">
        {/* ---------- Section heading ---------- */}
        <div className="mb-12 lg:mb-16">
          <Reveal>
            <div className="mb-7 flex items-center gap-5">
              <span className="text-xs uppercase tracking-[0.25em] text-[#d4af60]">
                Interiors
              </span>
              <span className="h-px w-20 bg-[#a58b60]" />
            </div>
          </Reveal>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal delay={0.1}>
                <h2 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-none tracking-[-0.05em]">
                  The Art of{" "}
                  <span className="italic text-[#d4af60]">Living.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-5 font-serif text-2xl italic text-[#b9a78b] md:text-3xl">
                  Spaces that feel as beautiful as they look.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="max-w-[360px]">
              <p className="text-sm leading-loose text-white/55">
                Thoughtfully curated interiors that reflect individuality,
                comfort and timeless sophistication. Every material, texture
                and detail tells a story.
              </p>
            </Reveal>
          </div>
        </div>

        {/* ---------- 3D focus stage ---------- */}
        <Reveal>
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Interior styles"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="relative h-[27rem] touch-pan-y select-none outline-none [perspective:1600px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#d4af60]/60 sm:h-[34rem] lg:h-[41rem]"
          >
            <motion.div
              onPanEnd={handlePanEnd}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              {interiors.map((item, index) => {
                const d = offsetFrom(index, active, total);
                const isCenter = d === 0;
                const isVisible = Math.abs(d) <= 1;

                return (
                  <div
                    key={item.id}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    style={{ zIndex: 10 - Math.abs(d) * 2 }}
                  >
                    <motion.div
                      role="button"
                      tabIndex={-1}
                      aria-label={
                        isCenter ? item.title : `Show ${item.title}`
                      }
                      aria-current={isCenter ? "true" : undefined}
                      onClick={() => !isCenter && setActive(index)}
                      animate={{
                        x: reduced
                          ? `${d * 72}%`
                          : `${Math.max(-2, Math.min(2, d)) * 72}%`,
                        scale: isCenter ? 1 : isVisible ? 0.78 : 0.6,
                        rotateY: reduced ? 0 : -Math.max(-2, Math.min(2, d)) * 24,
                        opacity: isCenter ? 1 : isVisible ? 0.5 : 0,
                        filter: isCenter ? "blur(0px)" : "blur(3px)",
                      }}
                      transition={{
                        duration: reduced ? 0 : 0.9,
                        ease: EASE,
                      }}
                      className={`relative aspect-[4/5] w-[70vw] max-w-[340px] overflow-hidden bg-[#1a1914] shadow-[0_40px_100px_rgba(0,0,0,0.6)] sm:max-w-[430px] lg:max-w-[510px] ${
                        isVisible
                          ? "pointer-events-auto"
                          : "pointer-events-none"
                      } ${isCenter ? "" : "cursor-pointer"}`}
                    >
                      {/* Image with slow zoom on the active slide */}
                      <motion.div
                        animate={{ scale: isCenter ? 1.04 : 1.18 }}
                        transition={{
                          duration: reduced ? 0 : 1.6,
                          ease: EASE,
                        }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 1024px) 70vw, 510px"
                          quality={75}
                          draggable={false}
                          className="object-cover"
                        />
                      </motion.div>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25" />

                      {/* Gold frame appears on the focused slide */}
                      <motion.span
                        aria-hidden="true"
                        animate={{ opacity: isCenter ? 1 : 0 }}
                        transition={{ duration: reduced ? 0 : 0.7 }}
                        className="pointer-events-none absolute inset-3 border border-[#d4af60]/60"
                      />

                      {/* Number */}
                      <span className="absolute left-6 top-6 font-serif text-2xl italic text-white/90 lg:text-3xl">
                        {item.id}
                      </span>

                      {/* Title + subtitle */}
                      <div className="absolute inset-x-0 bottom-0 p-6 lg:p-9">
                        <h3 className="font-serif text-3xl leading-tight text-white lg:text-[2.6rem]">
                          {item.title}
                        </h3>

                        <motion.div
                          animate={{
                            opacity: isCenter ? 1 : 0,
                            y: isCenter ? 0 : 14,
                          }}
                          transition={{
                            duration: reduced ? 0 : 0.6,
                            delay: isCenter && !reduced ? 0.25 : 0,
                            ease: EASE,
                          }}
                        >
                          <p className="mt-2 font-serif text-lg italic text-[#d4af60] lg:text-xl">
                            {item.subtitle}
                          </p>
                          <span className="mt-4 block h-px w-14 bg-[#d4af60]" />
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </Reveal>

        {/* ---------- Details and controls ---------- */}
        <div className="mt-10 flex flex-col gap-8 border-b border-white/10 pb-10 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-h-[6.5rem] max-w-[650px]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -10 }}
                transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
              >
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#d4af60]">
                  Designed Around You
                </span>
                <p className="mt-3 text-sm leading-loose text-white/60 md:text-base">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-6">
            <span className="font-serif text-xl text-[#d4af60]">
              {String(active + 1).padStart(2, "0")}
              <span className="mx-3 text-white/30">/</span>
              <span className="text-white/50">
                {String(total).padStart(2, "0")}
              </span>
            </span>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous interior"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-[#d4af60] hover:bg-[#d4af60] hover:text-black"
              >
                <ArrowLeft size={20} strokeWidth={1.3} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next interior"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-[#d4af60] hover:bg-[#d4af60] hover:text-black"
              >
                <ArrowRight size={20} strokeWidth={1.3} />
              </button>
            </div>
          </div>
        </div>

        {/* Progress bars */}
        <div className="mt-6 flex gap-3">
          {interiors.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${item.title}`}
              aria-current={active === index ? "true" : undefined}
              className="flex h-6 flex-1 items-center"
            >
              <span className="relative h-[2px] w-full overflow-hidden bg-white/15">
                <motion.span
                  className="absolute inset-0 origin-left bg-[#d4af60]"
                  animate={{ scaleX: active === index ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
                />
              </span>
            </button>
          ))}
        </div>

        {/* ---------- Closing content ---------- */}
        <Reveal className="mt-20 flex flex-col items-center text-center">
          <span className="mb-6 text-[10px] uppercase tracking-[0.35em] text-[#d4af60]">
            Timeless by Design
          </span>

          <h3 className="max-w-[800px] font-serif text-[clamp(2.5rem,4vw,4.5rem)] leading-tight tracking-tight">
            More than interiors.
            <br />
            <span className="italic text-[#d4af60]">A reflection of you.</span>
          </h3>

          <a
            href="#contact"
            className="group relative mt-9 inline-flex items-center gap-7 overflow-hidden border border-[#d4af60]/60 px-7 py-4 text-sm text-[#d4af60] transition-colors duration-500 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af60]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-[#d4af60] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
            />
            <span className="relative">Design Your Space</span>
            <ArrowUpRight
              size={19}
              className="relative transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}