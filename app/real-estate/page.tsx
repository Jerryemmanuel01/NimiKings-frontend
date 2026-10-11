"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { MapPin, ShieldCheck, Home, Search, FileText, Building2, Sprout, Briefcase, Check } from "lucide-react";

const realEstateServices = [
  {
    icon: Home,
    title: "Land Sales & Sourcing",
    desc: "Access verified land parcels across Lagos, Nasarawa, Abuja outskirts, and Kogi, each with documented title history, boundary surveys, and full infrastructure context. We don't list unverified plots.",
  },
  {
    icon: Search,
    title: "Property Sourcing",
    desc: "Tell us your brief: budget, location, intended use, and our team matches you with properties ranked by investment value, verified title, and risk rating.",
  },
  {
    icon: ShieldCheck,
    title: "Title & Document Verification",
    desc: "Multi-source cross-referencing of Certificates of Occupancy, gazette records, survey plans, and ownership chains. We flag discrepancies before money changes hands, not after.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial Leasing",
    desc: "Structured lease agreements, qualified tenant sourcing, and ongoing tenancy management for residential and commercial properties, professionally handled with full documentation.",
  },
  {
    icon: Sprout,
    title: "Agricultural Land Activation",
    desc: "Unlock idle agricultural land through structured management programs. We connect landowners with commercial farming operators, turning dormant assets into income-generating land.",
  },
  {
    icon: Briefcase,
    title: "Property Management",
    desc: "End-to-end management of your property portfolio: maintenance, rent collection, reporting, and tenant relations, so you can be a hands-off owner with full visibility.",
  },
];

const listings = [
  {
    slug: "karu-abuja-residential-plot",
    title: "1,000 sqm Residential Plot",
    location: "Karu, Nasarawa (Abuja Corridor)",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=85",
    status: "For Sale",
    score: "Score 84",
    tags: ["C of O", "Survey Plan", "High Growth Zone"],
    scoreVal: "84 / 100",
    growth: "+22-35%",
    price: "₦45,000,000",
  },
  {
    slug: "lokoja-kogi-commercial-land",
    title: "5,000 sqm Commercial Land",
    location: "Lokoja, Kogi State",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=85",
    status: "For Sale",
    score: "Score 78",
    tags: ["C of O", "Gazette Cleared", "Commercial Zone"],
    scoreVal: "78 / 100",
    growth: "+18-28%",
    price: "₦78,000,000",
  },
  {
    slug: "kubwa-smart-estate-plot-fct",
    title: "600 sqm Residential Plot",
    location: "Kubwa, Abuja Outskirts",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85",
    status: "For Sale",
    score: "Score 76",
    tags: ["Deed of Assignment", "Fast-Rising Area"],
    scoreVal: "76 / 100",
    growth: "+15-25%",
    price: "₦32,000,000",
  },
];

