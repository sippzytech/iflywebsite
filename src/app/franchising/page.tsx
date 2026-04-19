"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";
import { fadeUp, stagger } from "@/lib/motionVariants";

const steps = [
  { num: "01", title: "Initial Enquiry", body: "Submit your expression of interest. Our franchise team will reach out within 48 hours." },
  { num: "02", title: "Discovery Call", body: "A detailed call with the iFLY India commercial team to explore fit, location, and investment." },
  { num: "03", title: "Site Assessment", body: "We visit your proposed location and complete our structural and commercial feasibility assessment." },
  { num: "04", title: "Agreement", body: "Franchise agreement signed. Legal, construction and compliance team engaged." },
  { num: "05", title: "Build & Train", body: "Tunnel installation, staff recruitment and IBA instructor certification begins." },
  { num: "06", title: "Launch", body: "Your iFLY facility opens. Our ops team supports your first 90 days on the ground." },
];

const stats = [
  { value: "1.4B+", label: "Population market" },
  { value: "₹2.1T", label: "Adventure tourism market" },
  { value: "0", label: "Existing indoor skydiving facilities" },
  { value: "100+", label: "iFLY tunnels globally" },
];

export default function FranchisingPage() {
  return (
    <main>
      <section className="relative h-[60vh] min-h-[500px] flex items-end pb-20 overflow-hidden">
        <Image src="https://placehold.co/1920x900/0A0A0A/FF6818?text=Franchising"
          alt="iFLY Franchising" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-ifly-black" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <motion.p className="tag-label text-orange mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Partner With Us
          </motion.p>
          <motion.h1 className="hero-title text-ifly-white font-barlow"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            AN INFINITE<br /><span className="text-orange">OPPORTUNITY</span>
          </motion.h1>
        </div>
      </section>

      <section className="bg-[#1E1801] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="text-center">
                <div className="font-barlow font-black text-orange leading-none mb-2"
                  style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>{stat.value}</div>
                <p className="font-barlow text-ifly-white/60 text-xs tracking-widest uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-16"
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            <div>
              <motion.p variants={fadeUp} className="tag-label text-orange mb-4">The Opportunity</motion.p>
              <motion.h2 variants={fadeUp} className="section-heading text-neutral-900 font-barlow mb-6">India is untouched.</motion.h2>
              <motion.p variants={fadeUp} className="text-neutral-500 font-barlow text-lg leading-relaxed mb-6">
                With zero indoor skydiving facilities across a 1.4 billion person market, and an adventure tourism
                sector growing at 22% CAGR, the opportunity is unlike anything else available to serious operators right now.
              </motion.p>
              <motion.p variants={fadeUp} className="text-neutral-500 font-barlow text-lg leading-relaxed">
                iFLY World brings 30 years of operational excellence, brand recognition, and proprietary tunnel technology.
              </motion.p>
            </div>
            <div>
              <motion.p variants={fadeUp} className="tag-label text-orange mb-4">Requirements</motion.p>
              <motion.h2 variants={fadeUp} className="section-heading text-neutral-900 font-barlow mb-6">Venue criteria.</motion.h2>
              <motion.ul variants={stagger} className="space-y-4">
                {["Minimum 1500 sq. ft. footprint","14+ metre ceiling clearance","High footfall commercial location",
                  "Proximity to F&B and retail","Stable structural load capacity","Strong power supply infrastructure"].map((req) => (
                  <motion.li key={req} variants={fadeUp} className="flex items-center gap-3 border-b border-ifly-white/10 pb-4">
                    <span className="w-2 h-2 bg-orange flex-shrink-0" />
                    <span className="text-neutral-600 font-barlow text-base">{req}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#1E1801] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.p className="tag-label text-orange mb-4"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            How It Works
          </motion.p>
          <motion.h2 className="section-heading text-ifly-white font-barlow mb-16"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}>
            Franchise Process
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div key={step.num}
                className="border border-orange/20 p-8 bg-neutral-50"
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ borderColor: "rgba(255,104,24,0.6)", y: -4 }}>
                <span className="font-barlow font-black text-orange/30 text-5xl leading-none block mb-4">{step.num}</span>
                <h3 className="font-barlow font-black text-neutral-900 text-lg uppercase tracking-wide mb-3">{step.title}</h3>
                <p className="text-neutral-500 font-barlow text-sm leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-32 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <motion.h2 className="hero-title text-neutral-900 font-barlow mb-6"
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            READY TO <span className="text-orange">OPERATE?</span>
          </motion.h2>
          <motion.p className="text-neutral-500 font-barlow text-xl leading-relaxed mb-10"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            Submit your enquiry and our commercial team will be in touch within 48 hours.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <MagneticButton>
              <Link href="/contact"
                className="inline-block bg-orange text-ifly-white font-barlow font-black text-sm tracking-widest uppercase px-12 py-6 hover:bg-orange/90 transition-colors">
                Get In Touch
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
