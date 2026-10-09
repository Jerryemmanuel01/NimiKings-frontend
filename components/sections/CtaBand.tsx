"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface CtaBandProps {
  title?: string;
  description?: string;
  primaryText?: string;
  primaryHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export function CtaBand({
  title = "Ready to make a smarter property decision?",
  description = "Speak with our team. We respond within one business day.",
  primaryText = "Book a Consultation",
  primaryHref = "/contact",
  secondaryText = "Learn About Us",
  secondaryHref = "/about",
}: CtaBandProps) {
  return (
    <section className="home-cta py-20 bg-[#C9A84C] relative overflow-hidden w-full" aria-label="Call to action">
      <div className="max-w-[1240px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1.0] }}
          className="home-cta-inner flex flex-col md:flex-row items-center justify-between gap-10 flex-wrap"
        >
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-normal font-serif-display leading-[1.15] tracking-[-0.02em] text-[#0A6033]">
              {title}
            </h2>
            <p className="mt-3 text-lg text-[rgba(13,17,24,0.65)] leading-[1.6] font-normal font-sans">
              {description}
            </p>
          </div>

          <div className="home-cta-actions flex flex-wrap items-center justify-center md:justify-end gap-3 shrink-0">
            <Link
              href={primaryHref}
              className="btn btn-dark btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base bg-[#0A6033] hover:bg-[#147A43] text-white transition-all duration-200 hover:-translate-y-[1px] shadow-lg active:scale-95"
            >
              {primaryText}
            </Link>

            {secondaryText && secondaryHref && (
              <Link
                href={secondaryHref}
                className="btn btn-ghost-dark btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base text-[#0A6033] border-1.5 border-[rgba(13,17,24,0.35)] hover:border-[#0A6033] hover:bg-[rgba(13,17,24,0.06)] transition-all duration-200 hover:-translate-y-[1px] active:scale-95"
              >
                {secondaryText}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