export default function RealEstatePage() {
  return (
    <div className="bg-[#FAF9F5] text-[#1C1916] min-h-screen">
      {/* 1. HERO */}
      <PageHero
        label="Real Estate"
        title="Every square metre, accounted for."
        description="From first inquiry to title transfer, we handle the full real estate lifecycle, with rigorous document verification and deep market knowledge built into every transaction."
        bgImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1920&q=90"
        actions={
          <>
            <Link
              href="/contact"
              className="btn btn-gold btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-lg hover:-translate-y-[1px]"
            >
              Express Interest
            </Link>
            <a
              href="#listings"
              className="btn btn-ghost-white btn-lg inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base text-white/90 border border-white/35 hover:border-white/70 hover:bg-white/10 transition-all"
            >
              View Listings
            </a>
          </>
        }
      />

      {/* 2. SERVICES GRID SECTION */}
      <section className="py-20 sm:py-24 bg-[#FAF9F5]" aria-label="Real estate services">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[680px] mx-auto mb-16"
          >
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
              Our Services
            </span>
            <h2 className="section-title text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em] mb-4">
              The full real estate lifecycle, managed.
            </h2>
            <p className="section-subtitle text-lg text-[#5A5651] leading-[1.78]">
              We don&apos;t just list properties. We verify them, analyse them, and manage every step of the transaction so your capital is always protected.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {realEstateServices.map((service, idx) => {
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

      {/* 3. LISTINGS SECTION */}
      <section id="listings" className="py-20 sm:py-24 bg-white border-t border-[#E8E4DC]" aria-label="Sample property listings">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[680px] mx-auto mb-16"
          >
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-3">
              Current Listings
            </span>
            <h2 className="section-title text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em] mb-4">
              Available properties.
            </h2>
            <p className="section-subtitle text-lg text-[#5A5651] leading-[1.78]">
              Each listing has been verified, scored, and cleared before being made available.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {listings.map((item, idx) => (
              <motion.article 
                key={item.title} 
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="listing-card group bg-white rounded-2xl border border-[#E8E4DC] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="listing-img relative aspect-[16/10] w-full overflow-hidden bg-[#F0EDE6]">
                  <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="listing-status-badge absolute top-3 left-3 text-[10px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-full bg-[rgba(45,122,79,0.92)] text-white backdrop-blur-md shadow-sm">
                    {item.status}
                  </span>
                  <span className="listing-score-badge absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[rgba(13,17,24,0.82)] text-[#C9A84C] backdrop-blur-md shadow-sm">
                    {item.score}
                  </span>
                </div>

                <div className="listing-body p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="listing-location flex items-center gap-1.5 text-xs font-medium text-[#9B9490] mb-2">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
                      <span>{item.location}</span>
                    </div>
                    <h3 className="listing-title text-xl font-normal text-[#1C1916] font-serif-display mb-3 group-hover:text-[#0A6033] transition-colors leading-[1.3]">
                      <Link href={`/properties/${item.slug}`}>
                        {item.title}
                      </Link>
                    </h3>

                    <div className="listing-tags flex flex-wrap gap-2 mb-4">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold tracking-[0.04em] ${
                            t.includes("Zone") || t.includes("Cleared") || t.includes("Area")
                              ? "border border-[#C9A84C]/35 bg-[#FDF9EE] text-[#9A7A28]"
                              : "border border-[#D4CEBC] text-[#9B9490]"
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="listing-metrics grid grid-cols-2 gap-3 py-3 border-y border-[#E8E4DC] mb-4">
                      <div className="listing-metric flex flex-col gap-0.5">
                        <span className="metric-label text-[10px] uppercase font-bold tracking-[0.08em] text-[#9B9490]">Investment Score</span>
                        <span className="metric-value metric-value-accent text-base font-bold text-[#C9A84C]">{item.scoreVal}</span>
                      </div>
                      <div className="listing-metric flex flex-col gap-0.5">
                        <span className="metric-label text-[10px] uppercase font-bold tracking-[0.08em] text-[#9B9490]">Est. 3-yr Growth</span>
                        <span className="metric-value text-base font-bold text-[#1C1916]">{item.growth}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="listing-price text-2xl font-normal font-serif-display tracking-[-0.02em] text-[#1C1916] mb-4">
                      {item.price} <span className="listing-price-label text-sm font-sans font-normal text-[#9B9490]">asking price</span>
                    </div>
                    <Link
                      href={`/properties/${item.slug}`}
                      className="btn btn-dark btn-primary inline-flex items-center justify-center w-full py-3 px-6 rounded-xl font-bold text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all duration-200 hover:-translate-y-[1px] shadow active:scale-95"
                    >
                      View Details & Audit
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
            <Link
              href="/properties"
              className="px-7 py-3.5 rounded-xl font-bold text-base bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 inline-block"
            >
              Explore Full Property Network
            </Link>
            <Link
              href="/contact"
              className="btn btn-ghost-gold border border-[#0A6033] text-[#0A6033] hover:bg-[#0A6033] hover:text-white px-7 py-3.5 rounded-xl font-semibold text-base transition-all inline-block"
            >
              Request a Custom Property Search
            </Link>
          </div>
        </div>
      </section>

      {/* 4. VERIFICATION DARK BAND */}
      <section className="relative py-20 sm:py-24 bg-[#0A6033] overflow-hidden" aria-label="Why verification matters">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80')" }}
          aria-hidden="true" 
        />
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/40 mb-4">
                Why it matters
              </span>
              <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-normal text-white font-serif-display leading-[1.15] mb-5">
                Unverified land is Nigeria&apos;s biggest investment risk.
              </h2>
              <p className="text-lg text-white/60 leading-[1.8] mb-6">
                Title fraud, multiple sales of the same parcel, and litigation-encumbered land destroy wealth every year across Nigeria. We exist to change that, one verified transaction at a time.
              </p>
              <p className="text-sm text-white/45 leading-[1.8] mb-8">
                Every property we handle undergoes a rigorous 5-point verification protocol: title history, physical boundary confirmation, gazette cross-check, litigation search, and infrastructure status assessment.
              </p>
              <Link href="/about" className="btn btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-[#0A6033] hover:bg-[#147A43] text-white border border-[#C9A84C] transition-all shadow-md">
                See How We Verify Every Title
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-4"
            >
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center gap-4 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-md bg-[#4ADE80]/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-[18px] h-[18px] text-[#4ADE80] stroke-[2.5]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white mb-0.5">Title History Audit</div>
                  <div className="text-xs text-white/45">Full ownership chain traced from first allocation to present.</div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center gap-4 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-md bg-[#4ADE80]/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-[18px] h-[18px] text-[#4ADE80] stroke-[2.5]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white mb-0.5">Gazette Cross-Reference</div>
                  <div className="text-xs text-white/45">Official government records checked for acquisition notices.</div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center gap-4 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-md bg-[#4ADE80]/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-[18px] h-[18px] text-[#4ADE80] stroke-[2.5]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white mb-0.5">Litigation Search</div>
                  <div className="text-xs text-white/45">Active and historical court disputes screened across all jurisdictions.</div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center gap-4 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-md bg-[#4ADE80]/10 flex items-center justify-center flex-shrink-0">
                  <Check className="w-[18px] h-[18px] text-[#4ADE80] stroke-[2.5]" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white mb-0.5">Physical Survey Confirmation</div>
                  <div className="text-xs text-white/45">Boundary beacons, access roads, and site conditions verified on the ground.</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. CTA GOLD BAND */}
      <CtaBand
        title="Looking for verified land or property?"
        description="Tell us your brief and we'll find, verify, and present the best options for you."
        primaryText="Start Your Search"
        primaryHref="/contact"
      />
    </div>
  );
}
