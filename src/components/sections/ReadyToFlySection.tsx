"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "../MagneticButton";
import { fadeUp, stagger } from "@/lib/motionVariants";

export default function ReadyToFlySection() {
  return (
    <section className="bg-[#1E1801] py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
        >
          <motion.h2 variants={fadeUp} className="hero-title text-ifly-white font-barlow mb-4">
            READY TO i<span className="text-orange">FLY</span> INDIA?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-ifly-white/60 font-barlow text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Private sessions, corporate packages, milestone bookings, careers and franchise
            opportunities — talk to our team today.
          </motion.p>
          <motion.div variants={fadeUp}>
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-block bg-orange text-ifly-white font-barlow font-black text-sm tracking-widest uppercase px-12 py-6 hover:bg-orange/90 transition-colors"
              >
                Get In Touch
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
