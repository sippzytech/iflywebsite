"use client";

import React from "react";
import { motion } from "framer-motion";

export type Testimonial = {
  text: string;
  image: string;
  name: string;
  role: string;
};

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={["w-full max-w-xs shrink-0", props.className].filter(Boolean).join(" ")}>
      <motion.div
        initial={{ translateY: 0 }}
        animate={{ translateY: "-50%" }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2).fill(0)].map((_, dupIdx) => (
          <React.Fragment key={dupIdx}>
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <div
                key={i}
                className="group relative w-full max-w-xs border border-brown/10 bg-brown p-8 text-cream transition-colors duration-300 hover:border-orange/60"
              >
                <span
                  aria-hidden
                  className="absolute left-6 top-4 font-barlow text-5xl font-black leading-none text-orange/30"
                >
                  &ldquo;
                </span>
                <p className="relative font-barlow text-[15px] leading-relaxed text-cream/85">
                  {text}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    width={40}
                    height={40}
                    src={image}
                    alt={name}
                    loading="lazy"
                    className="h-10 w-10 rounded-full border border-orange/40 object-cover"
                  />
                  <div className="flex flex-col">
                    <div className="font-barlow text-sm font-bold uppercase tracking-wide text-cream">
                      {name}
                    </div>
                    <div className="font-barlow text-xs uppercase tracking-[0.18em] text-orange/80">
                      {role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
