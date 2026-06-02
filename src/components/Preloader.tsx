"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const total = 151;
    let loaded = 0;

    const images: HTMLImageElement[] = [];

    const onLoad = () => {
      loaded++;
      const p = Math.round((loaded / total) * 100);
      setProgress(p);
      if (loaded === total) {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 900);
        }, 300);
      }
    };

    for (let i = 1; i <= total; i++) {
      const img = new Image();
      const num = String(i).padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${num}.jpg`;
      img.onload = onLoad;
      img.onerror = onLoad; // count errors too so we don't hang
      images.push(img);
    }
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center"
          style={{ background: "#0d0a07" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Big brand name */}
          <div className="relative overflow-hidden mb-12">
            <motion.h1
              className="text-[clamp(4rem,12vw,10rem)] font-black tracking-tighter leading-none"
              style={{ color: "#c8a96e" }}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
            >
              GOLDA
            </motion.h1>
          </div>

          {/* Progress bar */}
          <div className="w-48 h-px bg-white/10 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0"
              style={{ background: "#c8a96e" }}
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          {/* Counter */}
          <motion.p
            className="mt-4 text-sm font-light tracking-[0.3em] tabular-nums"
            style={{ color: "#8a6f42" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {String(progress).padStart(3, "0")}%
          </motion.p>

          <motion.p
            className="absolute bottom-10 text-xs tracking-[0.5em] uppercase"
            style={{ color: "#8a6f42" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Loading experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
