"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current!;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
  };

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  return (
    <button
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="group relative inline-flex items-center gap-4 px-12 py-6 overflow-hidden"
      style={{
        background: "#c8a96e",
        color: "#0d0a07",
        transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1)",
      }}
    >
      <span className="relative z-10 text-sm font-bold tracking-[0.3em] uppercase">
        {children}
      </span>
      <span className="relative z-10 text-lg transition-transform duration-300 group-hover:translate-x-2">→</span>
      {/* Hover fill */}
      <span
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "#e8cc9a" }}
      />
    </button>
  );
}

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <section ref={ref} id="cta" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated BG */}
      <motion.div
        className="absolute inset-0"
        style={{ y, scale }}
      >
        {/* Gradient layers */}
        <div className="absolute inset-0" style={{ background: "#0a0806" }} />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(ellipse 60% 60% at 30% 40%, #1a1008 0%, transparent 70%)",
              "radial-gradient(ellipse 60% 60% at 70% 60%, #1a1008 0%, transparent 70%)",
              "radial-gradient(ellipse 60% 60% at 30% 40%, #1a1008 0%, transparent 70%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Gold orb */}
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{ width: "40vw", height: "40vw", background: "#c8a96e08" }}
          animate={{
            x: ["5%", "55%", "5%"],
            y: ["10%", "50%", "10%"],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Grain */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          className="text-xs tracking-[0.5em] uppercase mb-8"
          style={{ color: "#8a6f42" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Begin your ritual
        </motion.p>

        <motion.h2
          className="font-black tracking-tighter leading-[0.9] mb-10"
          style={{ fontSize: "clamp(3rem,9vw,8rem)", color: "#f5efe6" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          The best cup<br />
          <span style={{ color: "#c8a96e" }}>of your life</span><br />
          awaits.
        </motion.h2>

        <motion.p
          className="text-base font-light mb-14 max-w-md mx-auto"
          style={{ color: "#8a6f42" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Visit our flagship café or order online and have Golda delivered to your doorstep, fresh and ready.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <MagneticButton>Order Now</MagneticButton>
          <a
            href="#"
            className="text-sm tracking-[0.3em] uppercase underline underline-offset-4 transition-colors duration-300 hover:no-underline"
            style={{ color: "#8a6f42" }}
          >
            Find a location
          </a>
        </motion.div>
      </div>
    </section>
  );
}
