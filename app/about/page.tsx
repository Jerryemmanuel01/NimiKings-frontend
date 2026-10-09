"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Shield, Flame, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-[#FAF9F5] text-[#1C1916] min-h-screen">
      {/* 1. HERO */}
      <PageHero
        label="About NIMI KINGS"
        title="Built on the conviction that African property markets deserve better."
        description="NIMI KINGS is an integrated real estate, construction, and agriculture company operating across Nigeria. We exist to make property transactions safer, buildings better, and land more productive for the people who own it."
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=90"
      />

      {/* 2. VISION SCRIPTURE SECTION */}
      <section className="bg-[#0A6033] py-16 px-4 sm:px-6 lg:px-8" aria-label="Nimi Kings vision">
        <div className="max-w-[1240px] mx-auto flex justify-center">
          <motion.blockquote 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-[760px] w-full border-l-[3px] border-[#C9A84C] px-6 py-6 sm:px-8 sm:py-7 bg-white/[0.06] rounded-r-xl backdrop-blur-md"
          >
            <p className="font-serif-display text-lg sm:text-2xl text-white font-normal italic leading-relaxed mb-4">
              &quot;Then the Lord answered me and said: Write the vision and make it plain on tablets… For the vision is yet for an appointed time… Though it tarries, wait for it; because it will surely come.&quot;
            </p>
            <footer className="text-xs sm:text-sm font-semibold text-[#C9A84C] tracking-wide">
              Habakkuk 2:2-3, the Nimi Kings Vision
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* 3. STORY + SIDEBAR */}
      <section className="py-20 sm:py-24 bg-[#FAF9F5]" aria-label="Our story">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">
            {/* Story Main Column */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-base text-[#5A5651] space-y-6 leading-[1.85]"
            >
              <span className="eyebrow block mb-2">Our Story</span>
              <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-6 text-[#1C1916]">
                Why we&apos;re called Nimi Kings.
              </h2>
              <p>
                &quot;Nimi Kings&quot; was born from a belief that true ownership begins beyond property. It begins with purpose.
              </p>
              <p>
                The name &quot;Nimi&quot; draws from a deep expression in the Igala language meaning &quot;I belong to God&quot; or &quot;God owns me.&quot; It reflects humility, direction, and the understanding that every true builder is first entrusted with a vision greater than themselves.
              </p>
              <p>
                &quot;Kings&quot; represents authority, dominion, and legacy. It speaks to individuals who rise to take responsibility over land, wealth, and opportunity, not just for themselves, but for generations after them.
              </p>
              <p>
                Together, Nimi Kings represents a journey: from surrender to significance, from vision to ownership, from responsibility to legacy. It is not just a real estate company. It is a platform for building landlords, investors, and legacy holders who understand that true wealth rests on both spiritual grounding and strategic dominion.
              </p>
              <p>
                That conviction now shows up as four working arms: Real Estate, Construction, Agriculture, and Technology, each one a different way of turning land into something that lasts. And it stands on solid legal ground: NIMI KINGS is registered with the Corporate Affairs Commission (CAC) and is SCUML-compliant, giving every transaction full legal standing.
              </p>
            </motion.div>

            {/* Sidebar Column */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-5 lg:sticky lg:top-28"
            >
              {/* Card 1: At a Glance */}
              <div className="bg-white border border-[#E8E4DC] rounded-2xl p-6 shadow-sm">
                <h3 className="text-xs font-bold uppercase tracking-[0.10em] text-[#6B7280] mb-4">
                  At a glance
                </h3>
                <div className="divide-y divide-[#E8E4DC]">
                  <div className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-3">
                    <span className="font-serif-display text-4xl font-normal text-[#0A6033] tracking-tight">
                      500+
                    </span>
                    <span className="text-sm text-[#5A5651]">
                      Verified transactions completed
                    </span>
                  </div>
                  <div className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-3">
                    <span className="font-serif-display text-4xl font-normal text-[#0A6033] tracking-tight">
                      40+
                    </span>
                    <span className="text-sm text-[#5A5651]">
                      Construction projects supervised
                    </span>
                  </div>
                  <div className="py-4 first:pt-0 last:pb-0 flex items-baseline gap-3">
                    <span className="font-serif-display text-4xl font-normal text-[#0A6033] tracking-tight">
                      4
                    </span>
                    <span className="text-sm text-[#5A5651]">
                      Active operating states
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Operating States */}
              <div className="bg-white border border-[#E8E4DC] rounded-2xl p-6 shadow-sm">
                <h3 className="text-xs font-bold uppercase tracking-[0.10em] text-[#6B7280] mb-4">
                  We operate in
                </h3>
                <ul className="divide-y divide-[#E8E4DC]">
                  <li className="py-3 first:pt-0 last:pb-0 flex items-center gap-3 text-sm text-[#5A5651]">
                    <span className="w-2 h-2 rounded-full bg-[#C9A84C] flex-shrink-0" aria-hidden="true" />
                    Lagos State
                  </li>
                  <li className="py-3 first:pt-0 last:pb-0 flex items-center gap-3 text-sm text-[#5A5651]">
                    <span className="w-2 h-2 rounded-full bg-[#C9A84C] flex-shrink-0" aria-hidden="true" />
                    Nasarawa State
                  </li>
                  <li className="py-3 first:pt-0 last:pb-0 flex items-center gap-3 text-sm text-[#5A5651]">
                    <span className="w-2 h-2 rounded-full bg-[#C9A84C] flex-shrink-0" aria-hidden="true" />
                    Abuja (FCT)
                  </li>
                  <li className="py-3 first:pt-0 last:pb-0 flex items-center gap-3 text-sm text-[#5A5651]">
                    <span className="w-2 h-2 rounded-full bg-[#C9A84C] flex-shrink-0" aria-hidden="true" />
                    Kogi State
                  </li>
                </ul>
              </div>

              {/* Card 3: Legal Standing */}
              <div className="bg-white border border-[#E8E4DC] rounded-2xl p-6 shadow-sm">
                <h3 className="text-xs font-bold uppercase tracking-[0.10em] text-[#6B7280] mb-4">
                  Legal standing
                </h3>
                <p className="text-sm text-[#5A5651] leading-[1.7]">
                  Registered with the Corporate Affairs Commission (CAC) and compliant with SCUML, the Special Control Unit against Money Laundering, giving every client full legal assurance.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. TEAM PHOTO BAND */}
      <section className="relative h-[500px] overflow-hidden" aria-label="Team at work">
        <Image
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1920&q=80"
          alt="Professional real estate team in a modern office meeting room"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(13,17,24,0.3)] to-[rgba(13,17,24,0.70)] flex items-end p-6 sm:p-12">
          <motion.blockquote 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-[800px] border-l-[3px] border-[#C9A84C] px-6 py-6 sm:px-8 sm:py-7 bg-[#0D1118]/40 backdrop-blur-md rounded-r-xl"
          >
            <p className="font-serif-display text-lg sm:text-xl text-white font-normal italic leading-[1.75] mb-4">
              &quot;The Nigerian property market has enormous potential. It also carries enormous risk if you don&apos;t have the data, the verification capability, and the execution discipline to back every decision. We are building the infrastructure that takes risk off the table so capital can move with confidence.&quot;
            </p>
            <footer className="text-sm font-semibold text-[#C9A84C]">
              Founder, NIMI KINGS
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* 5. VALUES */}
      <section className="py-20 sm:py-24 bg-white border-t border-b border-[#E8E4DC]" aria-label="Our values">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="eyebrow block mb-2">Our Values</span>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl text-[#1C1916]">
              What we actually believe.
            </h2>
            <p className="section-subtitle mt-4 text-[#5A5651] text-base sm:text-lg max-w-2xl mx-auto">
              Not mission statement language. These are the specific positions that shape how we work, who we work with, and what we refuse to compromise on.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Value Card 01 */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-8 flex flex-col gap-4 relative overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <span className="value-num absolute top-4 right-6 font-serif-display text-[5rem] text-[#C9A84C]/10 font-normal leading-none select-none" aria-hidden="true">
                01
              </span>
              <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C]" aria-hidden="true">
                <Shield className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-[#1C1916] leading-snug">
                Trust is earned transaction by transaction.
              </h3>
              <p className="text-sm text-[#5A5651] leading-[1.75]">
                We do not list, sell, or manage any property we have not independently verified. We have turned away business rather than take on unverified inventory. That position protects clients, and it builds the kind of reputation that survives long term in a market where trust is the scarcest commodity.
              </p>
            </motion.div>

            {/* Value Card 02 */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-8 flex flex-col gap-4 relative overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <span className="value-num absolute top-4 right-6 font-serif-display text-[5rem] text-[#C9A84C]/10 font-normal leading-none select-none" aria-hidden="true">
                02
              </span>
              <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C]" aria-hidden="true">
                <Flame className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-[#1C1916] leading-snug">
                Land is a legacy, not just an asset.
              </h3>
              <p className="text-sm text-[#5A5651] leading-[1.75]">
                We treat every parcel, whether sold, built on, or farmed, as something meant to outlast the transaction. That&apos;s why we activate idle land instead of leaving it dormant, and why we think in terms of what a property will mean for the next generation, not just the next sale.
              </p>
            </motion.div>

            {/* Value Card 03 */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-2xl p-8 flex flex-col gap-4 relative overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <span className="value-num absolute top-4 right-6 font-serif-display text-[5rem] text-[#C9A84C]/10 font-normal leading-none select-none" aria-hidden="true">
                03
              </span>
              <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C]" aria-hidden="true">
                <Award className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-bold text-[#1C1916] leading-snug">
                Execution is the only credibility that matters.
              </h3>
              <p className="text-sm text-[#5A5651] leading-[1.75]">
                The Nigerian market has many organisations that speak well. Credibility here is earned by delivery: on time, on budget, and fully documented. We measure ourselves by what we complete, not what we announce. Every project, every transaction, every report is a test of that commitment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. CTA GOLD BAND */}
      <CtaBand
        title="Want to work with us?"
        description="Whether you are buying, building, or looking to farm your land, get in touch and we will find the right entry point."
        primaryText="Get in Touch"
        primaryHref="/contact"
        secondaryText="Explore Services"
        secondaryHref="/real-estate"
      />
    </div>
  );
}
