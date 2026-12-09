
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ==========================================
   TEXT SEQUENCE (seconds on a 10s timeline)
   align: "left" | "right" | "center"
========================================== */
const TIMELINE = 10;
const FADE = 0.04;

const chapters = [
  {
    start: 0,
    end: 3,
    align: "left",
    eyebrow: "The Art of Exceptional Living",
    lines: [
      { text: "Beyond Architecture." },
      { text: "Designed for Living.", gold: true },
    ],
    desc: "Timeless spaces. Thoughtful design. Extraordinary experiences.",
  },
  {
    start: 3,
    end: 6,
    align: "right",
    eyebrow: "Crafted with Precision",
    lines: [{ text: "Every Detail" }, { text: "Tells a Story.", gold: true }],
    desc: "From the first sketch to the final finish, every space is composed with intention.",
  },
  {
    start: 6,
    end: 10,
    align: "center",
    eyebrow: "Your Vision. Our Craft.",
    lines: [{ text: "Step Inside" }, { text: "Your Next Chapter.", gold: true }],
    desc: "Discover residences and interiors designed to be lived in, not just admired.",
    cta: { label: "Explore Our Spaces", href: "#projects" },
  },
];

/* Alignment-specific styles */
const ALIGN = {
  left: {
    wrap: "items-start text-left",
    shade: "bg-gradient-to-r from-black/75 via-black/30 to-transparent",
    origin: "left",
    x: -60,
  },
  right: {
    wrap: "items-end text-right",
    shade: "bg-gradient-to-l from-black/75 via-black/30 to-transparent",
    origin: "right",
    x: 60,
  },
  center: {
    wrap: "items-center text-center",
    shade:
      "bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.25)_45%,transparent_75%)]",
    origin: "center",
    x: 0,
  },
};

const GOLD_GRADIENT =
  "linear-gradient(105deg, #9c7c3e 0%, #ead4a5 38%, #d4af60 62%, #8b7548 100%)";

