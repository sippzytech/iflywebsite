"use client";

import { motion } from "framer-motion";
import { Gauge, Rocket, Trophy, type LucideIcon } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motionVariants";
import { useCountUp } from "@/hooks/useCountUp";

/* ───────── Stat card ───────── */

function StatCard({
  icon: Icon,
  num,
  prefix,
  suffix,
  label,
  caption,
}: {
  icon: LucideIcon;
  num: number;
  prefix?: string;
  suffix?: string;
  label: string;
  caption: string;
}) {
  const { count, ref } = useCountUp(num, 1800);
  return (
    <div className="group relative flex items-center justify-between gap-6 border border-cream/10 bg-brown p-6 transition-colors duration-300 hover:border-orange/60 md:p-7">
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-orange transition-transform duration-300 ease-out group-hover:scale-y-100"
      />
      <div className="flex-1">
        <div className="flex items-baseline gap-1 font-barlow font-black leading-none tracking-[-0.02em] text-orange">
          {prefix ? <span className="text-3xl md:text-4xl">{prefix}</span> : null}
          <span ref={ref} className="text-5xl tabular-nums md:text-6xl">
            {count}
          </span>
          {suffix ? <span className="text-3xl md:text-4xl">{suffix}</span> : null}
        </div>
        <p className="mt-3 font-barlow text-xs font-black uppercase tracking-[0.3em] text-cream">
          {label}
        </p>
        <p className="mt-1 font-barlow text-xs leading-relaxed text-cream/55">
          {caption}
        </p>
      </div>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-cream/15">
        <Icon
          className="h-5 w-5 text-orange transition-transform duration-300 ease-out group-hover:scale-110"
          strokeWidth={1.75}
        />
      </div>
    </div>
  );
}

/* ───────── Section ───────── */

export default function NotAThemeParkSection() {
  return (
    <section id="why-ifly" className="relative overflow-hidden bg-brown py-24 lg:py-32 scroll-mt-24">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Top meta row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-10 flex flex-wrap items-center gap-4 md:mb-14"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 border border-orange/50 px-3 py-1.5 font-barlow text-[11px] font-black uppercase tracking-[0.3em] text-orange"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            Why iFLY
          </motion.span>
          <motion.span variants={fadeUp} className="hidden h-px flex-1 bg-cream/15 md:block" />
          <motion.span
            variants={fadeUp}
            className="font-barlow text-[11px] font-black uppercase tracking-[0.3em] text-cream/50"
          >
            A Manifesto
          </motion.span>
        </motion.div>

        {/* Oversized headline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="max-w-5xl"
        >
          <motion.h2
            variants={fadeUp}
            className="font-barlow font-black uppercase leading-[0.92] tracking-[-0.02em] text-cream text-[clamp(44px,8.5vw,104px)]"
          >
            NOT A{" "}
            <span className="relative inline-block">
              <span className="relative z-[1]">THEME PARK</span>
              <motion.span
                aria-hidden
                className="pointer-events-none absolute left-[-2%] right-[-2%] top-1/2 h-[6px] origin-left -translate-y-1/2 bg-orange md:h-[8px]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
            .
          </motion.h2>
          <motion.h2
            variants={fadeUp}
            className="mt-2 font-barlow font-black uppercase leading-[0.92] tracking-[-0.02em] text-orange text-[clamp(44px,8.5vw,104px)]"
          >
            It&apos;s real flight.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-2xl font-barlow text-lg leading-relaxed text-cream/70 md:text-xl"
          >
            iFLY is the world leader in vertical wind-tunnel technology. 100% human
            flight — indoors, engineered for safety, and thrilling for everyone from
            age 3 upwards.
          </motion.p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-14 grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-3 lg:mt-20"
        >
          <motion.div variants={fadeUp}>
            <StatCard
              icon={Trophy}
              num={1}
              prefix="#"
              label="World Leader"
              caption="In vertical wind-tunnel design and operations."
            />
          </motion.div>
          <motion.div variants={fadeUp}>
            <StatCard
              icon={Rocket}
              num={100}
              suffix="+"
              label="Facilities"
              caption="Across 6 continents, purpose-built for flight."
            />
          </motion.div>
          <motion.div variants={fadeUp}>
            <StatCard
              icon={Gauge}
              num={20}
              suffix="M+"
              label="Flyers"
              caption="Lifted off the ground — and counting."
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
