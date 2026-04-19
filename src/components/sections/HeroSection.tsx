"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "../MagneticButton";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* BG Video with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          aria-label="iFLY Wind Tunnel"
        >
          <source
            src="https://cdn-production-products.iflyworld.com/2026_March_Website_Hero_Video_final_ecaa331951.webm"
            type="video/webm"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-ifly-black" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-24"
        style={{ opacity }}
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Line 1 */}
          <div className="overflow-hidden">
            <motion.h1
              className="font-barlow font-black uppercase text-cream leading-[0.84] tracking-[-0.01em] text-[clamp(52px,11vw,170px)]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className="text-orange tracking-[0.03em]">INDIA</span> IS ABOUT
            </motion.h1>
          </div>

          {/* Line 2 — orange slam */}
          <div className="overflow-hidden">
            <motion.h1
              className="font-barlow font-black uppercase text-cream leading-[0.84] tracking-[-0.01em] text-[clamp(52px,11vw,170px)] -mt-2"
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              TO FLY
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            className="mt-6 text-ifly-white/80 font-barlow font-normal text-lg md:text-2xl max-w-3xl mx-auto leading-snug"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            iFLY Bharat — India&apos;s first premium indoor skydiving experience.
          </motion.p>

          <motion.p
            className="mt-3 text-ifly-white font-barlow font-bold text-2xl md:text-4xl tracking-[0.2em] uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            Coming Soon.
          </motion.p>

          {/* CTA */}
          <motion.div
            className="mt-10 flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <MagneticButton>
              <Link
                href="/experiences"
                className="inline-block bg-orange text-ifly-white font-barlow font-black text-sm tracking-widest uppercase px-10 py-5 hover:bg-orange/90 transition-colors"
              >
                First Free Flight
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="text-ifly-white/40 font-barlow text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-10 bg-orange"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}
