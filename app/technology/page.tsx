"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Check, Shield, Search } from "lucide-react";

export default function TechnologyPage() {
  return (
    <div className="bg-[#FAF9F5] text-[#1C1916] min-h-screen">
      {/* 1. HERO */}
      <PageHero
        label="Technology"
        title="Technology works quietly behind everything we do."
        description="From matching buyers to the right property, to keeping construction projects on track, to planning what to plant and when, we use technology to make our work faster and more reliable. We don't publish how it works. We just make sure it works."
        bgImage="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1800&q=90"
      />

      {/* 2. BRIEF VALUE STRIP */}
      <section className="py-20 sm:py-24 bg-[#FAF9F5]" aria-label="What technology gives you">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white border border-[#E8E4DC] border-l-[3px] border-l-transparent hover:border-l-[#C9A84C] rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <Check className="w-[22px] h-[22px] stroke-[1.5]" />
              </div>
              <h4 className="text-xl font-bold font-sans text-[#1C1916] tracking-[-0.01em]">
                Faster Verification
              </h4>
              <p className="text-sm text-[#5A5651] leading-[1.78]">
                Title checks and document reviews that used to take weeks move quicker, without cutting corners.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white border border-[#E8E4DC] border-l-[3px] border-l-transparent hover:border-l-[#C9A84C] rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <Shield className="w-[22px] h-[22px] stroke-[1.5]" />
              </div>
              <h4 className="text-xl font-bold font-sans text-[#1C1916] tracking-[-0.01em]">
                Safer Transactions
              </h4>
              <p className="text-sm text-[#5A5651] leading-[1.78]">
                Every deal is cross-checked before money changes hands, catching problems early.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white border border-[#E8E4DC] border-l-[3px] border-l-transparent hover:border-l-[#C9A84C] rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <Search className="w-[22px] h-[22px] stroke-[1.5]" />
              </div>
              <h4 className="text-xl font-bold font-sans text-[#1C1916] tracking-[-0.01em]">
                Smarter Matching
              </h4>
              <p className="text-sm text-[#5A5651] leading-[1.78]">
                Clients get matched to the right property, contractor, or farming plan for their brief and budget.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CTA GOLD BAND */}
      <CtaBand
        title="Curious how it applies to your project?"
        description="Talk to our team about your real estate, construction, or agriculture plans."
        primaryText="Get in Touch"
        primaryHref="/contact"
      />
    </div>
  );
}
