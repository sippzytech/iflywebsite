"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";

const articles: Record<string, { date: string; category: string; title: string; src: string; body: string[] }> = {
  "aero-physics": {
    date: "April 2025",
    category: "Science",
    title: "Decoding the Aero Physics of Your Experience",
    src: "https://placehold.co/1200x600/0A0A0A/FF6818?text=Aero+Physics",
    body: [
      "Inside the recirculating wind tunnel, air moves at speeds of up to 200 km/h, creating a column of wind powerful enough to support a human body in sustained free-fall position. The physics at play are the same ones that govern every real skydive — with one key difference: you never leave the ground.",
      "The tunnel generates lift through Bernoulli's principle. As air accelerates through the narrowed flight chamber, pressure drops, and the relative velocity differential between air and body generates the upward force that keeps you aloft. Your instructor adjusts your body angle and limb position to control altitude, spin, and lateral movement.",
      "What makes iFLY's GEN-910 SR2 tunnel unique is its 14.5-metre diameter flight chamber. Most tunnels are under 5 metres across, forcing flyers into tight, reactive positions. At 14.5 metres, you have genuine airspace — enough for group formations, dynamic transitions, and advanced performance manoeuvres that simply aren't possible elsewhere.",
      "The physiological response to tunnel flying is well-documented. Blood pressure stabilises. Cortisol — the stress hormone — drops after the initial adrenaline spike. Users report the same deep calm reported by freedivers and meditators. The body's vestibular system, responsible for balance and orientation, is fully engaged, creating a state of complete embodied presence.",
    ],
  },
  "motion-to-pro": {
    date: "March 2025",
    category: "Training",
    title: "From Motion to Pro: Training for Performance",
    src: "https://placehold.co/1200x600/1E1801/FFF6CF?text=Training",
    body: [
      "The world's top skydivers don't just train by jumping out of planes. They log hundreds of hours in wind tunnels — refining technique, building muscle memory, and pushing the boundaries of what's possible in controlled, repeatable conditions. iFLY India's professional programme is built on the same training philosophy.",
      "The IBA (International Bodyflight Association) progression system provides a structured curriculum from basic body awareness to advanced dynamic flying. Each level builds on the last — arch position, heading control, backflying, sitflying, and eventually head-down dynamic formations that can reach speeds of over 250 km/h.",
      "What separates tunnel training from other athletic disciplines is the immediacy of feedback. Your instructor is in the tunnel with you, hands-on, providing real-time tactile correction. You feel the difference between a hip that's slightly off-axis and one that's locked — and that proprioceptive awareness translates directly into acceleration.",
      "For India's competitive skydiving community — currently ranked 12th globally by the IBA — the arrival of iFLY represents a step change in training capability. Teams that previously flew to Dubai or Singapore for tunnel time will have a world-class facility on home soil.",
    ],
  },
  "experience-economy": {
    date: "February 2025",
    category: "Industry",
    title: "The Experience Economy: Why Indoor Skydiving is the Next Big Thing",
    src: "https://placehold.co/1200x600/FF6818/FFFFFF?text=Experience+Economy",
    body: [
      "Pine and Gilmore named it in 1998. In 2025, India is living it. The experience economy — defined by consumers spending on doing over having — has quietly reshaped leisure spending in India's tier-1 cities. Premium experiences now command the budgets that once went to luxury goods.",
      "Indoor skydiving sits at a precise intersection of three high-growth vectors: adventure tourism (growing at 22% CAGR), wellness experiences (₹1.3T market), and social media-worthy moments (Gen Z and millennial discretionary spend). It is accessible enough for first-timers and deep enough for serious athletes.",
      "The international data is clear. In markets where iFLY operates — the US, UK, UAE, Singapore — the experience consistently generates among the highest Net Promoter Scores of any leisure attraction. It crosses age groups, income levels, and physical ability in a way that almost no other experience does.",
      "India has approximately 200,000 adventure tourists per year who currently travel internationally for experiences like skydiving, base jumping, and paragliding. iFLY India brings that spend back onshore — and introduces it to the 2 million additional Indians who would fly if the experience were accessible, affordable, and safe.",
    ],
  },
};

export default function ArticlePage() {
  const { slug } = useParams();
  const article = articles[slug as string];

  if (!article) {
    return (
      <main className="bg-cream min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="section-heading text-neutral-900 font-barlow mb-4">Article not found</h1>
          <Link href="/journal" className="text-orange font-barlow tracking-widest uppercase">← Back to Journal</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-cream min-h-screen">
      {/* Hero image */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image src={article.src} alt={article.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-ifly-black" />
      </div>

      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="tag-label text-orange">{article.category}</span>
            <span className="text-neutral-300">•</span>
            <span className="font-barlow text-neutral-400 text-xs tracking-widest">{article.date}</span>
          </div>
          <h1 className="section-heading text-neutral-900 font-barlow mb-12">{article.title}</h1>
          <div className="space-y-8">
            {article.body.map((para, i) => (
              <motion.p
                key={i}
                className="text-neutral-600 font-barlow text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-neutral-200">
            <Link href="/journal" className="font-barlow font-bold text-orange text-sm tracking-widest uppercase hover:text-orange/70 transition-colors">
              ← Back to The Journal
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
