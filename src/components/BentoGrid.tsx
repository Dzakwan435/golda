"use client";
import { motion } from "framer-motion";

const items = [
  {
    size: "col-span-2 row-span-2",
    label: "Single Origin",
    sub: "Toraja Highlands",
    bg: "#1a1410",
    accent: "#c8a96e",
    large: true,
  },
  {
    size: "col-span-1 row-span-1",
    label: "Espresso",
    sub: "Bold & Rich",
    bg: "#14110d",
    accent: "#e8cc9a",
  },
  {
    size: "col-span-1 row-span-1",
    label: "Cold Brew",
    sub: "12h Steeped",
    bg: "#111009",
    accent: "#c8a96e",
  },
  {
    size: "col-span-1 row-span-2",
    label: "Pour Over",
    sub: "Precision & Clarity",
    bg: "#161209",
    accent: "#e8cc9a",
  },
  {
    size: "col-span-2 row-span-1",
    label: "Ritual Coffee",
    sub: "A daily ceremony in every cup",
    bg: "#0f0c08",
    accent: "#c8a96e",
    wide: true,
  },
];

export default function BentoGrid() {
  return (
    <section id="menu" className="px-4 md:px-12 py-24 md:py-32 max-w-7xl mx-auto">
      <motion.div
        className="flex items-end justify-between mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: "#8a6f42" }}>
            Our Menu
          </p>
          <h2
            className="font-black tracking-tighter leading-none"
            style={{ fontSize: "clamp(2.5rem,6vw,5rem)", color: "#f5efe6" }}
          >
            Crafted for<br />every palate.
          </h2>
        </div>
        <p className="hidden md:block text-sm font-light max-w-xs text-right" style={{ color: "#8a6f42" }}>
          Sourced from the finest farms.<br />Roasted in small batches.
        </p>
      </motion.div>

      <div className="grid grid-cols-3 grid-rows-3 gap-3 md:gap-4" style={{ minHeight: "80vh" }}>
        {items.map((item, i) => (
          <motion.div
            key={i}
            className={`${item.size} relative overflow-hidden rounded-2xl group cursor-pointer`}
            style={{ background: item.bg }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Gradient overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(ellipse at 30% 70%, ${item.accent}15, transparent 70%)` }}
            />

            {/* Corner accent */}
            <motion.div
              className="absolute top-0 right-0 w-16 h-16"
              style={{ background: `linear-gradient(135deg, transparent 50%, ${item.accent}20 50%)` }}
              whileHover={{ scale: 1.5 }}
              transition={{ duration: 0.4 }}
            />

            {/* Content */}
            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
              {item.large && (
                <div
                  className="absolute top-8 left-8 text-[clamp(4rem,8vw,7rem)] font-black tracking-tighter leading-none opacity-5 select-none"
                  style={{ color: item.accent }}
                >
                  G
                </div>
              )}
              <motion.div
                className="w-8 h-px mb-4 opacity-50"
                style={{ background: item.accent }}
                whileHover={{ width: 48, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <p
                className="text-xs tracking-[0.3em] uppercase mb-1 font-light"
                style={{ color: item.accent }}
              >
                {item.sub}
              </p>
              <h3
                className="font-bold tracking-tight"
                style={{
                  fontSize: item.large ? "clamp(1.8rem,3.5vw,3rem)" : "clamp(1.1rem,2vw,1.6rem)",
                  color: "#f5efe6",
                }}
              >
                {item.label}
              </h3>

              {item.wide && (
                <p className="mt-2 text-sm font-light" style={{ color: "#8a6f42" }}>
                  {item.sub}
                </p>
              )}
            </div>

            {/* Hover line bottom */}
            <motion.div
              className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
              style={{ background: item.accent }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
