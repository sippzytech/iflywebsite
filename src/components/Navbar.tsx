"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll } from "framer-motion";
import MagneticButton from "./MagneticButton";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/#experience" },
  { label: "Safety", href: "/#why-ifly" },
  { label: "Locations", href: "/#venue-scouting" },
  { label: "Coaching", href: "/#coaching" },
  { label: "Book Now", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const { scrollY } = useScroll();
  const pathname = usePathname();

  useEffect(() => {
    return scrollY.on("change", (y) => setScrolled(y > 60));
  }, [scrollY]);

  // On pages other than the homepage hero, always show the solid/dark nav
  // so the links stay readable on light backgrounds.
  const solid = scrolled || pathname !== "/";

  // Track which section is currently in view by scroll position.
  // We watch the section whose top is closest to (but past) the navbar bottom.
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const ids = navLinks
      .filter((l) => l.href.startsWith("/#"))
      .map((l) => l.href.slice(2));

    const compute = () => {
      // If near the very top, no section is active (Home is).
      if (window.scrollY < 120) {
        setActiveSection("");
        return;
      }

      // If near the bottom, lock to the last section.
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      const navOffset = 120; // navbar + a bit of breathing room
      let current = "";
      let currentTop = -Infinity;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const top = rect.top - navOffset;
        // pick the last section whose top has passed the nav line
        if (top <= 0 && top > currentTop) {
          currentTop = top;
          current = id;
        }
      }

      if (nearBottom && ids.length) {
        for (let i = ids.length - 1; i >= 0; i--) {
          if (document.getElementById(ids[i])) {
            current = ids[i];
            break;
          }
        }
      }

      setActiveSection(current);
    };

    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    window.addEventListener("hashchange", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
      window.removeEventListener("hashchange", compute);
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" && !activeSection;
    }
    if (href.startsWith("/#")) {
      return pathname === "/" && activeSection === href.slice(2);
    }
    return pathname === href || pathname?.startsWith(href + "/");
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: solid ? "rgba(30,24,1,0.96)" : "transparent",
        backdropFilter: solid ? "blur(12px)" : "none",
        borderBottom: solid ? "1px solid rgba(255,104,24,0.15)" : "none",
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-ifly-white font-barlow font-black text-2xl tracking-wider uppercase">
            i<span className="text-orange">FLY</span>
          </span>
        </Link>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`relative font-barlow font-bold text-sm tracking-widest uppercase transition-colors duration-200 ${
                    active
                      ? "text-orange"
                      : "text-ifly-white/80 hover:text-orange"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-orange transition-transform duration-300 ease-out ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <MagneticButton>
          <Link
            href="/contact"
            className="bg-orange text-ifly-white font-barlow font-black text-sm tracking-widest uppercase px-7 py-3 block hover:bg-orange/90 transition-colors"
          >
            Sign In
          </Link>
        </MagneticButton>
      </div>
    </motion.nav>
  );
}
