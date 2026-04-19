"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "../MagneticButton";
import { fadeUp, stagger } from "@/lib/motionVariants";

export default function LoveTheTunnelSection() {
  return (
    <section className="relative py-40 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        aria-label="Indoor skydiving background video"
      >
        <source src="/media/indoor-skydiving-hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/75" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.h2 variants={fadeUp} className="hero-title text-ifly-white font-barlow mb-2">
            LOVE THE TUNNEL?
          </motion.h2>
          <motion.h2 variants={fadeUp} className="hero-title text-orange font-barlow mb-8">
            THE SKY IS LITERALLY THE BETTER.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-ifly-white/70 font-barlow text-xl leading-relaxed mb-10">
            Private sessions, corporate programmes, and milestone bookings all available.
            Reach out to our team and we will find the perfect package for you.
          </motion.p>
          <motion.div variants={fadeUp}>
            <MagneticButton>
              <Link
                href="/experiences"
                className="inline-block bg-orange text-ifly-white font-barlow font-black text-sm tracking-widest uppercase px-10 py-5 hover:bg-orange/90 transition-colors"
              >
                Explore iFLY Experiences
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
