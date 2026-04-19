"use client";

import type React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const cn = (...arr: Array<string | false | null | undefined>) => arr.filter(Boolean).join(" ");

const STAGGER = 0.035;

/** Per-letter hover roll (duplicate rows slide vertically). */
export const TextRoll: React.FC<{
  children: string;
  className?: string;
  center?: boolean;
}> = ({ children, className, center = false }) => {
  const letters = children.split("");
  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      /* Inline-block + leading-none: clip box height == one letter row so translateY(±100%) lands exactly out of frame */
      className={cn(
        "relative inline-block overflow-hidden whitespace-nowrap align-middle leading-none",
        className,
      )}
      aria-label={children}
    >
      {/* Top row (visible at rest) */}
      <span className="block leading-none">
        {letters.map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (letters.length - 1) / 2)
            : STAGGER * i;
          return (
            <motion.span
              key={`top-${i}`}
              className="inline-block leading-none"
              variants={{ initial: { y: 0 }, hovered: { y: "-100%" } }}
              transition={{ ease: "easeInOut", duration: 0.35, delay }}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          );
        })}
      </span>

      {/* Bottom row (waits below the clip until hover) */}
      <span className="absolute inset-0 block leading-none">
        {letters.map((l, i) => {
          const delay = center
            ? STAGGER * Math.abs(i - (letters.length - 1) / 2)
            : STAGGER * i;
          return (
            <motion.span
              key={`bot-${i}`}
              className="inline-block leading-none"
              variants={{ initial: { y: "100%" }, hovered: { y: 0 } }}
              transition={{ ease: "easeInOut", duration: 0.35, delay }}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          );
        })}
      </span>
    </motion.span>
  );
};

const navigationItems = [
  { name: "Experience", href: "/experiences", description: "" },
  { name: "Locations", href: "/#venue-scouting", description: "" },
  { name: "Franchising", href: "/franchising", description: "" },
  { name: "Journal", href: "/journal", description: "" },
  { name: "Contact", href: "/contact", description: "" },
];

/** Demo / alt nav list using the same roll treatment — optional import on a page */
export const Skiper58: React.FC<{ className?: string }> = ({ className }) => (
  <ul
    className={cn(
      "flex min-h-full w-full flex-1 flex-col items-center justify-center gap-1.5 rounded-2xl px-7 py-3 backdrop-blur-sm",
      className,
    )}
  >
    {navigationItems.map((item, index) => (
      <li className="relative flex flex-col items-center" key={`${item.href}-${index}`}>
        <Link
          href={item.href}
          className="group relative block cursor-pointer select-none"
          aria-label={item.name}
        >
          <TextRoll
            center
            className="font-barlow text-4xl font-extrabold uppercase leading-[0.8] tracking-[-0.03em] text-[#1E1801] transition-colors lg:text-5xl"
          >
            {item.name}
          </TextRoll>
          <div className="mt-1 flex items-center justify-center">
            <span className="text-xs text-neutral-400 transition-colors group-hover:text-neutral-300">
              {item.description}
            </span>
          </div>
          <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-current transition-all duration-300 group-hover:w-full" />
        </Link>
      </li>
    ))}
  </ul>
);
