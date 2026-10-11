"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

const featuredProperties = [
  {
    slug: "karu-abuja-residential-plot",
    title: "Premium Residential Plot",
    location: "Karu, Abuja",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=85",
    status: "For Sale",
    score: "Score 87",
    size: "2,500 sqm",
    type: "Residential",
    verified: "Title Verified",
    roi: "+22% p.a.",
    risk: "Low",
    price: "₦45,000,000",
  },
  {
    slug: "lokoja-kogi-commercial-land",
    title: "Commercial Development Land",
    location: "Lokoja, Kogi State",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=85",
    status: "For Sale",
    score: "Score 79",
    size: "5,000 sqm",
    type: "Commercial",
    verified: "Title Verified",
    roi: "+18% p.a.",
    risk: "Medium",
    price: "₦78,000,000",
  },
  {
    slug: "kubwa-smart-estate-plot-fct",
    title: "Smart Estate Plot, Phase 1",
    location: "Kubwa, FCT",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85",
    status: "For Sale",
    score: "Score 91",
    size: "1,800 sqm",
    type: "Residential",
    verified: "Title Verified",
    roi: "+26% p.a.",
    risk: "Low",
    price: "₦32,000,000",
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

export function FeaturedProperties() {
  return (
    <section className="py-24 bg-white" aria-label="Featured Properties">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-14"
        >
          <div>
            <span className="eyebrow block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-2">
              Featured Properties
            </span>
            <h2 className="text-[clamp(1.9rem,3.5vw,3rem)] font-normal text-[#1C1916] font-serif-display leading-[1.15] tracking-[-0.02em]">
              Handpicked investment opportunities.
            </h2>
          </div>
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C9A84C] hover:text-[#b8973b] transition-colors"
          >
            <span>View all properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Listing Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {featuredProperties.map((prop) => (
            <motion.article
              key={prop.title}
              variants={cardVariants}
              className="listing-card group bg-white rounded-2xl border border-[#E8E4DC] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Image & Badges */}
              <div className="listing-img relative aspect-[16/10] w-full overflow-hidden bg-[#F0EDE6]">
                <Image
                  src={prop.img}
                  alt={prop.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Status Badge */}
                <span className="listing-status-badge absolute top-3 left-3 text-[10px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-full bg-[rgba(45,122,79,0.92)] text-white backdrop-blur-md shadow-sm">
                  {prop.status}
                </span>
                {/* Investment Score Badge */}
                <span className="listing-score-badge absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[rgba(13,17,24,0.82)] text-[#C9A84C] backdrop-blur-md shadow-sm">
                  {prop.score}
                </span>
              </div>

              {/* Card Body */}
              <div className="listing-body p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Location */}
                  <div className="listing-location flex items-center gap-1.5 text-xs font-medium text-[#9B9490] mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
                    <span>{prop.location}</span>
                  </div>

                  {/* Title */}
                  <h3 className="listing-title text-xl font-normal text-[#1C1916] font-serif-display mb-3 group-hover:text-[#0A6033] transition-colors leading-[1.3]">
                    <Link href={`/properties/${prop.slug}`}>
                      {prop.title}
                    </Link>
                  </h3>

                  {/* Tags */}
                  <div className="listing-tags flex flex-wrap gap-2 mb-4">
                    <span className="listing-tag text-[10px] px-2.5 py-0.5 rounded-full border border-[#D4CEBC] text-[#9B9490] font-semibold tracking-[0.04em]">
                      {prop.type}
                    </span>
                    <span className="listing-tag text-[10px] px-2.5 py-0.5 rounded-full border border-[#D4CEBC] text-[#9B9490] font-semibold tracking-[0.04em]">
                      {prop.size}
                    </span>
                    <span className="listing-tag-accent text-[10px] px-2.5 py-0.5 rounded-full border border-[#C9A84C]/35 bg-[#FDF9EE] text-[#9A7A28] font-semibold tracking-[0.04em]">
                      {prop.verified}
                    </span>
                  </div>

                  {/* Key Metrics */}
                  <div className="listing-metrics grid grid-cols-2 gap-3 py-3 border-y border-[#E8E4DC] mb-4">
                    <div className="listing-metric flex flex-col gap-0.5">
                      <span className="metric-label text-[10px] uppercase font-bold tracking-[0.08em] text-[#9B9490]">
                        ROI Forecast
                      </span>
                      <span className="metric-value metric-value-accent text-base font-bold text-[#C9A84C]">
                        {prop.roi}
                      </span>
                    </div>
                    <div className="listing-metric flex flex-col gap-0.5">
                      <span className="metric-label text-[10px] uppercase font-bold tracking-[0.08em] text-[#9B9490]">
                        Risk Level
                      </span>
                      <span className="metric-value text-base font-bold text-[#1C1916]">
                        {prop.risk}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Price & Action */}
                <div>
                  <div className="listing-price text-2xl font-normal font-serif-display tracking-[-0.02em] text-[#1C1916] mb-4">
                    {prop.price}{" "}
                    <span className="listing-price-label text-sm font-sans font-normal text-[#9B9490]">
                      asking price
                    </span>
                  </div>
                  <Link
                    href={`/properties/${prop.slug}`}
                    className="btn btn-dark btn-primary inline-flex items-center justify-center w-full py-3 px-6 rounded-xl font-bold text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all duration-200 hover:-translate-y-[1px] shadow active:scale-95"
                  >
                    View Details & Audit
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
