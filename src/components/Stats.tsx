"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 12, suffix: "+", label: "Countries sourced" },
  { value: 240, suffix: "k", label: "Cups served" },
  { value: 98, suffix: "%", label: "Single origin" },
  { value: 4, suffix: " awards", label: "International awards" },
];

function CountUp({ to, suffix, inView }: { to: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const duration = 2000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * to));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="experience" className="relative py-24 md:py-36 px-4 md:px-12 overflow-hidden">
      {/* BG accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, #1a1410 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative">
        <motion.p
          className="text-xs tracking-[0.5em] uppercase mb-16 text-center"
          style={{ color: "#8a6f42" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          By The Numbers
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ background: "#1a1410" }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center justify-center py-16 px-6 text-center"
              style={{ background: "#0d0a07" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="text-[clamp(3rem,6vw,5.5rem)] font-black tracking-tighter leading-none tabular-nums"
                style={{ color: "#c8a96e" }}
              >
                <CountUp to={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <p className="mt-3 text-xs tracking-widest uppercase font-light" style={{ color: "#8a6f42" }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
