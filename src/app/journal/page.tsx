"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motionVariants";

const articles = [
  {
    slug: "aero-physics",
    date: "April 2025",
    category: "Science",
    title: "Decoding the Aero Physics of Your Experience",
    excerpt: "What actually happens inside a recirculating wind tunnel, and how does your body respond to true free-fall conditions without the altitude?",
    src: "https://placehold.co/800x500/0A0A0A/FF6818?text=Aero+Physics",
  },
  {
    slug: "motion-to-pro",
    date: "March 2025",
    category: "Training",
    title: "From Motion to Pro: Training for Performance",
    excerpt: "How serious flyers are using indoor skydiving tunnels to accelerate their progression from recreational to competitive.",
    src: "https://placehold.co/800x500/1E1801/FFF6CF?text=Training",
  },
  {
    slug: "experience-economy",
    date: "February 2025",
    category: "Industry",
    title: "The Experience Economy: Why Indoor Skydiving is the Next Big Thing",
    excerpt: "India's experiential economy is booming. Here's why indoor skydiving is perfectly positioned to capture the next generation of thrill-seekers.",
    src: "https://placehold.co/800x500/FF6818/FFFFFF?text=Experience+Economy",
  },
];

export default function JournalPage() {
  return (
    <main className="bg-cream min-h-screen">
      <section className="pt-40 pb-20 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p className="tag-label text-orange mb-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          Stories & Insight
        </motion.p>
        <motion.h1 className="hero-title text-neutral-900 font-barlow"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          THE JOURNAL
        </motion.h1>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-32">
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          initial="hidden" animate="visible" variants={stagger}>
          {articles.map((art) => (
            <motion.article key={art.slug} variants={fadeUp} whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
              <Link href={`/journal/${art.slug}`} className="block group">
                <div className="relative aspect-[16/10] overflow-hidden mb-6">
                  <Image src={art.src} alt={art.title} fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="tag-label text-orange">{art.category}</span>
                  <span className="text-neutral-300 font-barlow text-xs">•</span>
                  <span className="font-barlow text-neutral-400 text-xs tracking-widest">{art.date}</span>
                </div>
                <h2 className="font-barlow font-bold text-neutral-900 text-xl uppercase leading-tight mb-3 group-hover:text-orange transition-colors">
                  {art.title}
                </h2>
                <p className="text-neutral-500 font-barlow text-sm leading-relaxed mb-4">{art.excerpt}</p>
                <span className="font-barlow font-bold text-orange/60 text-sm tracking-widest uppercase group-hover:text-orange transition-colors">
                  Read Article →
                </span>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </main>
  );
}
