"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

const pillars = [
  {
    num: "01",
    title: "Real Estate",
    label: "01. Real Estate",
    subtitle: "Buy, Sell & Lease Property",
    desc: "End-to-end land and property services: sourcing, verification, leasing, and management, with full document intelligence built in at every step.",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=85",
    href: "/real-estate",
    cta: "Explore Real Estate",
  },
  {
    num: "02",
    title: "Construction",
    label: "02. Construction",
    subtitle: "Build with Precision",
    desc: "From foundations to handover: residential builds, commercial projects, warehouses, and smart estates delivered on schedule and on budget.",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=85",
    href: "/construction",
    cta: "Explore Construction",
  },
  {
    num: "03",
    title: "Agriculture",
    label: "03. Agriculture",
    subtitle: "Cultivate & Activate Land",
    desc: "Buy land from us and we till and manage it for you, or bring us land you already own anywhere in Nigeria, purchased from us or not, and we'll farm it.",
    img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=85",
    href: "/agriculture",
    cta: "Explore Agriculture",
  },
  {
    num: "04",
    title: "Technology",
    label: "04. Technology",
    subtitle: "Powered Behind the Scenes",
    desc: "Technology works quietly behind every transaction, build, and harvest, helping our team move faster and catch problems early.",
    img: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=800&q=85",
    href: "/technology",
    cta: "Explore Technology",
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

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.215, 0.61, 0.355, 1.0] as const,
    },
  },
};

export function PillarsGrid() {
  return (
    <section className="py-24 bg-[#F8F7F4] relative" aria-label="Core pillars">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
            What We Do
          </span>
          <h2 className="text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em] mt-2 mb-4">
            Four arms. One integrated platform.
          </h2>
          <p className="text-base text-[#5A5651] leading-[1.78]">
            We are not a real estate agency with a website. We are a land, construction, and agriculture company, building the verification discipline, construction capability, and land cultivation service that Nigerian property owners have always needed.
          </p>
        </motion.div>

        {/* 4-Column Grid on Desktop (exact match to vanilla pillars-grid) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((pillar) => (
            <motion.div key={pillar.title} variants={cardVariants} className="h-full">
              <Link
                href={pillar.href}
                className="group bg-white rounded-2xl border border-[#E8E4DC] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between h-full"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0EDE6]">
                  <Image
                    src={pillar.img}
                    alt={pillar.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-2">
                      {pillar.label}
                    </span>
                    <h3 className="text-xl font-normal text-[#1C1916] font-serif-display mb-3 group-hover:text-[#0A6033] transition-colors leading-[1.2]">
                      {pillar.subtitle}
                    </h3>
                    <p className="text-sm text-[#5A5651] leading-[1.6] mb-6">
                      {pillar.desc}
                    </p>
                  </div>

                  {/* CTA Link */}
                  <div className="pt-4 border-t border-[#E8E4DC] flex items-center gap-2 text-xs font-bold text-[#C9A84C]">
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
