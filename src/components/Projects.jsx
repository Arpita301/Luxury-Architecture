
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* =========================================================
   PROJECT DATA
========================================================= */

const PROJECTS = [
  {
    id: 1,
    name: "The Valley House",
    category: "Architecture · Interiors · Residential",
    location: "Tuscany, Italy",
    year: "2025",
    image: "/images/valley-house.jpg",
    description:
      "A serene hillside residence that blends contemporary architecture with the natural landscape, creating a refined living experience.",
  },
  {
    id: 2,
    name: "The Coast Villa",
    category: "Residential · Interiors",
    location: "Amalfi Coast, Italy",
    year: "2025",
    image: "/images/coast-villa.jpg",
    description:
      "Inspired by the rhythm of the Mediterranean, this residence brings together soft textures, sculptural arches and timeless coastal elegance.",
  },
  {
    id: 3,
    name: "Olive Residence",
    category: "Residential · Architecture",
    location: "Mallorca, Spain",
    year: "2024",
    image: "/images/olive-residence.jpg",
    description:
      "An intimate architectural retreat shaped around nature, where natural stone, tranquil courtyards and olive trees create a sense of belonging.",
  },
  {
    id: 4,
    name: "The Forest Retreat",
    category: "Architecture · Interiors",
    location: "British Columbia, Canada",
    year: "2025",
    image: "/images/forest-retreat.jpg",
    description:
      "A contemporary sanctuary immersed in the forest, connecting refined interior spaces with the quiet beauty of the surrounding landscape.",
  },
];

const EASE = [0.22, 1, 0.36, 1];