/* ------------------------------------------
   Splits a line into words (masked) and
   characters (animated). Gold lines share ONE
   continuous gradient across every character,
   so the line still reads as a single sweep of
   gold instead of per-letter patches.
------------------------------------------ */
function SplitLine({ text, gold }) {
  const words = text.split(" ");
  const total = text.replace(/ /g, "").length;
  let idx = 0;

  return (
    <>
      {words.map((word, wi) => (
        <span
          key={wi}
          aria-hidden="true"
          className="word mr-[0.26em] inline-block overflow-hidden pb-[0.16em] pr-[0.08em] align-bottom last:mr-0"
        >
          {[...word].map((char, ci) => {
            const i = idx++;
            const style = gold
              ? {
                  backgroundImage: GOLD_GRADIENT,
                  backgroundSize: `${total * 100}% 100%`,
                  backgroundPosition: `${
                    total > 1 ? (i / (total - 1)) * 100 : 0
                  }% 0`,
                  backgroundRepeat: "no-repeat",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  paddingRight: "0.04em",
                }
              : { textShadow: "0 4px 40px rgba(0,0,0,0.35)" };
            return (
              <span
                key={ci}
                style={style}
                className={`char inline-block will-change-transform ${
                  gold ? "italic" : "text-white"
                }`}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}

/* Shared "hidden" pose for characters */
const CHAR_FROM = {
  yPercent: 115,
  rotate: 6,
  opacity: 0,
  filter: "blur(8px)",
  transformOrigin: "0% 100%",
};
const CHAR_TO = {
  yPercent: 0,
  rotate: 0,
  opacity: 1,
  filter: "blur(0px)",
};

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const vignetteRef = useRef(null);
  const topShadeRef = useRef(null);
  const cueRef = useRef(null);
  const barRef = useRef(null);

  useGSAP(
    () => {
      const video = videoRef.current;
      if (!video) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      /* ---------- Intro on page load (chapter 1) ----------
         One orchestrated moment: rule draws, eyebrow opens up,
         then the headline rises letter by letter. */
      if (!reduced) {
        const intro = gsap.timeline({ delay: 0.3 });
        intro
          .from(".chapter-0 .hero-rule", {
            scaleX: 0,
            duration: 1.2,
            ease: "expo.inOut",
          })
          .fromTo(
            ".chapter-0 .hero-eyebrow",
            { opacity: 0, letterSpacing: "0.75em" },
            {
              opacity: 1,
              letterSpacing: "0.35em",
              duration: 1.6,
              ease: "expo.out",
            },
            0.15
          )
          .fromTo(
            ".chapter-0 .char",
            CHAR_FROM,
            {
              ...CHAR_TO,
              duration: 1.5,
              stagger: { each: 0.028, from: "start" },
              ease: "expo.out",
            },
            0.45
          )
          .fromTo(
            ".chapter-0 .hero-fade",
            { opacity: 0, y: 22, filter: "blur(6px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1.2,
              stagger: 0.14,
              ease: "power3.out",
            },
            1.5
          );
      }

      if (reduced) {
        video.pause();
        return;
      }

      let trigger;
      let tick;
      let target = 0;
      let current = 0;

      const setup = () => {
        if (trigger || !Number.isFinite(video.duration)) return;

        const endTime = Math.max(0, video.duration - 0.05);
        const pos = (sec) => sec / TIMELINE;

        video.pause();
        video.currentTime = 0.001;

        const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });

        // Camera / atmosphere
        tl.fromTo(video, { scale: 1.1 }, { scale: 1, duration: 1 }, 0)
          .to(overlayRef.current, { opacity: 0.15, duration: 0.6 }, 0)
          .to(vignetteRef.current, { opacity: 0.6, duration: 1 }, 0)
          .to(cueRef.current, { opacity: 0, duration: 0.05 }, 0)
          .to(barRef.current, { scaleX: 1, duration: 1 }, 0);

        // Text chapters
        const els = gsap.utils.toArray(".chapter", sectionRef.current);
        const lastIndex = chapters.length - 1;

        chapters.forEach((ch, i) => {
          const el = els[i];
          const content = el.querySelector(".chapter-content");
          const chars = el.querySelectorAll(".char");
          const rule = el.querySelector(".hero-rule");
          const eyebrow = el.querySelector(".hero-eyebrow");
          const fades = el.querySelectorAll(".hero-fade");
          const a = ALIGN[ch.align];
          const start = pos(ch.start);

          /* ---- IN (chapter 1 is already shown by the load intro) ---- */
          if (i > 0) {
            tl.fromTo(
              el,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: FADE * 0.6, ease: "power1.out" },
              start
            );
            // whole block drifts in from its side (subtle parallax)
            tl.fromTo(
              content,
              { x: a.x, y: a.x === 0 ? 30 : 0 },
              { x: 0, y: 0, duration: FADE * 3, ease: "power3.out" },
              start
            );
            tl.fromTo(
              rule,
              { scaleX: 0 },
              { scaleX: 1, duration: FADE * 1.8, ease: "power3.inOut" },
              start
            );
            tl.fromTo(
              eyebrow,
              { opacity: 0, letterSpacing: "0.75em" },
              {
                opacity: 1,
                letterSpacing: "0.35em",
                duration: FADE * 2.4,
                ease: "power3.out",
              },
              start + 0.004
            );
            // letter-by-letter rise: blur → sharp, tilt → straight
            tl.fromTo(
              chars,
              CHAR_FROM,
              {
                ...CHAR_TO,
                duration: FADE * 2.6,
                stagger: { each: 0.0018, from: "start" },
                ease: "power3.out",
              },
              start + 0.008
            );
            tl.fromTo(
              fades,
              { opacity: 0, y: 18, filter: "blur(6px)" },
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: FADE * 1.6,
                stagger: 0.01,
              },
              start + 0.03
            );
          }

          /* ---- OUT ---- letters lift away, then the layer hides */
          const outDur = i === lastIndex ? 0.05 : FADE * 1.4;
          const outAt = i === lastIndex ? 0.94 : pos(ch.end) - outDur;

          tl.to(
            chars,
            {
              yPercent: -115,
              rotate: -4,
              opacity: 0,
              filter: "blur(6px)",
              duration: outDur * 0.7,
              stagger: { each: 0.0008, from: "start" },
              ease: "power2.in",
            },
            outAt
          );
          tl.to(
            [rule, eyebrow, ...fades],
            { opacity: 0, duration: outDur * 0.6, ease: "power1.in" },
            outAt
          );
          tl.to(
            content,
            {
              x: a.x === 0 ? 0 : a.x * -0.5,
              y: a.x === 0 ? -30 : 0,
              duration: outDur,
              ease: "power1.in",
            },
            outAt
          );
          tl.to(
            el,
            { autoAlpha: 0, duration: outDur * 0.4, ease: "none" },
            outAt + outDur * 0.6
          );
        });

        // Reveal the unobstructed final architectural frame.
        tl.to([overlayRef.current, vignetteRef.current, topShadeRef.current],
          { opacity: 0, duration: 0.06 }, 0.94);

        trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + sectionRef.current.offsetHeight * 5,
          pin: false,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          animation: tl,
          onUpdate: (self) => {
            target = self.progress;
            if (target === 1) current = 1;
          },
        });

        // Smooth video scrubbing; stops exactly when scrolling stops
        tick = () => {
          const delta = target - current;
          if (Math.abs(delta) < 0.0003) current = target;
          else current += delta * 0.12;

          if (video.readyState >= 2 && !video.seeking) {
            const t = endTime * current;
            if (Math.abs(video.currentTime - t) > 0.01) {
              video.currentTime = t;
            }
          }
        };
        gsap.ticker.add(tick);

        ScrollTrigger.refresh();
      };

      if (video.readyState >= 1) setup();
      else video.addEventListener("loadedmetadata", setup, { once: true });

      return () => {
        video.removeEventListener("loadedmetadata", setup);
        if (tick) gsap.ticker.remove(tick);
        trigger?.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate h-[100svh] w-full overflow-hidden bg-[#050910]"
    >
      <video
        ref={videoRef}
        src="/videos/hero-penthouse-video.mp4"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />

      <div
        ref={overlayRef}
        className="pointer-events-none absolute inset-0 bg-black/35"
      />
      <div ref={topShadeRef} className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#050910]/80" />
      <div
        ref={vignetteRef}
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(5,9,16,0.85) 100%)",
        }}
      />

      {/* ---------- TEXT CHAPTERS ---------- */}
      {chapters.map((ch, i) => {
        const a = ALIGN[ch.align];
        return (
          <div
            key={i}
            className={`chapter chapter-${i} pointer-events-none absolute inset-0 z-10`}
            style={{ visibility: i === 0 ? "visible" : "hidden" }}
          >
            {/* Side shade for readability (fades with the chapter) */}
            <div className={`absolute inset-0 ${a.shade}`} />

            <div
              className={`chapter-content container-x relative flex h-full flex-col justify-center pt-16 ${a.wrap}`}
            >
              {/* Eyebrow with gold rule */}
              <div
                className={`mb-7 flex items-center gap-4 ${
                  ch.align === "right" ? "flex-row-reverse" : ""
                }`}
              >
                <span
                  className="hero-rule block h-px w-12 bg-[#d4af60] md:w-16"
                  style={{ transformOrigin: a.origin }}
                />
                <span className="hero-eyebrow eyebrow">{ch.eyebrow}</span>
              </div>

              {/* Headline: masked, letter-by-letter reveal */}
              {ch.lines.map((line) => (
                <h2
                  key={line.text}
                  aria-label={line.text}
                  className="text-[clamp(2.6rem,5.8vw,6.5rem)] font-light leading-[1.02]"
                >
                  <SplitLine text={line.text} gold={line.gold} />
                </h2>
              ))}

              <p className="hero-fade mt-8 max-w-md text-sm leading-relaxed text-white/75 md:text-base">
                {ch.desc}
              </p>

              {ch.cta && (
                <a
                  href={ch.cta.href}
                  className="hero-fade btn btn-outline group pointer-events-auto mt-10"
                >
                  {ch.cta.label}
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </div>
          </div>
        );
      })}


      {/* Scroll cue */}
      <div
        ref={cueRef}
        className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span className="text-[9px] uppercase tracking-[0.35em] text-white/70">
          Scroll
        </span>
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-[#d4af60]/70 pt-2">
          <span className="h-2 w-px animate-bounce bg-[#d4af60] motion-reduce:animate-none" />
        </div>
      </div>

      {/* Gold progress line */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10">
        <div
          ref={barRef}
          className="h-full origin-left scale-x-0 bg-[#d4af60]"
        />
      </div>
    </section>
  );
}