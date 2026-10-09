"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Home, Building2, Warehouse, Sparkles, Hammer, ShieldCheck, UserCheck, FileText, Shield, HardHat, CheckCircle2, MapPin } from "lucide-react";

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1800;
          const start = performance.now();
          const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            setCount(Math.round(easeOut(progress) * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-serif-display text-[3.5rem] font-normal text-[#C9A84C] tracking-tight leading-none mb-3">
      {count}
      {suffix}
    </div>
  );
}

const constructionServices = [
  {
    icon: Home,
    title: "Residential Construction",
    desc: "Bungalows, duplexes, townhouses, and apartment blocks, built to your specification with quality materials and professional finishing, from site clearing to furniture-ready handover.",
  },
  {
    icon: Building2,
    title: "Commercial Construction",
    desc: "Office complexes, retail centres, mixed-use developments, and hospitality builds, designed for functionality, built for longevity, and managed to regulatory standard throughout.",
  },
  {
    icon: Warehouse,
    title: "Warehouses & Industrial",
    desc: "Steel-frame and concrete warehouses, logistics hubs, manufacturing facilities, and cold-store infrastructure, built for heavy operational use from day one.",
  },
  {
    icon: Sparkles,
    title: "Smart Estate Development",
    desc: "Planned residential estates with pre-wired smart home infrastructure, shared utilities, landscaping, and security systems, built as a complete community.",
  },
  {
    icon: Hammer,
    title: "Renovation & Fit-Out",
    desc: "Full renovation of existing structures: structural upgrades, interior fit-out, MEP overhauls, managed to your timeline and budget constraints.",
  },
  {
    icon: ShieldCheck,
    title: "Project Management & Supervision",
    desc: "Already have a contractor? We provide independent project management and supervision: milestone tracking, quality assurance, cost control, and client reporting throughout.",
  },
];

const buildProcess = [
  {
    num: "01",
    icon: UserCheck,
    title: "Consultation",
    desc: "Brief review, site assessment, budget scoping, and project feasibility with preliminary cost estimate.",
  },
  {
    num: "02",
    icon: FileText,
    title: "Design & Planning",
    desc: "Architectural drawings, structural engineering, material selection, Bills of Quantities, and final cost agreement.",
  },
  {
    num: "03",
    icon: Shield,
    title: "Approvals",
    desc: "Planning permits, building approvals, and full regulatory compliance handled with relevant authorities.",
  },
  {
    num: "04",
    icon: HardHat,
    title: "Build",
    desc: "Site mobilisation and phased construction with milestone check-ins, quality inspections, and regular progress reports.",
  },
  {
    num: "05",
    icon: CheckCircle2,
    title: "Handover",
    desc: "Final inspection, snagging resolution, full documentation package, and client walkthrough before keys are handed over.",
  },
];

const projectShowcase = [
  {
    title: "4-Bedroom Detached Duplex",
    category: "Residential",
    location: "Karu, Nasarawa",
    year: "2024",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85",
    desc: "600 sqm, 3-storey, smart home pre-wired. Delivered 6 weeks ahead of schedule with full interior fit-out.",
  },
  {
    title: "Office & Retail Complex",
    category: "Commercial",
    location: "Abuja FCT",
    year: "2025",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=85",
    desc: "1,200 sqm, 5 floors, green build standards. Full MEP installation and fit-out included to handover.",
  },
  {
    title: "Logistics Warehouse",
    category: "Industrial",
    location: "Lokoja, Kogi",
    year: "2025",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=85",
    desc: "2,400 sqm steel frame, cold-store ready. Completed on time and within budget with full MEP services.",
  },
];

export default function ConstructionPage() {
  return (
    <div className="bg-[#FAF9F5] text-[#1C1916] min-h-screen">
      {/* 1. HERO */}
      <PageHero
        label="Construction"
        title="Built to last. Managed to finish."
        description="We deliver residential, commercial, and industrial builds across Nigeria, with project management discipline, transparent timelines, and quality benchmarks enforced at every stage of construction."
        bgImage="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=90"
        actions={
          <>
            <Link
              href="/contact"
              className="btn btn-gold btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-lg hover:-translate-y-[1px]"
            >
              Start Your Project
            </Link>
            <a
              href="#process"
              className="btn btn-ghost-white btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base text-white/90 border border-white/35 hover:border-white/70 hover:bg-white/10 transition-all"
            >
              See Our Process
            </a>
          </>
        }
      />

      {/* 2. WHAT WE BUILD (SERVICES GRID) */}
      <section className="py-20 sm:py-24 bg-[#FAF9F5]" aria-label="Construction services">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[680px] mx-auto mb-16"
          >
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
              What We Build
            </span>
            <h2 className="section-title text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em] mb-4">
              From foundations to handover.
            </h2>
            <p className="section-subtitle text-lg text-[#5A5651] leading-[1.78]">
              We handle every phase of construction: design coordination, regulatory approvals, site management, quality control, so you can focus on what the building will become, not the headache of getting it built.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {constructionServices.map((service, idx) => {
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

      {/* 3. PROCESS STEPS */}
      <section id="process" className="py-20 sm:py-24 bg-white border-t border-b border-[#E8E4DC]" aria-label="Our construction process">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[680px] mx-auto mb-16"
          >
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
              Our Process
            </span>
            <h2 className="section-title text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em] mb-4">
              Five stages. Zero surprises.
            </h2>
            <p className="section-subtitle text-lg text-[#5A5651] leading-[1.78]">
              Every project follows the same structured process, so you always know what&apos;s happening, what&apos;s next, and what it costs before we break ground.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
            {buildProcess.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group flex flex-col items-center text-center gap-4 px-3 relative z-10"
                >
                  <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#C9A84C]">
                    {step.num}
                  </span>
                  <div className="w-14 h-14 rounded-full bg-[#FAF9F5] border-2 border-[#D4CEBC] flex items-center justify-center text-[#6B7280] group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-[#0A6033] transition-all duration-300 shadow-xs flex-shrink-0">
                    <Icon className="w-[22px] h-[22px] stroke-[1.5]" />
                  </div>
                  <h4 className="text-base font-bold text-[#1C1916]">
                    {step.title}
                  </h4>
                  <p className="text-sm text-[#6B7280] leading-[1.6]">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROJECT SHOWCASE */}
      <section className="py-20 sm:py-24 bg-[#FAF9F5]" aria-label="Project showcase">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[680px] mx-auto mb-16"
          >
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
              Project Showcase
            </span>
            <h2 className="section-title text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em] mb-4">
              What we have built.
            </h2>
            <p className="section-subtitle text-lg text-[#5A5651] leading-[1.78]">
              Representative work: replace with actual completed project photography and data.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectShowcase.map((p, idx) => (
              <motion.article 
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="project-card border border-[#E8E4DC] rounded-xl overflow-hidden bg-[#FAF9F5] transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div className="project-img aspect-[3/2] overflow-hidden relative bg-[#E8E4DC]">
                  <Image 
                    src={p.img} 
                    alt={p.title} 
                    fill 
                    className="object-cover transition-transform duration-500 hover:scale-105" 
                  />
                </div>
                <div className="project-body p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="project-type-tag text-[10px] font-bold tracking-[0.10em] uppercase text-[#C9A84C] mb-2">
                      {p.category}
                    </div>
                    <h4 className="font-serif-display text-xl font-normal text-[#1C1916] mb-2">
                      {p.title}
                    </h4>
                    <p className="text-sm text-[#5A5651] leading-[1.7]">
                      {p.desc}
                    </p>
                  </div>
                  <div className="project-meta flex items-center justify-between gap-4 mt-4 pt-4 border-t border-[#E8E4DC] text-xs font-medium text-[#6B7280]">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
                      {p.location}
                    </span>
                    <span>{p.year}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONSTRUCTION STATS DARK BAND */}
      <section className="relative py-20 sm:py-24 bg-[#0A6033] overflow-hidden" aria-label="Construction performance">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80')" }}
          aria-hidden="true" 
        />
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[680px] mx-auto mb-12"
          >
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
              Why NIMI KINGS
            </span>
            <h2 className="text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-white font-serif-display leading-[1.15] mb-4">
              Construction with accountability built in.
            </h2>
            <p className="text-lg text-white/50 leading-[1.78]">
              Nigeria&apos;s construction sector is plagued by incomplete projects and cost overruns. We operate differently.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-8 flex flex-col justify-between"
            >
              <Counter target={95} suffix="%" />
              <h3 className="text-lg font-bold text-white font-sans mb-3">
                On-time delivery
              </h3>
              <p className="text-sm text-white/42 leading-[1.7]">
                Milestone-based project management keeps every build on schedule through proactive issue resolution.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-8 flex flex-col justify-between"
            >
              <Counter target={98} suffix="%" />
              <h3 className="text-lg font-bold text-white font-sans mb-3">
                On-budget completion
              </h3>
              <p className="text-sm text-white/42 leading-[1.7]">
                Detailed Bills of Quantities and locked contractor agreements protect clients from cost variations.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white/[0.04] border border-white/[0.07] rounded-2xl p-8 flex flex-col justify-between"
            >
              <div className="font-serif-display text-[3.5rem] font-normal text-[#C9A84C] tracking-tight leading-none mb-3">
                100%
              </div>
              <h3 className="text-lg font-bold text-white font-sans mb-3">
                Client visibility throughout
              </h3>
              <p className="text-sm text-white/42 leading-[1.7]">
                Regular progress reports, photo documentation, and milestone sign-offs, so you always know where your build is.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. CTA GOLD BAND */}
      <CtaBand
        title="Ready to break ground?"
        description="Tell us about your project and we will provide a detailed consultation and preliminary cost estimate."
        primaryText="Start Your Project"
        primaryHref="/contact"
      />
    </div>
  );
}
