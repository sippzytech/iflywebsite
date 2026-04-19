"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { num: "01", label: "ARRIVE", body: "Check-in at our premium flight lounge 60 minutes prior." },
  { num: "02", label: "GEAR UP", body: "Suited, booted, and ready. High-performance aerodynamic suits provided." },
  { num: "03", label: "BRIEFING", body: "Learn the essential hand signals and body positions from the pros." },
  { num: "04", label: "FLY", body: "Step into the wind. Experience the pure physics of indoor flight." },
  { num: "05", label: "CELEBRATE", body: "Receive your flight certificate and relive the moment via video." },
];

export default function JourneySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="bg-[#1E1801] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p
          className="tag-label text-orange mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Step by step
        </motion.p>
        <motion.h2
          className="section-heading text-ifly-white font-barlow mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Your <span className="text-orange">Journey</span>
        </motion.h2>

        <div ref={ref} className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-orange/20" />
          <motion.div
            className="hidden md:block absolute top-8 left-0 h-px bg-orange"
            initial={{ width: "0%" }}
            animate={inView ? { width: "100%" } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                className="relative pt-0 md:pt-16"
              >
                {/* Dot on line */}
                <motion.div
                  className="hidden md:block absolute top-[18px] left-0 w-4 h-4 rounded-full bg-orange border-2 border-[#1E1801]"
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 300 }}
                />

                <span className="font-barlow font-black text-orange/40 text-5xl leading-none">{step.num}</span>
                <h3 className="font-barlow font-black text-ifly-white text-xl uppercase tracking-widest mt-2 mb-3">
                  {step.label}
                </h3>
                <p className="text-ifly-white/60 font-barlow text-sm leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
