
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  Building2,
  Armchair,
  Layers3,
  PencilRuler,
  Minus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  {
    id: "01",
    title: "Architectural Design",
    icon: Building2,
    image: "/images/valley-house.jpg",
    description:
      "From concept to construction, we design architectural spaces that harmonize with their environment.",
    details: [
      "Conceptual architectural design",
      "Residential and commercial architecture",
      "3D visualization and rendering",
      "Sustainable material selection",
    ],
  },
  {
    id: "02",
    title: "Interior Design",
    icon: Armchair,
    image: "/images/coast-villa.jpg",
    description:
      "Thoughtful interiors that blend aesthetics, comfort and functionality to elevate everyday living.",
    details: [
      "Luxury residential interiors",
      "Furniture and lighting design",
      "Material and colour consultation",
      "Custom furniture and styling",
    ],
  },
  {
    id: "03",
    title: "Space Planning",
    icon: Layers3,
    image: "/images/olive-residence.jpg",
    description:
      "Intelligent layouts that maximize space, improve movement and create a comfortable living experience.",
    details: [
      "Spatial layout optimization",
      "Functional floor planning",
      "Indoor and outdoor integration",
      "Space utilization analysis",
    ],
  },
  {
    id: "04",
    title: "Project Management",
    icon: PencilRuler,
    image: "/images/forest-retreat.jpg",
    description:
      "A seamless process to bring your vision to life with precision, care and complete peace of mind.",
    details: [
      "Project planning and coordination",
      "Budget and timeline management",
      "Material procurement guidance",
      "Design execution supervision",
    ],
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  const [activeService, setActiveService] = useState(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.utils.toArray(".service-reveal").forEach((element) => {
        gsap.from(element, {
          y: 50,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true,
          },
        });
      });

      gsap.fromTo(
        ".service-hero-image",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.6,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: ".service-hero-image",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".service-parallax",
        { yPercent: -5, scale: 1.12 },
        {
          yPercent: 5,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: ".service-hero-image",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        }
      );

      gsap.from(".service-card", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const toggleService = (id) => {
    setActiveService((prev) => (prev === id ? null : id));
  };

  const scrollToServices = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    cardsRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-20 scroll-mt-24 overflow-hidden bg-[#EEEAE1] text-[#181713]"
    >
      {/* Services introduction */}
      <div className="mx-auto grid max-w-[1600px] items-center lg:grid-cols-2">

        <div className="px-6 py-20 md:px-10 lg:px-16 lg:py-28">

          <div className="service-reveal mb-7 flex items-center gap-5">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8c7651]">
              03 / Services
            </span>
            <span className="h-px w-20 bg-[#a58b60]" />
          </div>

          <h2 className="service-reveal font-serif text-[clamp(3.5rem,6.5vw,7rem)] leading-none tracking-[-0.05em]">
            Our Services
          </h2>

          <p className="service-reveal mt-5 font-serif text-3xl italic text-[#927448] lg:text-4xl">
            From Vision to Living Spaces.
          </p>

          <p className="service-reveal mt-6 max-w-md text-[15px] leading-loose text-[#686156]">
            We offer end-to-end architecture and interior design
            services, creating timeless spaces that are functional,
            beautiful and uniquely yours.
          </p>

          <button
            type="button"
            onClick={scrollToServices}
            className="service-reveal group mt-8 flex items-center gap-7 border border-[#a58b60] px-7 py-4 text-sm text-[#80643d] transition-colors duration-500 hover:bg-[#80643d] hover:text-white"
          >
            Explore Our Services

            <ArrowDown
              size={18}
              className="transition-transform group-hover:translate-y-1"
            />
          </button>
        </div>

        {/* Arch image */}
        <div className="service-hero-image relative h-[400px] overflow-hidden md:h-[500px] lg:h-[620px]">

          <div className="absolute inset-0 overflow-hidden rounded-tl-[180px] border-l-[12px] border-t-[12px] border-[#d8cbb7] lg:rounded-tl-[350px] lg:border-l-[20px] lg:border-t-[20px]">

            <div className="service-parallax absolute inset-0">
              <Image
                src="/images/coast-villa.jpg"
                alt="Luxury interior designed by CASA VÉRA"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

            <span className="absolute bottom-7 right-7 border border-white/30 bg-black/20 px-5 py-3 text-[10px] uppercase tracking-widest text-white backdrop-blur-md">
              The Art of Living
            </span>
          </div>
        </div>
      </div>

      {/* Service cards */}
      <div
        ref={cardsRef}
        className="mx-auto max-w-[1600px] scroll-mt-28 px-6 py-20 md:px-10 lg:px-16"
      >
        <div className="mb-10 flex items-center gap-5">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8c7651]">
            Our Expertise
          </span>

          <span className="h-px flex-1 bg-[#cfc4b2]" />

          <span className="font-serif text-lg text-[#8c7651]">
            01 — 04
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            const isOpen = activeService === service.id;

            return (
              <article
                key={service.id}
                className="service-card group relative border border-[#cfc4b2]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">

                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30" />

                  <span className="absolute left-5 top-5 font-serif text-3xl text-white">
                    {service.id}
                  </span>

                  <div className="absolute bottom-4 left-5 flex h-14 w-14 items-center justify-center border border-[#d4af60] bg-[#10100d] text-[#d4af60] transition-colors duration-500 group-hover:bg-[#d4af60] group-hover:text-black">
                    <Icon size={27} strokeWidth={1.2} />
                  </div>
                </div>

                <div className="p-6">

                  <h3 className="mb-4 font-serif text-3xl leading-tight tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mb-6 text-sm leading-relaxed text-[#686156]">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={`service-${service.id}`}
                    className="group/link flex items-center gap-5 border-b border-[#a58b60] pb-2 text-sm text-[#80643d]"
                  >
                    {isOpen ? "Show Less" : "Learn More"}

                    {isOpen ? (
                      <Minus size={17} />
                    ) : (
                      <ArrowUpRight
                        size={17}
                        className="transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                      />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`service-${service.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        onAnimationComplete={() => ScrollTrigger.refresh()}
                        className="overflow-hidden"
                      >
                        <ul className="mt-6 space-y-3 border-t border-[#cfc4b2] pt-5">
                          {service.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-3 text-xs leading-relaxed text-[#686156]"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#a58b60]" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#a58b60] transition-all duration-700 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </div>

    </section>
  );
}
