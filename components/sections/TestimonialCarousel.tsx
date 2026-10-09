"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "NIMI KINGS gave me the confidence to invest in land I would never have considered. Their document verification caught an ownership issue the seller wasn't aware of. Professional, data-driven, and completely trustworthy.",
    author: "Adaeze T.",
    role: "Property Investor, Lagos",
    initials: "AT",
  },
  {
    quote:
      "The construction team delivered on time, on budget, and the quality exceeded our expectations. The project dashboard kept me updated. I never had to chase for information once.",
    author: "Kola O.",
    role: "Property Developer, Abuja",
    initials: "KO",
  },
  {
    quote:
      "I came with idle agricultural land and no plan. NIMI KINGS matched me with a commercial farming partner within three months. The land now generates income. A different kind of real estate company.",
    author: "Ibrahim M.",
    role: "Landowner, Kogi State",
    initials: "IM",
  },
];

export function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-24 bg-[#F8F7F4] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
            Testimonials
          </span>
          <h2 className="text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em] mt-2 mb-12">
            What our clients say.
          </h2>
        </motion.div>

        {/* Carousel Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 28 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1.0] }}
          className="bg-white rounded-xl border border-[#E8E4DC] p-8 sm:p-12 relative shadow-lg"
        >
          <div className="flex justify-center gap-1 mb-6 text-[#C9A84C]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#C9A84C]" />
            ))}
          </div>

          <div className="min-h-[160px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <blockquote className="text-base sm:text-xl text-[#1C1916] font-serif-display font-normal italic leading-[1.78] mb-8">
                  "{testimonials[current].quote}"
                </blockquote>

                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0A6033] text-white font-bold flex items-center justify-center text-sm shadow-md">
                    {testimonials[current].initials}
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-[#1C1916]">{testimonials[current].author}</div>
                    <div className="text-xs text-[#5A5651]">{testimonials[current].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-between pt-6 border-t border-[#E8E4DC]">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-[#F8F7F4] hover:bg-[#E8E4DC] text-[#1C1916] transition-colors active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === current ? "w-6 bg-[#C9A84C]" : "w-2 bg-[#E8E4DC]"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full bg-[#F8F7F4] hover:bg-[#E8E4DC] text-[#1C1916] transition-colors active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
