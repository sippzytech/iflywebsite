"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Crown,
  Landmark,
  MapPin,
  Mountain,
  Palmtree,
  Plane,
  Sparkles,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";
import MagneticButton from "../MagneticButton";
import { fadeUp, stagger } from "@/lib/motionVariants";

type City = {
  name: string;
  state: string;
  phase: "01" | "02" | "03";
  status: string;
  icon: LucideIcon;
  flagship?: boolean;
  note?: string;
};

const flagship: City = {
  name: "Bengaluru",
  state: "Karnataka",
  phase: "01",
  status: "The First to Fly",
  icon: Plane,
  flagship: true,
  note: "Kempegowda Airspace",
};

const cities: City[] = [
  { name: "Mumbai", state: "Maharashtra", phase: "01", status: "Opening Soon", icon: Building2 },
  { name: "Delhi NCR", state: "Union Territory", phase: "01", status: "Opening Soon", icon: Landmark },
  { name: "Hyderabad", state: "Telangana", phase: "01", status: "Opening Soon", icon: Sparkles },
  { name: "Chennai", state: "Tamil Nadu", phase: "02", status: "Opening Soon", icon: Waves },
  { name: "Pune", state: "Maharashtra", phase: "02", status: "Opening Soon", icon: Mountain },
  { name: "Ahmedabad", state: "Gujarat", phase: "02", status: "Opening Soon", icon: Building2 },
  { name: "Kolkata", state: "West Bengal", phase: "02", status: "Opening Soon", icon: Wind },
  { name: "Jaipur", state: "Rajasthan", phase: "02", status: "Opening Soon", icon: Crown },
  { name: "Goa", state: "Coastal State", phase: "03", status: "Opening Soon", icon: Palmtree },
];

const cardItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

function PhaseTag({ phase }: { phase: City["phase"] }) {
  return (
    <span className="font-barlow text-[10px] font-black uppercase tracking-[0.25em] text-orange">
      Phase {phase}
    </span>
  );
}

function CityCard({ city }: { city: City }) {
  const Icon = city.icon;
  return (
    <motion.div
      variants={cardItem}
      className="group relative flex h-full flex-col justify-between overflow-hidden border border-brown/10 bg-cream p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange md:p-6"
    >
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-orange transition-transform duration-300 ease-out group-hover:scale-y-100"
      />

      <div className="relative flex items-start justify-between">
        <Icon
          className="h-5 w-5 text-orange transition-transform duration-300 ease-out group-hover:scale-110"
          strokeWidth={1.75}
          aria-hidden
        />
        <PhaseTag phase={city.phase} />
      </div>

      <div className="relative mt-10">
        <h3 className="font-barlow text-xl font-black uppercase leading-none tracking-[-0.01em] text-brown md:text-2xl">
          {city.name}
        </h3>
        <p className="mt-1.5 font-barlow text-[11px] font-bold uppercase tracking-[0.22em] text-orange">
          {city.state}
        </p>
        <p className="mt-4 font-barlow text-[11px] uppercase tracking-[0.2em] text-brown/55">
          {city.status}
        </p>
      </div>
    </motion.div>
  );
}

function FlagshipCard({ city }: { city: City }) {
  const Icon = city.icon;
  return (
    <motion.div
      variants={cardItem}
      className="group relative flex h-full flex-col justify-between overflow-hidden border border-orange/60 bg-cream p-6 md:p-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-orange/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-orange/10 blur-3xl"
      />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 border border-orange/60 px-3 py-1.5 font-barlow text-[10px] font-black uppercase tracking-[0.3em] text-orange">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          Flagship Location
        </span>
        <PhaseTag phase={city.phase} />
      </div>

      <div className="relative mt-auto">
        <Icon className="mb-6 h-8 w-8 text-orange" strokeWidth={1.5} aria-hidden />
        <h3 className="font-barlow text-5xl font-black uppercase leading-[0.9] tracking-[-0.02em] text-brown md:text-6xl lg:text-7xl">
          {city.name}
        </h3>
        <p className="mt-3 font-barlow text-xs font-bold uppercase tracking-[0.3em] text-orange">
          {city.state}
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-brown/15 pt-5">
          <span className="font-barlow text-[10px] uppercase tracking-[0.25em] text-brown/50">
            Status
          </span>
          <span className="font-barlow text-lg italic text-brown">{city.status}</span>
          {city.note ? (
            <span className="mt-3 inline-flex items-center gap-2 font-barlow text-xs uppercase tracking-[0.2em] text-brown/70">
              <MapPin className="h-3.5 w-3.5 text-orange" strokeWidth={2} aria-hidden />
              {city.note}
            </span>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

export default function VenueScoutingSection() {
  return (
    <section id="venue-scouting" className="bg-brown pb-24 pt-16 lg:pb-32 lg:pt-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mb-12 grid grid-cols-1 items-end gap-10 lg:mb-16 lg:grid-cols-2"
        >
          <div>
            <motion.p variants={fadeUp} className="tag-label mb-4 text-orange">
              Locations
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="section-heading mb-0 font-barlow text-cream"
            >
              Venue Scouting
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className="max-w-xl font-barlow text-lg leading-relaxed text-cream/70 lg:justify-self-end"
          >
            We are actively scouting premium venues across India&apos;s tier-1 cities. Each
            facility meets precise structural and spatial standards.
          </motion.p>
        </motion.div>

        {/* City Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={stagger}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4"
        >
          <div className="lg:col-span-2 lg:row-span-2">
            <FlagshipCard city={flagship} />
          </div>

          {cities.map((city) => (
            <CityCard key={city.name} city={city} />
          ))}
        </motion.div>

        {/* Requirements + CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-14 grid grid-cols-1 items-center gap-10 border-t border-cream/10 pt-10 lg:grid-cols-2 lg:gap-16"
        >
          <motion.ul
            variants={stagger}
            className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2"
          >
            {[
              "Minimum 1500 sq. ft. footprint",
              "14+ metre ceiling clearance",
              "High footfall commercial location",
              "Proximity to F&B and retail",
            ].map((req) => (
              <motion.li
                key={req}
                variants={fadeUp}
                className="flex items-center gap-3"
              >
                <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange" />
                <span className="font-barlow text-base text-cream/80">{req}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="lg:justify-self-end">
            <MagneticButton>
              <Link
                href="/franchising"
                className="inline-block bg-orange px-10 py-5 font-barlow text-sm font-black uppercase tracking-widest text-brown transition-colors hover:bg-orange/90"
              >
                Explore In Detail
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
