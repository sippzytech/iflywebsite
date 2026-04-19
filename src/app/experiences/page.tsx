"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";
import { fadeUp, stagger } from "@/lib/motionVariants";

const experiences = [
  {
    tag: "First Time",
    title: "First Flight",
    body: "Your very first step into the wind tunnel. Our IBA-certified instructors guide you through every moment — from body position to true free-fall sensation. No experience required. Age 3+.",
    includes: ["60-second tunnel flight", "Pre-flight training", "Flight suit, helmet & goggles", "Digital certificate", "Instructor guided"],
    src: "https://placehold.co/800x600/1E1801/FF6818?text=First+Flight",
  },
  {
    tag: "Groups",
    title: "Groups & Socials",
    body: "Birthday parties, stag dos, college groups, team outings — iFLY India is the experience everyone will be talking about. Groups of 6 or more receive exclusive rates and dedicated instructor time.",
    includes: ["Group packages from 6 people", "Dedicated session time", "Private briefing area", "Group photography", "Flexible scheduling"],
    src: "https://placehold.co/800x600/FF6818/FFFFFF?text=Groups",
  },
  {
    tag: "Professional",
    title: "Corporate & Pro",
    body: "Build elite teams, reward top performers, or push your athletic limits. Our pro programmes are built for serious flyers — from beginner corporate retreats to competitive display training.",
    includes: ["Executive retreat packages", "Silent training slots", "Advanced high-flying programmes", "Private tunnel hire", "Performance tracking"],
    src: "https://placehold.co/800x600/0A0A0A/FFF6CF?text=Corporate",
  },
  {
    tag: "Exclusive",
    title: "Private Hire",
    body: "Exclusive tunnel time. Your session, your rules. Perfect for milestone celebrations, film shoots, athlete training camps, and private coaching sessions.",
    includes: ["Full tunnel exclusivity", "Custom session design", "Bespoke packages", "Film & media access", "VIP treatment"],
    src: "https://placehold.co/800x600/1E1801/FFF6CF?text=Private+Hire",
  },
];

export default function ExperiencesPage() {
  return (
    <main>
      <section className="relative h-[60vh] min-h-[500px] flex items-end pb-20 overflow-hidden">
        <Image src="https://placehold.co/1920x900/0A0A0A/FF6818?text=Experiences"
          alt="iFLY Experiences" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-ifly-black" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <motion.p className="tag-label text-orange mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            All Experiences
          </motion.p>
          <motion.h1 className="hero-title text-ifly-white font-barlow"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            FIND YOUR FLIGHT
          </motion.h1>
        </div>
      </section>

      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-32">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div variants={fadeUp}
                className={`relative aspect-[4/3] overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image src={exp.src} alt={exp.title} fill className="object-cover" />
              </motion.div>

              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <motion.span variants={fadeUp} className="tag-label text-orange block mb-4">{exp.tag}</motion.span>
                <motion.h2 variants={fadeUp} className="section-heading text-neutral-900 font-barlow mb-6">{exp.title}</motion.h2>
                <motion.p variants={fadeUp} className="text-neutral-500 font-barlow text-lg leading-relaxed mb-8">{exp.body}</motion.p>
                <motion.ul variants={stagger} className="space-y-2 mb-10">
                  {exp.includes.map((item) => (
                    <motion.li key={item} variants={fadeUp} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-orange rounded-full flex-shrink-0" />
                      <span className="text-neutral-600 font-barlow text-base">{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div variants={fadeUp}>
                  <MagneticButton>
                    <Link href="/contact"
                      className="inline-block bg-orange text-ifly-white font-barlow font-black text-sm tracking-widest uppercase px-8 py-4 hover:bg-orange/90 transition-colors">
                      Book Now
                    </Link>
                  </MagneticButton>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
