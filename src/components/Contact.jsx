"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

/* ---------- Content ---------- */

const services = [
  "Architectural Design",
  "Interior Design",
  "Space Planning",
  "Project Management",
  "Other",
];

const budgets = [
  "Below ₹10 Lakhs",
  "₹10 – 25 Lakhs",
  "₹25 – 50 Lakhs",
  "₹50 Lakhs – 1 Crore",
  "Above ₹1 Crore",
  "Not decided yet",
];

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@casavera.example",
    href: "mailto:hello@casavera.example",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "Phone number coming soon",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Visits by appointment only",
  },
];

/* ---------- Small building blocks ---------- */

// Fades a block up into place the first time it scrolls into view
function FadeIn({ children, delay = 0, className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// A label with an underlined input (or textarea) beneath it
function Field({ label, id, as: Tag = "input", ...props }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-[#686156]">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        className="mt-1 w-full border-b border-[#bfb3a0] bg-transparent py-3 text-[15px] text-[#181713] outline-none! transition-colors placeholder:text-[#a69c8b] focus:border-[#927448]"
        {...props}
      />
    </div>
  );
}

// A row of pill buttons where only one can be picked (real radio inputs,
// so the choice is submitted with the form and works with the keyboard)
function ChoiceGroup({ legend, name, options, required = false }) {
  return (
    <fieldset>
      <legend className="text-sm text-[#686156]">{legend}</legend>

      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option}
              required={required}
              className="peer sr-only"
            />
            <span className="block border border-[#bfb3a0] px-4 py-2 text-sm text-[#3d3a33] transition-colors hover:border-[#927448] peer-checked:border-[#181713] peer-checked:bg-[#181713] peer-checked:text-[#EEEAE1] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#927448]">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* ---------- The section ---------- */

export default function Contact() {
  // "idle" | "loading" | "success" | "error"
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setErrorMessage("The contact form is not set up yet.");
      setStatus("error");
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("access_key", accessKey);
    data.append("subject", "New CASA VÉRA project inquiry");
    data.append("from_name", "CASA VÉRA Website");

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "We couldn't send your inquiry.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative z-20 scroll-mt-24 overflow-hidden bg-[#EEEAE1] text-[#181713]"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 lg:px-16 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[5fr_7fr] lg:gap-24">
          {/* ---------- Left: intro, details, photo ---------- */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <FadeIn>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-[#927448]" />
                <span className="text-sm text-[#927448]">Contact</span>
              </div>

              <h2 className="font-serif text-[clamp(2.8rem,5.4vw,5.6rem)] leading-[1.04] tracking-[-0.04em]">
                Let&apos;s create something{" "}
                <span className="italic text-[#927448]">extraordinary.</span>
              </h2>

              <p className="mt-6 max-w-md leading-relaxed text-[#686156]">
                Every exceptional space begins with a conversation. Share your
                ideas with us and we&apos;ll reply within two working days.
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <ul className="mt-10 divide-y divide-[#d3c8b6] border-y border-[#d3c8b6]">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-center gap-5 py-5">
                    <Icon size={20} strokeWidth={1.4} className="text-[#927448]" />
                    <div>
                      <p className="text-xs text-[#918777]">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          className="text-[15px] transition-colors hover:text-[#927448]"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-[15px]">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </FadeIn>

            {/* Photo: only shown on large screens to keep mobile short */}
            <FadeIn delay={0.2} className="mt-10 hidden lg:block">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#b7ad9c]">
                <Image
                  src="/images/valley-house.jpg"
                  alt="Contemporary luxury residence"
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <p className="absolute bottom-5 left-6 font-serif text-2xl text-white">
                  Your vision.{" "}
                  <span className="italic text-[#ead4a5]">Our expertise.</span>
                </p>
              </div>
            </FadeIn>
          </div>

          {/* ---------- Right: the form ---------- */}
          <FadeIn delay={0.1}>
            <div className="border border-[#d3c8b6] bg-[#f6f3ec] p-6 sm:p-10 lg:p-12">
              {status === "success" ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
                  <CheckCircle
                    size={56}
                    strokeWidth={1}
                    className="mb-6 text-[#927448]"
                  />
                  <h3 className="font-serif text-4xl">Thank you.</h3>
                  <p className="mt-4 max-w-sm leading-relaxed text-[#686156]">
                    Your inquiry has been received. We look forward to hearing
                    more about your project.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 border border-[#927448] px-6 py-3 text-sm text-[#927448] transition-colors hover:bg-[#927448] hover:text-white"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-serif text-3xl tracking-tight sm:text-4xl">
                    Tell us about your project
                  </h3>
                  <p className="mt-2 text-sm text-[#686156]">
                    Fields marked * are required.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-10 space-y-9">
                    {/* Spam trap for bots (kept hidden from people) */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      tabIndex={-1}
                      className="hidden"
                    />

                    <div className="grid gap-7 sm:grid-cols-2">
                      <Field
                        label="Full name *"
                        id="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        minLength={2}
                        required
                      />
                      <Field
                        label="Email address *"
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <Field
                      label="Phone number"
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 XXXXX XXXXX"
                    />

                    <ChoiceGroup
                      legend="What do you need? *"
                      name="service"
                      options={services}
                      required
                    />

                    <ChoiceGroup
                      legend="Estimated budget"
                      name="budget"
                      options={budgets}
                    />

                    <Field
                      as="textarea"
                      label="About your project *"
                      id="message"
                      rows={4}
                      minLength={10}
                      placeholder="Where is it, how big is it, and what do you have in mind?"
                      required
                    />

                    {status === "error" && (
                      <p role="alert" className="text-sm text-red-700">
                        {errorMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group flex w-full items-center justify-between bg-[#181713] px-7 py-5 text-[15px] text-[#ead4a5] transition-colors duration-500 hover:bg-[#927448] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "loading" ? "Sending..." : "Send inquiry"}

                      {status === "loading" ? (
                        <LoaderCircle size={20} className="animate-spin" />
                      ) : (
                        <ArrowUpRight
                          size={20}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      )}
                    </button>

                    <p className="text-xs leading-relaxed text-[#918777]">
                      We only use your details to reply to this inquiry.
                    </p>
                  </form>
                </>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}