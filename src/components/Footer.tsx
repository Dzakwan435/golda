"use client";
import { motion } from "framer-motion";

const links = ["Story", "Menu", "Experience", "Visit"];
const socials = ["Instagram", "TikTok", "X / Twitter"];

export default function Footer() {
  return (
    <footer className="relative px-8 md:px-16 py-20 overflow-hidden" style={{ background: "#070503" }}>
      {/* Top border */}
      <div className="w-full h-px mb-16" style={{ background: "linear-gradient(to right, transparent, #c8a96e40, transparent)" }} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
        {/* Brand */}
        <div>
          <motion.h2
            className="text-5xl font-black tracking-tighter leading-none mb-4"
            style={{ color: "#c8a96e" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            GOLDA
          </motion.h2>
          <p className="text-sm font-light leading-relaxed max-w-xs" style={{ color: "#8a6f42" }}>
            Single origin coffee, roasted in small batches, crafted with intention.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: "#8a6f42" }}>
            Navigate
          </p>
          <ul className="flex flex-col gap-3">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="text-sm font-light transition-all duration-300 hover:pl-3 hover:text-[#c8a96e]"
                  style={{ color: "#f5efe6" }}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: "#8a6f42" }}>
            Connect
          </p>
          <ul className="flex flex-col gap-3 mb-8">
            {socials.map((s) => (
              <li key={s}>
                <a
                  href="#"
                  className="text-sm font-light transition-all duration-300 hover:pl-3 hover:text-[#c8a96e]"
                  style={{ color: "#f5efe6" }}
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="mailto:hello@golda.coffee"
            className="text-sm font-light"
            style={{ color: "#8a6f42" }}
          >
            hello@golda.coffee
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid #1a1410" }}>
        <p className="text-xs font-light tracking-widest" style={{ color: "#3a2e22" }}>
          © 2026 GOLDA COFFEE. ALL RIGHTS RESERVED.
        </p>
        <p className="text-xs font-light" style={{ color: "#3a2e22" }}>
          Crafted with ♥ in Indonesia
        </p>
      </div>

      {/* Large watermark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[20vw] font-black tracking-tighter leading-none select-none pointer-events-none"
        style={{ color: "#f5efe603" }}
      >
        GOLDA
      </div>
    </footer>
  );
}
