"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ShieldCheck, ArrowRight, TrendingUp } from "lucide-react";
import { Property } from "@/types/property";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card-light flex flex-col overflow-hidden bg-white rounded-2xl border border-[#E8E4DC] hover:border-[#C9A84C] hover:shadow-xl transition-all duration-300 group"
    >
      {/* Property Media Header */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#0D1118]">
        <Image
          src={property.heroImage}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0A6033] text-white shadow-md">
            {property.propertyType}
          </span>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#C9A84C] text-[#070D1F] shadow-md font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-[#070D1F]" />
            Score {property.investmentScore}
          </span>
        </div>

        {/* Bottom Image Overlay Details */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs z-10">
          <span className="inline-flex items-center gap-1 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-md text-emerald-300 font-medium border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5" />
            {property.titleType}
          </span>
          <span className="font-semibold text-white/90 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
            {property.formattedSize}
          </span>
        </div>
      </div>

      {/* Property Body Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Corridor Location */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5651] mb-2">
            <MapPin className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
            <span className="truncate">{property.corridor}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif-display text-xl sm:text-2xl text-[#1C1916] group-hover:text-[#0A6033] transition-colors leading-snug mb-2.5 line-clamp-2">
            <Link href={`/properties/${property.slug}`}>
              {property.title}
            </Link>
          </h3>

          {/* Tagline */}
          <p className="text-xs sm:text-sm text-[#5A5651] line-clamp-2 mb-4 leading-relaxed font-sans">
            {property.tagline}
          </p>
        </div>

        {/* Footer: Price & CTA */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[10px] uppercase font-bold text-[#9B9490] tracking-wider">
              Asking Price
            </span>
            <span className="font-serif-display text-xl sm:text-2xl font-bold text-[#0A6033]">
              {property.formattedPrice}
            </span>
          </div>

          <Link
            href={`/properties/${property.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#FAF9F5] text-[#0A6033] border border-[#E8E4DC] group-hover:bg-[#0A6033] group-hover:text-white group-hover:border-[#0A6033] transition-all shadow-sm active:scale-95 shrink-0"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
