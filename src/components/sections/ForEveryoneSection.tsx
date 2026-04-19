"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const headerLabel: Variants = {
  hidden: { opacity: 1, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
};

const headerTitle: Variants = {
  hidden: { opacity: 1, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease, delay: 0.14 },
  },
};

const headerStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.02 },
  },
};

/** Keep opacity at 1 so columns never disappear if whileInView fails to fire */
const slideFromLeft: Variants = {
  hidden: { opacity: 1, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease },
  },
};

const slideFromRight: Variants = {
  hidden: { opacity: 1, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease },
  },
};

const listStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.06 },
  },
};

const tagReveal: Variants = {
  hidden: { opacity: 1, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease },
  },
};

const rowItem: Variants = {
  hidden: { opacity: 1, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease },
  },
};

const everyoneRows = [
  {
    num: "01",
    title: "Birthday Parties & Celebrations",
    desc: "Make it unforgettable. Private tunnel time for your crew.",
  },
  {
    num: "02",
    title: "School & College Groups",
    desc: "Live physics. Real adrenaline. Trips they'll never forget.",
  },
  {
    num: "03",
    title: "Family Days Out",
    desc: "Age 3 to 103. Flying is for everyone at iFLY India.",
  },
] as const;

const proItems: { num: string; title: string; body: string }[] = [
  {
    num: "01",
    title: "Introduction",
    body: "First-time corporate team experiences and executive retreats",
  },
  {
    num: "02",
    title: "Silent Training",
    body: "Professional progression programmes for serious flyers and athletes",
  },
  {
    num: "03",
    title: "Advanced High Flying",
    body: "Elite tunnel time for competitive and display flyers",
  },
];

function SplitCta({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group/cta relative inline-flex items-center gap-2 font-barlow text-sm font-black uppercase tracking-[0.25em] text-orange transition-colors duration-300 hover:text-orange/90"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-orange transition-transform duration-300 ease-out group-hover/cta:scale-x-100" />
      </span>
      <motion.span
        className="inline-flex"
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        whileHover={{ x: 4 }}
      >
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover/cta:translate-x-1.5"
          strokeWidth={2.5}
          aria-hidden
        />
      </motion.span>
    </Link>
  );
}

/** Shared inner padding so both columns align as one split — full width, no max-width shell */
const colPad =
  "px-6 py-10 sm:px-8 md:px-10 lg:px-12 lg:py-12 xl:px-14 2xl:px-16";

export default function ForEveryoneSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FFF6CF]">
      {/* Intro — full width background, text centered */}
      <motion.div
        className="w-full px-6 pb-8 pt-10 text-center sm:px-8 lg:pb-10 lg:pt-12"
        variants={headerStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
      >
        <motion.p
          variants={headerLabel}
          className="mb-3 font-barlow text-xs font-bold uppercase tracking-[0.35em] text-orange"
        >
          HOW WE FLY
        </motion.p>
        <motion.h2
          variants={headerTitle}
          className="font-barlow text-[clamp(28px,5vw,52px)] font-black uppercase leading-[1.05] tracking-[-0.02em] text-[#1E1801]"
        >
          CHOOSE YOUR EXPERIENCE
        </motion.h2>
      </motion.div>

      {/* Edge-to-edge 50/50 — natural height; avoid flex-1 + mt-auto in tall min-h (huge gap above CTAs) */}
      <div className="grid w-full grid-cols-1 lg:grid-cols-2 lg:items-stretch">
        {/* LEFT — For everyone */}
        <motion.div
          className={`relative flex flex-col overflow-hidden bg-[#FFF6CF] ${colPad}`}
          variants={slideFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          <motion.span
            variants={tagReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="relative z-[1] mb-8 font-barlow text-xs font-bold uppercase tracking-[0.35em] text-orange lg:mb-10"
          >
            FOR EVERYONE
          </motion.span>

          <motion.ul
            className="relative z-[1] flex flex-col"
            variants={listStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            {everyoneRows.map((row) => (
              <motion.li key={row.num} variants={rowItem} className="last:[&>a]:border-b-0">
                <Link
                  href="/experiences"
                  className="group/row relative block border-b border-brown/15 py-6 pr-10 transition-[padding,background] duration-300 ease-out hover:bg-gradient-to-r hover:from-orange/[0.07] hover:to-orange/[0.02] hover:pl-2 sm:pr-12"
                >
                  <div className="flex items-start gap-4 md:gap-6">
                    <span className="shrink-0 font-barlow text-sm font-black tabular-nums text-orange/90 transition-all duration-300 ease-out group-hover/row:text-orange group-hover/row:scale-105">
                      {row.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-barlow text-base font-bold uppercase leading-snug tracking-wide text-[#1E1801] md:text-lg">
                        {row.title}
                      </h3>
                      <p className="mt-1.5 max-w-md font-barlow text-sm font-normal leading-relaxed text-[#1E1801]/70">
                        {row.desc}
                      </p>
                    </div>
                    <ArrowRight
                      className="absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 shrink-0 text-orange transition-transform duration-300 ease-out group-hover/row:translate-x-1.5"
                      strokeWidth={2}
                      aria-hidden
                    />
                  </div>
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={rowItem}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="relative z-[1] mt-8 md:mt-10"
          >
            <SplitCta href="/experiences">BOOK YOUR EXPERIENCE</SplitCta>
          </motion.div>
        </motion.div>

        {/* RIGHT — Pro & corporate: same row pattern as left (no inset cards) */}
        <motion.div
          className={`relative flex flex-col overflow-hidden bg-[#1E1801] lg:border-l lg:border-white/[0.08] ${colPad}`}
          variants={slideFromRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          <motion.span
            variants={tagReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="relative z-[1] mb-8 font-barlow text-xs font-bold uppercase tracking-[0.35em] text-orange lg:mb-10"
          >
            PRO & CORPORATE
          </motion.span>

          <motion.ul
            className="relative z-[1] flex flex-col"
            variants={listStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            {proItems.map((item) => (
              <motion.li key={item.num} variants={rowItem} className="last:[&>a]:border-b-0">
                <Link
                  href="/experiences"
                  className="group/pro relative block border-b border-white/[0.06] py-6 pr-10 transition-[padding,background] duration-300 ease-out hover:bg-white/[0.06] hover:pl-2 sm:pr-12"
                >
                  {/* Orange left rail — same idea as hover border, flush with row */}
                  <span
                    className="absolute bottom-0 left-0 top-0 w-[3px] origin-left scale-x-0 bg-orange transition-transform duration-300 ease-out group-hover/pro:scale-x-100"
                    aria-hidden
                  />
                  <div className="relative z-[1] flex items-start gap-4 md:gap-6">
                    <span className="shrink-0 pt-0.5 font-barlow text-sm font-black tabular-nums text-orange/90 transition-all duration-300 ease-out group-hover/pro:text-orange group-hover/pro:scale-105">
                      {item.num}
                    </span>
                    <div className="min-w-0 flex-1 pr-6">
                      <h3 className="font-barlow text-base font-bold uppercase leading-snug tracking-wide text-[#FFF6CF] md:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-md font-barlow text-sm font-normal leading-relaxed text-[#FFF6CF]/70">
                        {item.body}
                      </p>
                    </div>
                    <ArrowRight
                      className="absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 shrink-0 text-orange transition-transform duration-300 ease-out group-hover/pro:translate-x-1.5"
                      strokeWidth={2}
                      aria-hidden
                    />
                  </div>
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={rowItem}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="relative z-[1] mt-8 md:mt-10"
          >
            <SplitCta href="/experiences">EXPLORE CORPORATE</SplitCta>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
