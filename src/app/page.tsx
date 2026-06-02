"use client";
import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import AboutReveal from "@/components/AboutReveal";
import BentoGrid from "@/components/BentoGrid";
import Stats from "@/components/Stats";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handlePreloadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloadComplete} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Navbar />

        {/* Hero: Sequence scroll */}
        <SequenceScroll />

        {/* All subsequent sections close over the hero with negative top margin */}
        <div className="-mt-[100vh] relative z-10">
          {/* Solid bg so content sits on top properly */}
          <div style={{ background: "#0d0a07" }}>
            <AboutReveal />
            <BentoGrid />
            <Stats />
            <TestimonialSlider />
            <CTASection />
            <Footer />
          </div>
        </div>
      </motion.div>
    </>
  );
}
