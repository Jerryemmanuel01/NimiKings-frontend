"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Home, Sprout, Shovel, Tractor } from "lucide-react";

const agricServices = [
  {
    icon: Home,
    title: "Agricultural Land Sales & Activation",
    desc: "Buy agricultural land from us and we'll till the soil and manage it on your behalf, turning a bare plot into productive farmland instead of leaving it idle.",
  },
  {
    icon: Sprout,
    title: "Farming on Land You Already Own",
    desc: "Already have land, anywhere in Nigeria, that wasn't bought from us? We can still till and farm it for you as a standalone service. No prior purchase required.",
  },
  {
    icon: Shovel,
    title: "Soil Tilling & Land Preparation",
    desc: "Clearing, tilling, and preparing raw or overgrown land so it's ready for planting: the groundwork every productive farm depends on.",
  },
  {
    icon: Tractor,
    title: "Farm Management & Harvest Partnership",
    desc: "Ongoing crop management through to harvest, with regular updates, so you can be a hands-off landowner while your land earns.",
  },
];

export default function AgriculturePage() {
  return (
    <div className="bg-[#FAF9F5] text-[#1C1916] min-h-screen">
      {/* 1. HERO */}
      <PageHero
        label="Agriculture"
        title="Idle land is wasted legacy. We put it to work."
        description="Whether you bought your land from us or already own it, anywhere in Nigeria, our agriculture arm tills the soil, manages the farming, and turns dormant ground into productive, income-generating land."
        bgImage="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1800&q=90"
        actions={
          <>
            <Link
              href="/contact"
              className="btn btn-gold btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-lg hover:-translate-y-[1px]"
            >
              Activate My Land
            </Link>
            <a
              href="#services"
              className="btn btn-ghost-white btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base text-white/90 border border-white/35 hover:border-white/70 hover:bg-white/10 transition-all"
            >
              See Our Services
            </a>
          </>
        }
      />

      {/* 2. SERVICES SECTION */}
      <section id="services" className="py-20 sm:py-24 bg-[#FAF9F5]" aria-label="Agriculture services">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[680px] mx-auto mb-16"
          >
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
              What We Do
            </span>
            <h2 className="section-title text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em] mb-4">
              Two paths onto the land.
            </h2>
            <p className="section-subtitle text-lg text-[#5A5651] leading-[1.78]">
              You don&apos;t have to have bought land from Nimi Kings to use our farming service, but if you did, we&apos;ll activate it for you as part of the relationship.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {agricServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white border border-[#E8E4DC] border-l-[3px] border-l-transparent hover:border-l-[#C9A84C] rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 text-[#C9A84C] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <Icon className="w-[22px] h-[22px] stroke-[1.5]" />
                  </div>
                  <h4 className="text-xl font-bold font-sans text-[#1C1916] tracking-[-0.01em]">
                    {service.title}
                  </h4>
                  <p className="text-sm text-[#5A5651] leading-[1.78]">
                    {service.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CTA GOLD BAND */}
      <CtaBand
        title="Have land sitting idle?"
        description="Tell us where it is and what state it's in, purchased from us or not, and we'll tell you what it can become."
        primaryText="Talk to Our Agriculture Team"
        primaryHref="/contact"
      />
    </div>
  );
}