export default function Projects() {
  const sectionRef = useRef(null);
  const featuredRef = useRef(null);
  const gridRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showDetails, setShowDetails] = useState(false);

  const reducedMotion = useReducedMotion();

  const activeProject = PROJECTS[activeIndex];

  /* =========================================================
     GSAP SCROLL ANIMATIONS
  ========================================================= */

  useGSAP(
    () => {
      if (reducedMotion) return;

      // Section heading reveal
      gsap.fromTo(
        ".project-heading-reveal",
        {
          y: 65,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Featured image cinematic reveal
      gsap.fromTo(
        featuredRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: featuredRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      // Featured image scroll parallax
      gsap.fromTo(
        ".featured-parallax",
        {
          yPercent: -5,
        },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: featuredRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        }
      );

      // Project details reveal
      gsap.fromTo(
        ".featured-project-details",
        {
          x: 35,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featuredRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Bottom project cards
      gsap.fromTo(
        ".project-card-reveal",
        {
          y: 70,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    {
      scope: sectionRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  /* =========================================================
     CAROUSEL CONTROLS
  ========================================================= */

  const nextProject = () => {
    setDirection(1);
    setShowDetails(false);

    setActiveIndex(
      (prev) => (prev + 1) % PROJECTS.length
    );
  };

  const prevProject = () => {
    setDirection(-1);
    setShowDetails(false);

    setActiveIndex(
      (prev) =>
        (prev - 1 + PROJECTS.length) % PROJECTS.length
    );
  };

  const selectProject = (index) => {
    if (index === activeIndex) return;

    setDirection(index > activeIndex ? 1 : -1);
    setShowDetails(false);
    setActiveIndex(index);
  };

  const scrollToProjects = () => {
    gridRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  /* =========================================================
     CAROUSEL ANIMATION VARIANTS
  ========================================================= */

  const imageVariants = {
    enter: (direction) => ({
      x: reducedMotion ? 0 : direction > 0 ? "12%" : "-12%",
      scale: reducedMotion ? 1 : 1.08,
      opacity: 0,
    }),

    center: {
      x: 0,
      scale: 1,
      opacity: 1,
    },

    exit: (direction) => ({
      x: reducedMotion ? 0 : direction > 0 ? "-12%" : "12%",
      opacity: 0,
    }),
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-20 w-full overflow-hidden bg-[#EEEAE1] text-[#181713] scroll-mt-24"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 lg:px-16 lg:py-32">

        {/* ================================================
            SECTION HEADER
        ================================================ */}

        <div className="mb-14 lg:mb-20">

          {/* Section number */}
          <div className="project-heading-reveal mb-6 flex items-center gap-5">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8c7651]">
              02 / Projects
            </span>

            <span className="h-px w-20 bg-[#a58b60]/70" />
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

            {/* Heading */}
            <div className="overflow-hidden">
              <h2 className="project-heading-reveal font-serif text-[clamp(3rem,6vw,6.5rem)] font-normal leading-[0.95] tracking-[-0.045em]">
                Selected Projects
              </h2>
            </div>

            <div className="project-heading-reveal flex flex-col gap-6 sm:flex-row sm:items-center">

              <p className="max-w-[330px] text-sm leading-relaxed text-[#686257] lg:text-[15px]">
                A curated collection of our architectural and
                interior projects, where thoughtful design
                meets timeless living.
              </p>

              <button
                type="button"
                onClick={scrollToProjects}
                className="group flex w-fit shrink-0 items-center gap-5 border border-[#a58b60] px-6 py-4 text-sm text-[#806a43] transition-all duration-500 hover:bg-[#806a43] hover:text-white"
              >
                View All Projects

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>

            </div>
          </div>
        </div>

        {/* ================================================
            FEATURED PROJECT
        ================================================ */}

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.9fr_1fr] lg:gap-14">

          {/* Featured image */}
          <div
            ref={featuredRef}
            className="group relative h-[420px] overflow-hidden bg-[#b7ad9c] md:h-[540px] lg:h-[580px]"
          >
            {/* Parallax wrapper */}
            <div className="featured-parallax absolute inset-[-7%]">

              <AnimatePresence
                initial={false}
                custom={direction}
              >
                <motion.div
                  key={activeProject.id}
                  custom={direction}
                  variants={imageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: reducedMotion ? 0 : 0.85,
                    ease: EASE,
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeProject.image}
                    alt={activeProject.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

            </div>

            {/* Dark gradient for controls */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

            {/* Image top label */}
            <div className="absolute left-6 top-6 border border-white/30 bg-black/10 px-4 py-2 backdrop-blur-md">
              <span className="text-[10px] uppercase tracking-[0.2em] text-white">
                CASA VÉRA — Portfolio
              </span>
            </div>

            {/* Bottom image controls */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between md:bottom-8 md:left-8 md:right-8">

              {/* Project counter */}
              <div className="flex items-center gap-4 text-white">
                <span className="font-serif text-2xl">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>

                <span className="text-white/50">/</span>

                <span className="font-serif text-lg text-white/70">
                  {String(PROJECTS.length).padStart(2, "0")}
                </span>

                <span className="hidden h-px w-10 bg-white/50 sm:block" />
              </div>

              {/* Navigation arrows */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevProject}
                  aria-label="Previous project"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  <ArrowLeft size={20} strokeWidth={1.3} />
                </button>

                <button
                  type="button"
                  onClick={nextProject}
                  aria-label="Next project"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  <ArrowRight size={20} strokeWidth={1.3} />
                </button>
              </div>
            </div>
          </div>

          {/* ================================================
              FEATURED PROJECT DETAILS
          ================================================ */}

          <div className="featured-project-details overflow-hidden lg:px-2">

            <div className="mb-7 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a58b60]" />

              <span className="text-[11px] uppercase tracking-[0.22em] text-[#8c7651]">
                Featured Project
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reducedMotion ? 0 : -15,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  ease: EASE,
                }}
              >

                <h3 className="mb-5 font-serif text-4xl font-normal leading-tight tracking-[-0.035em] md:text-5xl">
                  {activeProject.name}
                </h3>

                <p className="mb-8 text-sm leading-relaxed text-[#806a43]">
                  {activeProject.category}
                </p>

                <div className="mb-8 h-px w-full bg-[#cfc5b4]" />

                <p className="mb-8 max-w-[390px] text-[15px] leading-[1.9] text-[#625d54]">
                  {activeProject.description}
                </p>

                {/* Project metadata */}
                <div className="mb-10 grid grid-cols-2 gap-5">

                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#9b8868]">
                      Location
                    </p>

                    <p className="text-sm">
                      {activeProject.location}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#9b8868]">
                      Year
                    </p>

                    <p className="text-sm">
                      {activeProject.year}
                    </p>
                  </div>

                </div>

                {/* View project */}
                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  aria-expanded={showDetails}
                  aria-controls="featured-project-more"
                  className="group relative flex w-fit items-center gap-6 pb-3 font-serif text-xl text-[#806a43]"
                >
                  {showDetails ? "Close Project" : "View Project"}

                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.4}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                  <span className="absolute bottom-0 left-0 h-px w-full bg-[#a58b60]/40" />

                  <span className="absolute bottom-0 left-0 h-px w-0 bg-[#806a43] transition-all duration-500 group-hover:w-full" />
                </button>

                <AnimatePresence>
                  {showDetails && (
                    <motion.div
                      id="featured-project-more"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.4,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 border-l border-[#a58b60] pl-5">
                        <p className="text-xs uppercase tracking-widest text-[#8c7651]">
                          Design Philosophy
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#625d54]">
                          Thoughtfully composed spaces, honest
                          materials and a seamless relationship
                          between architecture, interiors and
                          the surrounding environment.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            </AnimatePresence>

          </div>
        </div>

        {/* ================================================
            PROJECT PROGRESS INDICATORS
        ================================================ */}

        <div className="my-10 flex items-center gap-3 lg:my-14">
          {PROJECTS.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => selectProject(index)}
              aria-label={`Show ${project.name}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className="relative flex h-6 flex-1 items-center"
            >
              <span
                className={`h-[2px] w-full transition-colors duration-500 ${
                  index === activeIndex
                    ? "bg-[#8c7651]"
                    : "bg-[#d2c9b9]"
                }`}
              />
            </button>
          ))}
        </div>

        {/* ================================================
            OTHER PROJECT CARDS
        ================================================ */}

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.filter(
            (_, index) => index !== activeIndex
          ).map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                const index = PROJECTS.findIndex(
                  (item) => item.id === project.id
                );

                selectProject(index);

                featuredRef.current?.scrollIntoView({
                  behavior: reducedMotion ? "auto" : "smooth",
                  block: "center",
                });
              }}
              className="project-card-reveal group block w-full text-left"
            >

              {/* Project image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#c9c0b0]">

                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />

                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />

                {/* Hover arrow */}
                <div className="absolute right-5 top-5 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full border border-white/60 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <ArrowUpRight size={22} strokeWidth={1.3} />
                </div>

                {/* Hover label */}
                <div className="absolute bottom-5 left-5 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-white">
                    Explore Project
                  </span>
                </div>
              </div>

              {/* Project card details */}
              <div className="flex items-center justify-between gap-4 py-5">

                <div>
                  <h4 className="mb-2 font-serif text-2xl tracking-tight transition-colors duration-300 group-hover:text-[#8c7651]">
                    {project.name}
                  </h4>

                  <p className="text-xs leading-relaxed text-[#817768]">
                    {project.category}
                  </p>
                </div>

                <ArrowUpRight
                  size={23}
                  strokeWidth={1.3}
                  className="shrink-0 text-[#8c7651] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>

              {/* Bottom border */}
              <div className="relative h-px w-full bg-[#cfc5b4]">
                <span className="absolute left-0 top-0 h-px w-0 bg-[#8c7651] transition-all duration-700 group-hover:w-full" />
              </div>

            </button>
          ))}
        </div>

        {/* ================================================
            SECTION FOOTER
        ================================================ */}

        <div className="mt-20 flex flex-col items-center gap-5 border-t border-[#cfc5b4] pt-10 text-center">

          <span className="text-[10px] uppercase tracking-[0.35em] text-[#8c7651]">
            Designed with intention
          </span>

          <p className="max-w-[700px] font-serif text-3xl leading-snug tracking-tight text-[#40392e] md:text-4xl">
            Every space tells a story.
            <span className="italic text-[#9b835a]">
              {" "}Every detail makes it yours.
            </span>
          </p>

          <a
            href="#contact"
            className="group mt-3 flex items-center gap-3 text-sm text-[#806a43]"
          >
            Start Your Project

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>
    </section>
  );
}
