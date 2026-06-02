"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const text =
  "We are not just a coffee brand. We are a ritual. Born in the highlands, brewed with intention, served with soul. Every cup is a conversation between earth, water, fire, and the hands that care.";

export default function AboutReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.3"],
  });

  const words = text.split(" ");

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative py-32 md:py-48 px-8 md:px-20 max-w-6xl mx-auto"
    >
      {/* Label */}
      <motion.p
        className="text-xs tracking-[0.5em] uppercase mb-12"
        style={{ color: "#8a6f42" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Our Story
      </motion.p>

      {/* Word-by-word reveal */}
      <p className="text-[clamp(1.6rem,3.5vw,3rem)] font-light tracking-tight leading-[1.15]" style={{ color: "#f5efe6" }}>
        {words.map((word, i) => {
          const start = i / words.length;
          const end = (i + 1) / words.length;
          return (
            <Word
              key={i}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </p>

      {/* Decorative line */}
      <motion.div
        className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 hidden md:flex"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <div className="w-px h-20" style={{ background: "linear-gradient(to bottom, transparent, #c8a96e)" }} />
        <span className="text-[10px] tracking-[0.5em] uppercase" style={{ color: "#8a6f42", writingMode: "vertical-rl" }}>
          Since 2024
        </span>
        <div className="w-px h-20" style={{ background: "linear-gradient(to bottom, #c8a96e, transparent)" }} />
      </motion.div>
    </section>
  );
}

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: any;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color = useTransform(progress, range, ["#3a2e22", "#f5efe6"]);

  return (
    <motion.span
      className="inline-block mr-[0.3em]"
      style={{ opacity, color }}
    >
      {word}
    </motion.span>
  );
}
