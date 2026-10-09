"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1.0] as const,
    },
  },
};

export function HeroSection() {
  return (
    <section className="hero relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#0D1118]" aria-label="Hero">
      {/* Background Image Layer with scale & drift animation */}
      <div
        className="hero-img-drift absolute inset-0 bg-cover bg-center pointer-events-none z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=90')",
        }}
        aria-hidden="true"
      />

      {/* Hero Image Dark Gradient Overlay (Exact match to vanilla ::after) */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[rgba(13,17,24,0.52)] to-[rgba(13,17,24,0.78)] pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Hero Content Container */}
      <div className="hero-inner relative z-10 w-full max-w-[740px] mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          className="hero-center w-full flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="hero-headline hero-headline-4 font-serif-display text-[clamp(2.2rem,6vw,3.7rem)] font-normal tracking-[-0.02em] leading-[1.08] text-white mb-6"
          >
            Real Estate.<br />
            <em className="italic text-[#C9A84C]">Construction.</em><br />
            Agriculture.<br />
            Technology.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="hero-sub text-[clamp(1rem,2vw,1.25rem)] text-white/70 leading-[1.78] max-w-[580px] mx-auto mb-8 font-sans font-normal"
          >
            NIMI KINGS operates across real estate, construction, agriculture, and technology, helping you own land safely, build with confidence, and cultivate what you hold, across Nigeria.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="hero-actions flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto"
          >
            <Link
              href="/contact"
              className="btn btn-gold btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base bg-[#0A6033] hover:bg-[#147A43] text-white transition-all duration-200 hover:-translate-y-[1px] shadow-lg active:scale-95 w-full sm:w-auto"
            >
              Book a Consultation
            </Link>
            <Link
              href="/real-estate"
              className="btn btn-ghost-white btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base text-white/90 border border-white/35 hover:border-white/70 hover:bg-white/10 transition-all duration-200 hover:-translate-y-[1px] active:scale-95 w-full sm:w-auto"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
