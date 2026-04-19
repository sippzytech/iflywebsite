"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  {
    label: "Efficiency",
    value: "3 MINS",
    note: "Average flight duration per session",
    accent: "text-orange",
  },
  {
    label: "Velocity",
    value: "180 KM/H",
    note: "Top wind speed for pro-flyers",
    accent: "text-orange",
  },
  {
    label: "Experience",
    value: "3 YEARS+",
    note: "Pioneering indoor flight legacy in India",
    accent: "text-orange",
  },
];

export default function TunnelSpecsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-12" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="tag-label text-orange mb-3">Tunnel Specs</p>
          <h2 className="section-heading text-brown font-barlow">Performance Snapshot</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="space-y-12">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.55 }}
                className="relative"
              >
                {i === 1 && <div className="absolute -left-5 top-0 bottom-0 w-1 bg-orange/90" />}
                <p className={`font-barlow font-black text-lg tracking-[0.18em] uppercase ${item.accent}`}>{item.label}</p>
                <p className="font-barlow font-black text-brown text-[clamp(46px,9vw,90px)] leading-[1] uppercase mt-2">
                  {item.value}
                </p>
                <p className="font-barlow text-brown/70 text-2xl leading-relaxed mt-2">{item.note}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <Image
              src="https://cdn-production-products.iflyworld.com/STEM_homepage_image_20de81f7fe.webp"
              alt="High flight being flown while tunnel surrounded by STEM class"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
