"use client";
import { fadeUp, stagger } from "@/lib/motionVariants";

import Image from "next/image";
import { motion } from "framer-motion";



export default function WhatAwaitsSection() {
  const small = [
    {
      label: "Helmets & Gear",
      src: "https://img1.wsimg.com/isteam/ip/dbf1a193-f1c1-4700-84dc-47a72a0c23d0/iFLY2.png/:/cr=t:18.1%25,l:0%25,w:29.07%25,h:58.14%25/rs=w:776,h:388,cg:true,m",
    },
    {
      label: "Tunnel Interior",
      src: "https://img1.wsimg.com/isteam/ip/dbf1a193-f1c1-4700-84dc-47a72a0c23d0/iFLY2.png/:/cr=t:5.66%25,l:52.83%25,w:47.17%25,h:94.34%25/rs=w:776,h:388,cg:true,m",
    },
    {
      label: "Flying Positions",
      src: "https://img1.wsimg.com/isteam/ip/dbf1a193-f1c1-4700-84dc-47a72a0c23d0/iFLY3.png/:/cr=t:0%25,l:27.25%25,w:47.17%25,h:94.34%25/rs=w:776,h:388,cg:true,m",
    },
    {
      label: "Instructor",
      src: "https://img1.wsimg.com/isteam/ip/dbf1a193-f1c1-4700-84dc-47a72a0c23d0/blob-3e36828.png/:/cr=t:11.52%25,l:0%25,w:100%25,h:50%25/rs=w:776,h:388,cg:true",
    },
  ];

  return (
    <section id="experience" className="bg-cream py-24 lg:py-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          className="space-y-10 lg:space-y-12"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div variants={fadeUp} className="lg:col-span-7">
              <h2 className="font-barlow font-black text-brown leading-[1.05] tracking-[-0.01em] text-[clamp(34px,4.8vw,68px)] uppercase">
                <span className="whitespace-nowrap">You don&apos;t need a plane.</span>
                <br />
                <span className="whitespace-nowrap">You just need to <span className="text-orange">show</span> up.</span>
              </h2>
            </motion.div>
            <motion.div variants={fadeUp} className="lg:col-span-5 lg:pt-6" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <motion.div variants={fadeUp} className="relative lg:col-span-8 aspect-[16/10] overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
                aria-label="iFLY experience video"
              >
                <source
                  src="/media/ifly-experience.webm"
                  type="video/webm"
                />
              </video>
              <div className="absolute inset-0 bg-brown/30" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="w-16 h-16 rounded-full bg-cream/95 text-brown flex items-center justify-center text-2xl">
                  ▶
                </span>
              </div>
            </motion.div>

            <motion.div variants={stagger} className="lg:col-span-4 grid grid-cols-2 gap-4">
              {small.map((img) => (
                <motion.div key={img.label} variants={fadeUp} className="relative aspect-square overflow-hidden group">
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.p
            variants={fadeUp}
            className="text-neutral-700 font-barlow text-xl leading-relaxed uppercase text-center max-w-4xl mx-auto"
          >
            Witness the kinetic energy of human flight through the lens of our global flyers and local pioneers.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
