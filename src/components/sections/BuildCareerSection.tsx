"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "../MagneticButton";
import { TextRoll } from "@/components/ui/text-roll-navigation";

const rollLine =
  "font-barlow font-black uppercase tracking-[-0.02em] leading-none text-[clamp(44px,10vw,112px)] md:text-[clamp(52px,11vw,122px)]";

export default function BuildCareerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "start 0.12"],
  });

  const t = scrollYProgress;

  const opBody = useTransform(t, [0.18, 0.42], [0, 1]);
  const opCta = useTransform(t, [0.32, 0.55], [0, 1]);
  const yBody = useTransform(t, [0.18, 0.42], [28, 0]);
  const yCta = useTransform(t, [0.32, 0.55], [20, 0]);

  return (
    <section ref={sectionRef} className="bg-[#1E1801] py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-[min(92vw,1200px)] text-center">
          <div className="mb-10 flex flex-col items-center gap-0 md:mb-14">
            {reduceMotion ? (
              <>
                <h2 className={`${rollLine} text-cream`}>BUILD YOUR CAREER IN</h2>
                <h2 className={`${rollLine} text-orange`}>INDIA&apos;S MOST EXCITING</h2>
                <h2 className={`${rollLine} text-cream`}>NEW INDUSTRY.</h2>
              </>
            ) : (
              <>
                <TextRoll center className={`${rollLine} text-cream`}>
                  BUILD YOUR CAREER IN
                </TextRoll>
                <TextRoll center className={`${rollLine} text-orange`}>
                  {"INDIA\u2019S MOST EXCITING"}
                </TextRoll>
                <TextRoll center className={`${rollLine} text-cream`}>
                  NEW INDUSTRY.
                </TextRoll>
              </>
            )}
          </div>

          <motion.p
            style={{
              opacity: reduceMotion ? 1 : opBody,
              y: reduceMotion ? 0 : yBody,
            }}
            className="mx-auto mb-10 max-w-2xl text-balance font-barlow text-xl leading-relaxed text-cream/60"
          >
            Join the iFLY India team. We are recruiting for instructors, operations, and
            management roles as we prepare to launch across India&apos;s top cities.
          </motion.p>

          <motion.div
            style={{
              opacity: reduceMotion ? 1 : opCta,
              y: reduceMotion ? 0 : yCta,
            }}
            className="flex justify-center"
          >
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-block border-2 border-orange px-10 py-5 font-barlow text-sm font-black uppercase tracking-widest text-orange transition-all hover:bg-orange hover:text-ifly-white"
              >
                Join Openings
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
