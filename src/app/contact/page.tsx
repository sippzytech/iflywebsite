"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, Clock } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { fadeUp, stagger } from "@/lib/motionVariants";

const enquiryTypes = ["General", "Experience", "Franchise", "Venue", "Careers", "Corporate"];

const rotatingWords = ["EXPERIENCE", "FRANCHISE", "VENUE", "CAREER", "STORY"];

const topics = [
  { num: "01", label: "Experiences", desc: "Book a flight or group session", type: "Experience" },
  { num: "02", label: "Franchise", desc: "Explore operating opportunities", type: "Franchise" },
  { num: "03", label: "Venue & Property", desc: "Discuss your site with our team", type: "Venue" },
  { num: "04", label: "Careers", desc: "Join the iFLY India team", type: "Careers" },
];

type FloatInputProps = {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
};

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "General", message: "" });
  const [wordIdx, setWordIdx] = useState(0);
  const formRef = useRef<HTMLFormElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => setWordIdx((i) => (i + 1) % rotatingWords.length), 2200);
    return () => clearInterval(t);
  }, [reduceMotion]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const selectTopic = (type: string) => {
    setForm((f) => ({ ...f, type }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <main className="relative overflow-hidden bg-cream min-h-screen">
      {/* Giant faint watermark */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="pointer-events-none absolute inset-x-0 top-[42vh] -z-0 text-center font-barlow font-black leading-none tracking-tighter text-neutral-900/[0.035] select-none"
        style={{ fontSize: "clamp(18rem, 38vw, 44rem)" }}
      >
        HELLO
      </motion.div>

      <div className="relative z-[1] max-w-7xl mx-auto px-6 lg:px-12 pt-40 pb-20">
        {/* HERO */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 lg:pb-24 border-b border-neutral-900/10"
        >
          <div className="lg:col-span-8">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-orange" />
              <span className="tag-label text-orange">Say Hello</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-barlow font-black uppercase text-neutral-900 leading-[0.85] tracking-tight"
              style={{ fontSize: "clamp(4.5rem, 12vw, 13rem)" }}
            >
              LET&apos;S
              <br />
              <span className="inline-flex items-baseline gap-4">
                TALK
                <span className="text-orange">.</span>
              </span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-barlow text-neutral-900/70"
            >
              <span className="text-lg md:text-xl">About your next</span>
              <span
                className="relative inline-flex h-[1.3em] items-center overflow-hidden align-middle"
                style={{ minWidth: "9ch" }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIdx]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center font-black uppercase tracking-tight text-orange text-xl md:text-2xl"
                  >
                    {rotatingWords[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-lg md:text-xl">with iFLY India.</span>
            </motion.div>
          </div>

          {/* Rotating badge */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-4 flex lg:justify-end"
          >
            <div className="relative h-40 w-40 md:h-48 md:w-48">
              <motion.div
                aria-hidden
                className="absolute inset-0"
                animate={reduceMotion ? {} : { rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              >
                <svg viewBox="0 0 200 200" className="h-full w-full">
                  <defs>
                    <path
                      id="badge-curve"
                      d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                    />
                  </defs>
                  <text className="fill-neutral-900 font-barlow font-black tracking-[0.35em]" fontSize="12">
                    <textPath href="#badge-curve" startOffset="0">
                      DROP US A LINE • REPLIES IN 48H • 
                    </textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="h-16 w-16 rounded-full bg-orange flex items-center justify-center"
                >
                  <ArrowRight className="h-6 w-6 text-neutral-900" strokeWidth={2.5} />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* TWO-COLUMN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-20 pt-16 lg:pt-24">
          {/* LEFT: topics + contact info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="lg:col-span-5"
          >
            <motion.p variants={fadeUp} className="tag-label text-orange mb-6">
              Pick a Reason
            </motion.p>

            <motion.div variants={stagger} className="flex flex-col">
              {topics.map((item, i) => {
                const active = form.type === item.type;
                const isLast = i === topics.length - 1;
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    variants={fadeUp}
                    onClick={() => selectTopic(item.type)}
                    className={`group/topic relative text-left border-t border-neutral-900/10 py-6 transition-[padding,background] duration-300 ease-out hover:pl-3 hover:bg-neutral-900/[0.02] ${
                      isLast ? "border-b" : ""
                    }`}
                  >
                    <span
                      className={`absolute bottom-0 left-0 top-0 w-[3px] origin-top bg-orange transition-transform duration-300 ease-out ${
                        active ? "scale-y-100" : "scale-y-0 group-hover/topic:scale-y-100"
                      }`}
                      aria-hidden
                    />
                    <div className="flex items-start gap-5 pr-10">
                      <span className="shrink-0 pt-1 font-barlow text-xs font-black tabular-nums text-orange/80">
                        {item.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-barlow text-lg md:text-xl font-black uppercase tracking-wide text-neutral-900">
                          {item.label}
                        </h3>
                        <p className="mt-1 font-barlow text-sm text-neutral-900/55">
                          {item.desc}
                        </p>
                      </div>
                      <ArrowRight
                        className={`absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 shrink-0 transition-all duration-300 ease-out ${
                          active
                            ? "text-orange translate-x-1"
                            : "text-neutral-900/30 group-hover/topic:text-orange group-hover/topic:translate-x-1"
                        }`}
                        strokeWidth={2}
                        aria-hidden
                      />
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Contact meta */}
            <motion.div variants={fadeUp} className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 text-orange mb-2">
                  <Mail className="h-4 w-4" strokeWidth={2.5} />
                  <span className="tag-label">Email</span>
                </div>
                <a
                  href="mailto:hello@iflyindia.com"
                  className="font-barlow text-base font-bold text-neutral-900 hover:text-orange transition-colors"
                >
                  hello@iflyindia.com
                </a>
              </div>
              <div>
                <div className="flex items-center gap-2 text-orange mb-2">
                  <Phone className="h-4 w-4" strokeWidth={2.5} />
                  <span className="tag-label">Phone</span>
                </div>
                <a
                  href="tel:+918000000000"
                  className="font-barlow text-base font-bold text-neutral-900 hover:text-orange transition-colors"
                >
                  +91 80 0000 0000
                </a>
              </div>
              <div>
                <div className="flex items-center gap-2 text-orange mb-2">
                  <MapPin className="h-4 w-4" strokeWidth={2.5} />
                  <span className="tag-label">HQ</span>
                </div>
                <p className="font-barlow text-base font-bold text-neutral-900 leading-snug">
                  Bengaluru, Karnataka
                  <br />
                  <span className="text-neutral-900/55 font-normal text-sm">India</span>
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-orange mb-2">
                  <Clock className="h-4 w-4" strokeWidth={2.5} />
                  <span className="tag-label">Response</span>
                </div>
                <p className="font-barlow text-base font-bold text-neutral-900">
                  Within 48 hours
                  <br />
                  <span className="text-neutral-900/55 font-normal text-sm">Mon – Sat</span>
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative bg-neutral-900 text-cream p-8 md:p-12 lg:p-14">
              {/* Corner tick */}
              <span
                aria-hidden
                className="absolute right-0 top-0 h-10 w-10 border-r-2 border-t-2 border-orange"
              />
              <span
                aria-hidden
                className="absolute left-0 bottom-0 h-10 w-10 border-l-2 border-b-2 border-orange"
              />

              {sent ? (
                <motion.div
                  className="min-h-[520px] flex flex-col items-center justify-center text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="mb-8 h-20 w-20 rounded-full border-2 border-orange flex items-center justify-center"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
                  >
                    <ArrowRight className="h-8 w-8 text-orange" strokeWidth={2.5} />
                  </motion.div>
                  <h2 className="font-barlow font-black uppercase text-cream text-4xl md:text-5xl tracking-tight">
                    Message in the air.
                  </h2>
                  <p className="mt-4 font-barlow text-cream/70 text-base max-w-sm">
                    Thanks, {form.name || "friend"}. Our team will be in touch within 48 hours.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="mb-10">
                    <p className="tag-label text-orange mb-3">The Form</p>
                    <h2 className="font-barlow font-black uppercase text-cream text-3xl md:text-4xl leading-[0.95] tracking-tight">
                      Tell us <span className="text-orange">everything</span>.
                    </h2>
                  </div>

                  {/* Type selector pills */}
                  <div className="mb-10">
                    <span className="tag-label text-cream/50 block mb-3">I&apos;m enquiring about</span>
                    <div className="flex flex-wrap gap-2">
                      {enquiryTypes.map((t) => {
                        const active = form.type === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setForm({ ...form, type: t })}
                            className={`font-barlow font-bold text-xs tracking-widest uppercase px-4 py-2 border transition-all duration-200 ${
                              active
                                ? "bg-orange text-neutral-900 border-orange"
                                : "bg-transparent text-cream/80 border-cream/20 hover:border-orange hover:text-orange"
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-7">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                      <DarkFloatInput
                        id="name"
                        label="Full Name"
                        required
                        value={form.name}
                        onChange={(v) => setForm({ ...form, name: v })}
                      />
                      <DarkFloatInput
                        id="email"
                        label="Email Address"
                        type="email"
                        required
                        value={form.email}
                        onChange={(v) => setForm({ ...form, email: v })}
                      />
                    </div>
                    <DarkFloatInput
                      id="phone"
                      label="Phone Number"
                      type="tel"
                      value={form.phone}
                      onChange={(v) => setForm({ ...form, phone: v })}
                    />
                    <DarkFloatInput
                      id="message"
                      label="Your Message"
                      required
                      textarea
                      rows={5}
                      value={form.message}
                      onChange={(v) => setForm({ ...form, message: v })}
                    />

                    <div className="pt-4 flex items-center justify-between gap-6 flex-wrap">
                      <p className="font-barlow text-xs text-cream/50 max-w-[18rem]">
                        By sending you agree we may reply to the info above.
                      </p>
                      <MagneticButton>
                        <button
                          type="submit"
                          className="group/send inline-flex items-center gap-3 bg-orange text-neutral-900 font-barlow font-black text-sm tracking-widest uppercase px-8 py-5 hover:bg-orange/90 transition-colors"
                        >
                          Send Message
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-300 ease-out group-hover/send:translate-x-1"
                            strokeWidth={2.5}
                          />
                        </button>
                      </MagneticButton>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom marquee ribbon */}
      <div className="relative z-[1] border-t border-neutral-900/10 bg-cream overflow-hidden">
        <motion.div
          animate={reduceMotion ? {} : { x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          className="flex whitespace-nowrap py-6"
        >
          {Array.from({ length: 2 }).map((_, j) => (
            <div key={j} className="flex items-center">
              {["Bengaluru", "Hyderabad", "Mumbai", "Delhi", "Pune", "Chennai"].map((city) => (
                <span key={`${j}-${city}`} className="flex items-center">
                  <span className="font-barlow font-black uppercase text-neutral-900/80 text-2xl md:text-3xl tracking-tight mx-8">
                    {city}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-orange" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}

/** Dark-variant float-label input for the form card */
function DarkFloatInput({ id, label, type = "text", value, onChange, required, textarea, rows = 5 }: FloatInputProps) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;
  const active = focused || filled;

  const shared =
    "peer w-full bg-transparent border-b border-cream/20 focus:border-orange outline-none pt-7 pb-3 px-0 font-barlow text-cream text-base transition-colors duration-200";

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-0 font-barlow transition-all duration-200 ease-out ${
          active
            ? "top-0 text-[11px] uppercase tracking-widest text-orange"
            : "top-6 text-base text-cream/50"
        }`}
      >
        {label}
        {required && <span className="text-orange">*</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          required={required}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${shared} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={shared}
        />
      )}
    </div>
  );
}
