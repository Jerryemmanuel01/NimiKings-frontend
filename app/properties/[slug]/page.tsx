"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useGetPropertyBySlugQuery } from "@/lib/features/properties/propertiesApi";
import { InspectionModal } from "@/components/properties/InspectionModal";
import { CtaBand } from "@/components/sections/CtaBand";
import {
  MapPin,
  ShieldCheck,
  Calendar,
  Share2,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowLeft,
  MessageCircle,
  Building2,
  Layers,
  Sparkles,
  TrendingUp,
  ExternalLink,
} from "lucide-react";

export default function PropertyDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";

  const { data: property, isLoading, isError } = useGetPropertyBySlugQuery(slug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isInspectionModalOpen, setIsInspectionModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] pt-36 pb-24 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-3 border-[#0A6033] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-semibold text-[#5A5651]">
          Loading verified property details...
        </p>
      </div>
    );
  }

  if (isError || !property) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] pt-36 pb-24 px-6 flex flex-col items-center justify-center text-center">
        <div className="max-w-md bg-white border border-[#E8E4DC] rounded-2xl p-8 shadow-sm">
          <AlertCircle className="w-12 h-12 text-[#C9A84C] mx-auto mb-3" />
          <h2 className="font-serif-display text-2xl text-[#1C1916] mb-2">
            Property Not Found
          </h2>
          <p className="text-sm text-[#5A5651] mb-6">
            The property parcel you are looking for may have been archived, transferred, or its title is under review.
          </p>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#147A43] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Properties Catalog
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const currentHeroImage = property.gallery[activeImageIndex] || property.heroImage;

  const waInquiryText = encodeURIComponent(
    `Hello Nimi Kings, I am interested in this property: ${property.title} (${property.formattedPrice}) in ${property.corridor}. Please share further documentation and verification status.`
  );

  return (
    <div className="bg-[#FAF9F5] text-[#1C1916] min-h-screen pt-24 sm:pt-28">
      {/* 1. TOP BREADCRUMB & ACTIONS */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-[#E8E4DC]">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5A5651]">
            <Link href="/" className="hover:text-[#0A6033] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-[#0A6033] transition-colors">
              Properties
            </Link>
            <span>/</span>
            <span className="text-[#1C1916] font-semibold truncate max-w-[200px] sm:max-w-xs">
              {property.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#E8E4DC] text-[#5A5651] hover:text-[#0A6033] hover:border-[#0A6033] transition-all shadow-sm"
              title="Copy property link"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? "Link Copied!" : "Share"}</span>
            </button>

            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#E8E4DC] text-[#5A5651] hover:text-[#0A6033] transition-all shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Properties</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. PROPERTY HERO HEADER & MEDIA */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0A6033] text-white">
                {property.propertyType}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#C9A84C]/20 text-[#0A6033] border border-[#C9A84C]/30">
                <ShieldCheck className="w-3 h-3 text-[#C9A84C]" />
                {property.titleType}
              </span>
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#1C1916] leading-tight mb-2">
              {property.title}
            </h1>
            <p className="text-sm sm:text-base text-[#5A5651] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0" />
              <span>{property.corridor}</span>
            </p>
          </div>

          {/* Pricing & Inspection CTA Block */}
          <div className="flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end gap-3 shrink-0">
            <div>
              <span className="block text-[11px] uppercase font-bold tracking-widest text-[#9B9490]">
                Verified Asking Price
              </span>
              <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0A6033]">
                {property.formattedPrice}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIsInspectionModalOpen(true)}
                className="px-6 py-3 rounded-xl font-bold text-xs bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Book Inspection
              </button>

              <a
                href={`https://wa.me/2349049653231?text=${waInquiryText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl font-bold text-xs bg-[#25D366] hover:bg-[#20ba5a] text-white transition-all shadow-md active:scale-95 flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Gallery Visual Showcase */}
        <div className="space-y-4">
          <div className="relative h-80 sm:h-[480px] w-full rounded-2xl overflow-hidden bg-[#0D1118] border border-[#E8E4DC] shadow-md">
            <Image
              src={currentHeroImage}
              alt={property.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1240px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-semibold text-white border border-white/10 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span>Investment Score {property.investmentScore} / 100 ({property.scoreLabel})</span>
            </div>
          </div>

          {/* Thumbnails Row */}
          {property.gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {property.gallery.map((imgUrl, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={`relative w-24 h-16 sm:w-32 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === i
                      ? "border-[#0A6033] shadow-md scale-95"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={imgUrl} alt={`Thumbnail ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 3. MAIN SPECIFICATIONS & VERIFICATION BREAKDOWN GRID */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-start">
          {/* Main Left Content */}
          <div className="space-y-10">
            {/* Key Specs Card Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white border border-[#E8E4DC] rounded-2xl shadow-sm">
              <div>
                <span className="block text-[11px] uppercase font-bold text-[#9B9490] tracking-wider mb-1">
                  Parcel Size
                </span>
                <span className="font-serif-display text-xl text-[#1C1916]">
                  {property.formattedSize}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase font-bold text-[#9B9490] tracking-wider mb-1">
                  Title Status
                </span>
                <span className="text-xs font-bold text-[#0A6033] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C9A84C]" />
                  Verified
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase font-bold text-[#9B9490] tracking-wider mb-1">
                  Projected ROI
                </span>
                <span className="text-xs font-bold text-amber-700 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {property.projectedGrowth}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase font-bold text-[#9B9490] tracking-wider mb-1">
                  Risk Level
                </span>
                <span className="text-xs font-bold text-emerald-700">
                  {property.riskRating} Risk
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white border border-[#E8E4DC] rounded-2xl p-8 shadow-sm">
              <span className="eyebrow block mb-2">Overview</span>
              <h2 className="font-serif-display text-2xl text-[#1C1916] mb-4">
                Property Description & Land Context
              </h2>
              <p className="text-base text-[#5A5651] leading-[1.85] font-sans">
                {property.description}
              </p>
            </div>

            {/* Document Verification Checklist */}
            <div className="bg-white border border-[#E8E4DC] rounded-2xl p-8 shadow-sm">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <span className="eyebrow block mb-1">Due Diligence Audit</span>
                  <h3 className="font-serif-display text-2xl text-[#1C1916]">
                    Multi-Source Title Verification
                  </h3>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold hidden sm:flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0A6033]" />
                  Audit Completed
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#5A5651] leading-relaxed mb-6 font-sans">
                Before this property was approved for our network, our title legal team and surveyors cross-referenced the registry archives, beacon coordinates, and court databases:
              </p>

              <div className="space-y-3">
                {property.verifiedDocuments.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] flex items-start sm:items-center justify-between gap-6 flex-col sm:flex-row"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-[#1C1916] flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0A6033]" />
                        {doc.name}
                      </h4>
                      {doc.notes && (
                        <p className="text-xs text-[#5A5651] mt-0.5 ml-6">{doc.notes}</p>
                      )}
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-white text-[#0A6033] border border-[#E8E4DC] shrink-0">
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features & Infrastructure Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Features */}
              <div className="bg-white border border-[#E8E4DC] rounded-2xl p-7 shadow-sm">
                <h4 className="font-serif-display text-xl text-[#1C1916] mb-4">
                  Site Features
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#5A5651]">
                  {property.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Infrastructure */}
              <div className="bg-white border border-[#E8E4DC] rounded-2xl p-7 shadow-sm">
                <h4 className="font-serif-display text-xl text-[#1C1916] mb-4">
                  Infrastructure & Access
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#5A5651]">
                  {property.infrastructureHighlights.map((infra, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#0A6033] shrink-0 mt-0.5" />
                      <span>{infra}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Investment Score Card */}
            <div className="bg-[#0A6033] text-white rounded-2xl p-7 border border-white/10 shadow-lg">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9A84C] block mb-2">
                NIMI Intelligence Engine
              </span>
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-serif-display text-5xl font-bold text-white">
                  {property.investmentScore}
                </span>
                <span className="text-sm font-semibold text-emerald-200">
                  / 100 Score
                </span>
              </div>
              <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-[#C9A84C] rounded-full"
                  style={{ width: `${property.investmentScore}%` }}
                />
              </div>
              <p className="text-xs text-white/80 leading-relaxed mb-6 font-sans">
                Ranked in the top echelon of documented properties in the {property.corridor} district based on road connectivity, growth velocity, and documented title safety.
              </p>
              <button
                onClick={() => setIsInspectionModalOpen(true)}
                className="w-full py-3 rounded-xl text-xs font-bold bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0A6033] transition-all shadow-md active:scale-95"
              >
                Schedule Physical Visit
              </button>
            </div>

            {/* Direct Officer Contact Box */}
            <div className="bg-white border border-[#E8E4DC] rounded-2xl p-6 shadow-sm">
              <h4 className="font-serif-display text-lg text-[#1C1916] mb-2">
                Need Fast Title Due Diligence?
              </h4>
              <p className="text-xs text-[#5A5651] leading-relaxed mb-4 font-sans">
                Our property officers are on the ground in Abuja, Nasarawa, and Lagos. We can conduct live video walkthroughs for diaspora buyers or arrange transport for physical visits.
              </p>
              <div className="space-y-2">
                <a
                  href={`https://wa.me/2349049653231?text=${waInquiryText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#FAF9F5] border border-[#E8E4DC] text-[#0A6033] hover:border-[#0A6033] hover:bg-[#0A6033] hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-[#5A5651] hover:text-[#0A6033] transition-all flex items-center justify-center gap-1"
                >
                  <span>Submit Inquiry Form</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* 4. INSPECTION MODAL */}
      <InspectionModal
        property={property}
        isOpen={isInspectionModalOpen}
        onClose={() => setIsInspectionModalOpen(false)}
      />

      {/* 5. FOOTER CTA */}
      <CtaBand
        title="Looking to explore more parcels in this district?"
        description="Browse our complete verified property network or contact our sourcing team."
        primaryText="Browse All Listings"
        primaryHref="/properties"
        secondaryText="Book a Consultation"
        secondaryHref="/contact"
      />
    </div>
  );
}
