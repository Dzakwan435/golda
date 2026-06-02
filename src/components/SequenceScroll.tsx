"use client";
import { useEffect, useRef, useCallback, useState } from "react";
import { useScroll, useMotionValueEvent, motion } from "framer-motion";

const TOTAL_FRAMES = 151;

function pad(n: number) {
  return String(n).padStart(3, "0");
}

function MagneticButton() {
  const ref = useRef<HTMLButtonElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current!;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
  };

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  return (
    <button
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="inline-flex items-center gap-3 px-10 py-5 border text-sm font-semibold tracking-[0.3em] uppercase hover:bg-[#c8a96e] hover:text-[#0d0a07]"
      style={{
        borderColor: "#c8a96e",
        color: "#c8a96e",
        transition: "background 0.3s, color 0.3s, transform 0.4s cubic-bezier(0.23,1,0.32,1)",
      }}
    >
      Explore Our Menu
      <span className="text-base">→</span>
    </button>
  );
}

type Align = "left" | "right" | "center";

interface Overlay {
  range: [number, number];
  align: Align;
  title: string;
  sub?: string;
  label: string;
  showCta?: boolean;
}

const overlays: Overlay[] = [
  {
    range: [0, 0.12],
    align: "center",
    label: "Est. 2024 · Single Origin",
    title: "GOLDA\nCOFFEE",
    sub: "Where every cup tells a story of origin, craft, and ritual.",
  },
  {
    range: [0.25, 0.45],
    align: "left",
    label: "The Craft",
    title: "Slow-brewed.\nSun-dried.\nSoul-crafted.",
  },
  {
    range: [0.52, 0.72],
    align: "right",
    label: "The Origin",
    title: "From highlands\nto your hands.\nPure & honest.",
  },
  {
    range: [0.82, 1.0],
    align: "center",
    label: "Begin Your Journey",
    title: "Your ritual\nawaits.",
    showCta: true,
  },
];

function OverlayText({ overlay, progress }: { overlay: Overlay; progress: number }) {
  const [start, end] = overlay.range;
  const peakIn = start + (end - start) * 0.25;
  const peakOut = end - (end - start) * 0.25;

  let opacity = 0;
  let y = 20;

  if (progress >= start && progress < peakIn) {
    const t = (progress - start) / (peakIn - start);
    opacity = t;
    y = 20 * (1 - t);
  } else if (progress >= peakIn && progress < peakOut) {
    opacity = 1;
    y = 0;
  } else if (progress >= peakOut && progress <= end) {
    const t = (progress - peakOut) / (end - peakOut);
    opacity = 1 - t;
    y = -20 * t;
  }

  const isLeft = overlay.align === "left";
  const isRight = overlay.align === "right";
  const isCenter = overlay.align === "center";

  const titleLines = overlay.title.split("\n");

  return (
    <div
      className="absolute w-full px-8 md:px-20 flex"
      style={{
        top: "50%",
        transform: `translateY(calc(-50% + ${y}px))`,
        opacity,
        transition: "none",
        pointerEvents: opacity > 0.5 ? "auto" : "none",
        justifyContent: isLeft ? "flex-start" : isRight ? "flex-end" : "center",
      }}
    >
      <div
        className="max-w-2xl"
        style={{ textAlign: isCenter ? "center" : isRight ? "right" : "left" }}
      >
        <p
          className="text-xs tracking-[0.5em] uppercase mb-4"
          style={{ color: "#c8a96e" }}
        >
          {overlay.label}
        </p>
        <h2
          className="font-black tracking-tighter leading-[0.9]"
          style={{
            fontSize: isCenter && overlay.showCta ? "clamp(2.5rem,6vw,5.5rem)" : "clamp(2.5rem,7vw,6.5rem)",
            color: "#f5efe6",
          }}
        >
          {titleLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h2>
        {overlay.sub && (
          <p
            className="mt-5 text-base font-light tracking-wider"
            style={{ color: "#c8a96e", maxWidth: isCenter ? 380 : "none", margin: isCenter ? "1.25rem auto 0" : "1.25rem 0 0" }}
          >
            {overlay.sub}
          </p>
        )}
        {overlay.showCta && (
          <div className="mt-8 flex justify-center">
            <MagneticButton />
          </div>
        )}
      </div>
    </div>
  );
}

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (!iw || !ih) return;

    // Cover fit
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }, []);

  // Load image refs (already cached by Preloader)
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/sequence/ezgif-frame-${pad(i)}.jpg`;
      imgs.push(img);
    }
    imagesRef.current = imgs;

    const first = imgs[0];
    if (first.complete) {
      drawFrame(0);
    } else {
      first.onload = () => drawFrame(0);
    }
  }, [drawFrame]);

  // Canvas resize
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentFrameRef.current);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawFrame]);

  // Scroll → frame + state
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(v);
    const frameIndex = Math.min(Math.max(Math.round(v * (TOTAL_FRAMES - 1)), 0), TOTAL_FRAMES - 1);
    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
    }
  });

  return (
    <div ref={containerRef} className="relative" style={{ height: "700vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ background: "#0d0a07" }}>
        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          style={{ width: "100%", height: "100%" }}
        />

        {overlays.map((overlay, i) => (
          <OverlayText key={i} overlay={overlay} progress={progress} />
        ))}

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: "#8a6f42" }}
          animate={{ opacity: progress > 0.05 ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs tracking-[0.4em] uppercase">Scroll</span>
          <motion.div
            className="w-px bg-current"
            animate={{ height: [16, 32, 16] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </div>
  );
}
