"use client";

import { motion } from "framer-motion";
import {
  Accessibility,
  ArrowRight,
  HeartHandshake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { fadeUp, stagger } from "@/lib/motionVariants";
import { useCountUp } from "@/hooks/useCountUp";

type Feature = {
  num: string;
  title: string;
  body: string;
  icon: LucideIcon;
  tone: "cream" | "brown";
};

const features: Feature[] = [
  {
    num: "01",
    title: "Full Accessibility",
    body: "Wheelchair lifts, adaptive harnesses and ground-floor entry. Anyone who wants to fly, can.",
    icon: Accessibility,
    tone: "cream",
  },
  {
    num: "02",
    title: "Zero Experience",
    body: "No training, no prerequisites. Walk in a first-timer — fly out a flyer in your first session.",
    icon: Sparkles,
    tone: "brown",
  },
  {
    num: "03",
    title: "Adaptive Coaching",
    body: "Instructors read each flyer and calibrate airspeed, posture cues and pacing in real time.",
    icon: HeartHandshake,
    tone: "cream",
  },
];

function AgeRange() {
  const from = useCountUp(3, 1200);
  const to = useCountUp(103, 1800);
  return (
    <div className="relative flex items-baseline gap-3 font-barlow font-black leading-none tracking-[-0.03em] text-brown md:gap-5">
      <span
        ref={from.ref}
        className="text-[clamp(72px,14vw,168px)] tabular-nums"
      >
        {from.count}
      </span>
      <ArrowRight
        className="h-8 w-8 shrink-0 text-orange md:h-12 md:w-12"
        strokeWidth={2.5}
        aria-hidden
      />
      <span
        ref={to.ref}
        className="text-[clamp(72px,14vw,168px)] tabular-nums"
      >
        {to.count}
      </span>
    </div>
  );
}

export default function WhoCanFlySection() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 lg:py-32">
      {/* Soft orange glow, top-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-orange/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="relative"
        >
          {/* Header */}
          <motion.p variants={fadeUp} className="tag-label mb-4 text-orange">
            For Everyone
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16"
          >
            <h2 className="section-heading max-w-3xl font-barlow text-brown">
              Who Can Fly?
            </h2>
            <span className="hidden h-px flex-1 translate-y-[-14px] bg-brown/15 md:block" />
            <span className="font-barlow text-xs font-black uppercase tracking-[0.3em] text-brown/50">
              No experience required
            </span>
          </motion.div>

          {/* Hero row: age range stat + quote */}
          <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-12">
            {/* Age range card — cream with brown border */}
            <motion.div
              variants={fadeUp}
              className="relative flex flex-col justify-between overflow-hidden border border-brown/15 bg-cream p-8 md:p-10 lg:col-span-7"
            >
              <span className="mb-6 inline-flex items-center gap-2 font-barlow text-[11px] font-black uppercase tracking-[0.3em] text-orange">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                Ages we fly
              </span>

              <AgeRange />

              <div className="mt-8 flex items-end justify-between gap-6">
                <p className="max-w-md font-barlow text-base leading-relaxed text-brown/70">
                  From curious kids to grandparents ticking off a bucket-list.
                  The tunnel doesn&apos;t ask how old you are.
                </p>
                <span className="shrink-0 font-barlow text-xs font-black uppercase tracking-[0.3em] text-brown/50">
                  Years
                </span>
              </div>
            </motion.div>

            {/* Quote card — brown */}
            <motion.div
              variants={fadeUp}
              className="relative flex flex-col justify-between overflow-hidden border border-brown bg-brown p-8 text-cream md:p-10 lg:col-span-5"
            >
              <span
                aria-hidden
                className="absolute right-6 top-4 font-barlow text-7xl font-black leading-none text-orange/30 md:text-8xl"
              >
                &ldquo;
              </span>
              <span className="relative mb-6 inline-flex items-center gap-2 font-barlow text-[11px] font-black uppercase tracking-[0.3em] text-orange">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                Our promise
              </span>

              <p className="relative mt-auto font-barlow text-3xl font-black uppercase leading-[0.95] tracking-[-0.01em] text-cream md:text-4xl lg:text-[42px]">
                If you can <span className="text-orange">stand</span>, you can{" "}
                <span className="text-orange">fly</span>.
              </p>
              <p className="relative mt-4 font-barlow text-sm uppercase tracking-[0.25em] text-cream/60">
                — Every iFLY instructor
              </p>
            </motion.div>
          </div>

          {/* Feature row */}
          <motion.div
            variants={stagger}
            className="mt-4 grid grid-cols-1 gap-4 md:mt-6 md:gap-6 md:grid-cols-3"
          >
            {features.map((f) => {
              const Icon = f.icon;
              const isBrown = f.tone === "brown";
              return (
                <motion.div
                  key={f.title}
                  variants={fadeUp}
                  whileHover={{ y: -6, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
                  className={[
                    "group relative flex flex-col overflow-hidden border p-8 transition-colors duration-300",
                    isBrown
                      ? "border-brown bg-brown text-cream hover:border-orange"
                      : "border-brown/15 bg-cream text-brown hover:border-orange",
                  ].join(" ")}
                >
                  {/* Orange accent rail */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-orange transition-transform duration-300 ease-out group-hover:scale-y-100"
                  />

                  <div className="relative flex items-start justify-between">
                    <span
                      className={[
                        "inline-flex h-12 w-12 items-center justify-center border",
                        isBrown ? "border-cream/15 bg-brown" : "border-brown/15 bg-cream",
                      ].join(" ")}
                    >
                      <Icon
                        className="h-5 w-5 text-orange transition-transform duration-300 ease-out group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </span>
                    <span
                      className={[
                        "font-barlow text-xs font-black uppercase tracking-[0.3em]",
                        isBrown ? "text-cream/40" : "text-brown/40",
                      ].join(" ")}
                    >
                      {f.num}
                    </span>
                  </div>

                  <h3
                    className={[
                      "relative mt-8 font-barlow text-xl font-black uppercase leading-none tracking-[-0.01em] md:text-2xl",
                      isBrown ? "text-cream" : "text-brown",
                    ].join(" ")}
                  >
                    {f.title}
                  </h3>
                  <p
                    className={[
                      "relative mt-3 font-barlow text-sm leading-relaxed",
                      isBrown ? "text-cream/70" : "text-brown/65",
                    ].join(" ")}
                  >
                    {f.body}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
