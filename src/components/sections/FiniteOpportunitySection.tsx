"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "../MagneticButton";
import { TextRoll } from "@/components/ui/text-roll-navigation";

const rollLine =
  "font-barlow font-black uppercase tracking-[-0.02em] leading-none text-[clamp(44px,10vw,112px)] md:text-[clamp(52px,11vw,122px)]";

export default function FiniteOpportunitySection() {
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
    <section ref={sectionRef} className="bg-cream pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-[min(92vw,1200px)] text-center">
          <div className="mb-10 flex flex-col items-center gap-0 md:mb-14">
            {reduceMotion ? (
              <>
                <h2 className={`${rollLine} text-neutral-900`}>A FINITE NUMBER OF</h2>
                <h2 className={`${rollLine} text-neutral-900`}>FACILITIES.</h2>
                <h2 className={`${rollLine} text-orange`}>AN INFINITE</h2>
                <h2 className={`${rollLine} text-neutral-900`}>OPPORTUNITY.</h2>
              </>
            ) : (
              <>
                <TextRoll center className={`${rollLine} text-neutral-900`}>
                  A FINITE NUMBER OF
                </TextRoll>
                <TextRoll center className={`${rollLine} text-neutral-900`}>
                  FACILITIES.
                </TextRoll>
                <TextRoll center className={`${rollLine} text-orange`}>
                  AN INFINITE
                </TextRoll>
                <TextRoll center className={`${rollLine} text-neutral-900`}>
                  OPPORTUNITY.
                </TextRoll>
              </>
            )}
          </div>

          <motion.p
            style={{
              opacity: reduceMotion ? 1 : opBody,
              y: reduceMotion ? 0 : yBody,
            }}
            className="mx-auto mb-10 max-w-2xl text-balance font-barlow text-xl leading-relaxed text-neutral-500"
          >
            Across the future of India&apos;s adventure wellness audience. Secure operating opportunities for
            serious operators.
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
                href="/franchising"
                className="inline-block bg-orange px-10 py-5 font-barlow text-sm font-black uppercase tracking-widest text-neutral-900 transition-colors hover:bg-orange/90"
              >
                Explore Opportunities
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
