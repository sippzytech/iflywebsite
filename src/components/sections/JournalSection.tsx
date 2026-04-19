"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motionVariants";

const articles = [
  {
    slug: "aero-physics",
    date: "April 2025",
    title: "Decoding the Aero Physics of Your Experience",
    src: "https://placehold.co/600x400/0A0A0A/FF6818?text=Aero+Physics",
  },
  {
    slug: "motion-to-pro",
    date: "March 2025",
    title: "From Motion to Pro: Training for Performance",
    src: "https://placehold.co/600x400/1E1801/FFF6CF?text=Training",
  },
  {
    slug: "experience-economy",
    date: "February 2025",
    title: "The Experience Economy: Why Indoor Skydiving is the Next Big Thing",
    src: "https://placehold.co/600x400/FF6818/FFFFFF?text=Experience+Economy",
  },
];

export default function JournalSection() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.p variants={fadeUp} className="tag-label text-orange mb-4">Latest</motion.p>
          <motion.h2 variants={fadeUp} className="section-heading text-neutral-900 font-barlow mb-16">
            The Journal
          </motion.h2>

          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((art) => (
              <motion.article
                key={art.slug}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Link href={`/journal/${art.slug}`} className="block group">
                  <div className="relative aspect-[3/2] overflow-hidden mb-5">
                    <Image
                      src={art.src}
                      alt={art.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-barlow text-orange text-xs tracking-widest uppercase mb-2">{art.date}</p>
                  <h3 className="font-barlow font-bold text-neutral-900 text-lg uppercase leading-tight group-hover:text-orange transition-colors mb-3">
                    {art.title}
                  </h3>
                  <span className="font-barlow text-orange/60 text-sm tracking-widest uppercase group-hover:text-orange transition-colors">
                    Read →
                  </span>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
