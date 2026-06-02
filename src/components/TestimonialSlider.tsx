"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const testimonials = [
  {
    quote: "Golda completely redefined what I thought coffee could be. The Toraja blend is nothing short of transcendent.",
    author: "Amara Singh",
    role: "Head Barista, Jakarta",
    index: "01",
  },
  {
    quote: "I've had coffee on four continents. Golda sits at the top. It's not just a drink, it's a meditation.",
    author: "Luca Morretti",
    role: "Coffee Critic, Milan",
    index: "02",
  },
  {
    quote: "The cold brew changed my mornings. Clean, bright, honest. This is what coffee was always meant to taste like.",
    author: "Yuki Tanaka",
    role: "Chef & Restaurateur, Tokyo",
    index: "03",
  },
  {
    quote: "Every detail — the aroma, the pour, the finish — speaks of something rare. Golda is a masterpiece.",
    author: "Fatima Al-Rashid",
    role: "F&B Director, Dubai",
    index: "04",
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((c) => (c + dir + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => go(1), 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const variants: Variants = {
    enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
    exit: (d: number) => ({
      x: d > 0 ? "-60%" : "60%",
      opacity: 0,
      transition: { duration: 0.7, ease: EASE },
    }),
  };

  const t = testimonials[current];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: "#0a0806" }}>
      {/* Label */}
      <div className="flex items-center justify-between px-8 md:px-16 pt-20 pb-10">
        <p className="text-xs tracking-[0.5em] uppercase" style={{ color: "#8a6f42" }}>
          What people say
        </p>
        <p className="text-xs tracking-widest tabular-nums" style={{ color: "#8a6f42" }}>
          {String(current + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
        </p>
      </div>

      {/* Slide area */}
      <div className="flex-1 relative flex items-center px-8 md:px-16 overflow-hidden">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full"
          >
            {/* Big quote mark */}
            <div
              className="text-[12rem] leading-none font-black opacity-5 select-none mb-4 -mt-16"
              style={{ color: "#c8a96e" }}
            >
              "
            </div>
            <blockquote
              className="font-light tracking-tight leading-[1.1]"
              style={{ fontSize: "clamp(1.8rem,4vw,3.8rem)", color: "#f5efe6", maxWidth: "900px" }}
            >
              {t.quote}
            </blockquote>
            <div className="mt-10 flex items-center gap-4">
              <div className="w-8 h-px" style={{ background: "#c8a96e" }} />
              <div>
                <p className="text-sm font-semibold" style={{ color: "#f5efe6" }}>
                  {t.author}
                </p>
                <p className="text-xs tracking-wider" style={{ color: "#8a6f42" }}>
                  {t.role}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 px-8 md:px-16 pb-16">
        <button
          onClick={() => { go(-1); if (intervalRef.current) clearInterval(intervalRef.current); intervalRef.current = setInterval(() => go(1), 5000); }}
          className="w-14 h-14 border flex items-center justify-center transition-all duration-300 hover:bg-[#c8a96e] hover:border-[#c8a96e] hover:text-[#0d0a07] group"
          style={{ borderColor: "#2a2420", color: "#8a6f42" }}
          aria-label="Previous"
        >
          ←
        </button>
        <button
          onClick={() => { go(1); if (intervalRef.current) clearInterval(intervalRef.current); intervalRef.current = setInterval(() => go(1), 5000); }}
          className="w-14 h-14 border flex items-center justify-center transition-all duration-300 hover:bg-[#c8a96e] hover:border-[#c8a96e] hover:text-[#0d0a07]"
          style={{ borderColor: "#2a2420", color: "#8a6f42" }}
          aria-label="Next"
        >
          →
        </button>

        {/* Progress dots */}
        <div className="flex gap-2 ml-auto">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className="relative h-px overflow-hidden transition-all duration-300"
              style={{ width: i === current ? 40 : 20, background: "#2a2420" }}
            >
              {i === current && (
                <motion.div
                  className="absolute inset-0"
                  style={{ background: "#c8a96e" }}
                  layoutId="testimonial-dot"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
