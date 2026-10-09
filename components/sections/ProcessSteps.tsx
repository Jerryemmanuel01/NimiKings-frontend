"use client";

import { motion, Variants } from "framer-motion";

const processSteps = [
  {
    num: "1",
    title: "Inquire",
    desc: "Submit your brief: property type, location, budget, intended use. No commitment required at this stage.",
  },
  {
    num: "2",
    title: "Consultation",
    desc: "Our team reviews your brief and presents shortlisted options with full context, so you're deciding on facts, not guesswork.",
  },
  {
    num: "3",
    title: "Verification & Match",
    desc: "Full document verification, fraud check, investment scoring, and legal review before any financial commitment.",
  },
  {
    num: "4",
    title: "Transaction / Build",
    desc: "Secure, documented transaction or construction kickoff, with ongoing milestone communication and accountability.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1.0] as const,
    },
  },
};

export function ProcessSteps() {
  return (
    <section className="how-it-works py-24 bg-[#0A6033] relative overflow-hidden" aria-label="How it works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="section-header text-center max-w-3xl mx-auto mb-16"
        >
          <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
            Our Process
          </span>
          <h2 className="text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-white font-serif-display leading-[1.15] tracking-[-0.02em] mt-2 mb-4">
            From first contact to completion.
          </h2>
          <p className="text-base text-white/55 leading-[1.78]">
            A structured process that removes guesswork, protects your capital, and keeps every party accountable throughout.
          </p>
        </motion.div>

        {/* Steps Grid Container */}
        <div className="relative">
          {/* Connecting Progress Line (Desktop) */}
          <div
            className="hidden lg:block absolute top-[28px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-[rgba(201,168,76,0.3)] via-[#C9A84C] to-[rgba(201,168,76,0.3)] z-0 pointer-events-none"
            aria-hidden="true"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="how-steps grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10"
          >
            {processSteps.map((step) => (
              <motion.div
                key={step.num}
                variants={stepVariants}
                className="how-step bg-white/[0.04] border border-white/[0.07] rounded-[28px] p-6 flex flex-col gap-3 transition-all duration-300 hover:bg-white/[0.07] hover:shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:-translate-y-1 h-full"
              >
                {/* Step Number Circle */}
                <div
                  className="how-step-num w-10 h-10 rounded-full bg-[#C9A84C] text-[#0A6033] font-serif-display text-lg font-normal flex items-center justify-center shrink-0 mb-2 shadow-md"
                  aria-hidden="true"
                >
                  {step.num}
                </div>

                {/* Step Title */}
                <h4 className="text-base font-bold text-white font-sans tracking-tight">
                  {step.title}
                </h4>

                {/* Step Description */}
                <p className="text-sm text-white/50 leading-[1.7]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
