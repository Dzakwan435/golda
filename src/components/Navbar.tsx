"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent, Variants } from "framer-motion";

const navLinks = [
  { label: "Story", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Visit", href: "#cta" },
];

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 40);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const menuVariants: Variants = {
    closed: {
      clipPath: "inset(0 0 100% 0)",
      transition: { duration: 0.7, ease: EASE },
    },
    open: {
      clipPath: "inset(0 0 0% 0)",
      transition: { duration: 0.7, ease: EASE },
    },
  };

  const linkVariants: Variants = {
    closed: { y: "110%", opacity: 0 },
    open: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: EASE, delay: 0.15 + i * 0.08 },
    }),
  };

  return (
    <>
      {/* Header bar */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-6 md:px-12"
        style={{ height: 72 }}
        animate={{
          backgroundColor:
            scrolled && !open ? "rgba(13,10,7,0.85)" : "transparent",
        }}
        transition={{ duration: 0.4 }}
      >
        <a href="#" className="flex items-center gap-2">
          <span
            className="text-2xl font-black tracking-tighter leading-none"
            style={{ color: "#c8a96e" }}
          >
            GOLDA
          </span>
          <span
            className="w-1 h-1 rounded-full mt-auto mb-1"
            style={{ background: "#c8a96e" }}
          />
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="relative w-12 h-12 flex flex-col items-center justify-center gap-1.5"
          aria-label="Toggle menu"
        >
          <motion.span
            className="block w-6 h-px origin-center"
            style={{ background: "#c8a96e" }}
            animate={open ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          />
          <motion.span
            className="block w-4 h-px self-start"
            style={{ background: "#c8a96e" }}
            animate={open ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-6 h-px origin-center"
            style={{ background: "#c8a96e" }}
            animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          />
        </button>
      </motion.header>

      {/* Fullscreen overlay */}
      <motion.div
        className="fixed inset-0 z-[499] flex flex-col justify-between px-8 md:px-16 py-24"
        style={{ background: "#0d0a07" }}
        initial="closed"
        animate={open ? "open" : "closed"}
        variants={menuVariants}
      >
        <nav className="flex flex-col gap-2 mt-8">
          {navLinks.map((link, i) => (
            <div key={link.label} className="overflow-hidden">
              <motion.a
                href={link.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-6 py-3 border-b border-white/5 hover:border-white/20 transition-colors duration-300"
                custom={i}
                variants={linkVariants}
              >
                <span
                  className="text-xs font-light tracking-widest"
                  style={{ color: "#8a6f42" }}
                >
                  0{i + 1}
                </span>
                <span
                  className="text-[clamp(3rem,8vw,7rem)] font-black tracking-tighter leading-none transition-all duration-500 group-hover:pl-6"
                  style={{ color: "#f5efe6" }}
                >
                  {link.label}
                </span>
                <span
                  className="text-[clamp(3rem,8vw,7rem)] font-black tracking-tighter leading-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-auto"
                  style={{ color: "#c8a96e" }}
                >
                  →
                </span>
              </motion.a>
            </div>
          ))}
        </nav>

        {/* Bottom row */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-8"
          custom={navLinks.length}
          variants={linkVariants}
        >
          <div className="flex flex-col gap-1">
            <span
              className="text-xs tracking-widest uppercase mb-3"
              style={{ color: "#8a6f42" }}
            >
              Follow Us
            </span>
            {["Instagram", "TikTok", "X / Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-sm font-light hover:pl-2 transition-all duration-300"
                style={{ color: "#f5efe6" }}
              >
                {s}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-1">
            <span
              className="text-xs tracking-widest uppercase mb-3"
              style={{ color: "#8a6f42" }}
            >
              Contact
            </span>
            <a
              href="mailto:hello@golda.coffee"
              className="text-sm font-light"
              style={{ color: "#f5efe6" }}
            >
              hello@golda.coffee
            </a>
            <a
              href="tel:+62811234567"
              className="text-sm font-light"
              style={{ color: "#f5efe6" }}
            >
              +62 811 234 567
            </a>
          </div>
          <p
            className="text-xs font-light tracking-widest"
            style={{ color: "#8a6f42" }}
          >
            © GOLDA COFFEE 2026
          </p>
        </motion.div>
      </motion.div>
    </>
  );
}
