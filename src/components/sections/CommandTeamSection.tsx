"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const team = [
  {
    name: "Mukul Ronak Das",
    role: "Founder & CEO",
    src: "https://img1.wsimg.com/isteam/ip/dbf1a193-f1c1-4700-84dc-47a72a0c23d0/MRD%20Pics.png/:/cr=t:7.61%25,l:19.22%25,w:60.24%25,h:60.24%25/rs=w:730,h:730,cg:true,m",
  },
  {
    name: "Rajesh Nandagopal",
    role: "Co-Founder & COO",
    src: "https://img1.wsimg.com/isteam/ip/dbf1a193-f1c1-4700-84dc-47a72a0c23d0/Rajesh1.jpg/:/cr=t:19.35%25,l:26.93%25,w:60.52%25,h:80.65%25/rs=w:730,h:730,cg:true,m",
  },
];

function TeamCard({ member }: { member: typeof team[0] }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 15;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 15;
    setTilt({ x, y });
  };

  return (
    <motion.div
      className="relative aspect-[4/5] overflow-hidden group cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Image src={member.src} alt={member.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ifly-black via-ifly-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

      {/* Text - slides up on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-8"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="font-barlow font-black text-2xl text-ifly-white uppercase tracking-widest">
          {member.name}
        </h3>
        <p className="font-barlow text-orange text-xs tracking-widest uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {member.role}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function CommandTeamSection() {
  return (
    <section id="coaching" className="bg-[#1E1801] py-24 lg:py-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p
          className="tag-label text-orange mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          The People
        </motion.p>
        <motion.h2
          className="section-heading text-ifly-white font-barlow mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          The Command Team
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
          {team.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
