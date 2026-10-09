import React from "react";

interface PageHeroProps {
  label: string;
  title: string;
  description: string;
  bgImage: string;
  actions?: React.ReactNode;
  compact?: boolean;
  children?: React.ReactNode;
}

export function PageHero({
  label,
  title,
  description,
  bgImage,
  actions,
  compact = false,
  children,
}: PageHeroProps) {
  return (
    <section className={`relative overflow-hidden bg-[#0D1118] flex items-center ${compact ? "min-h-[42vh] pt-28 pb-16" : "min-h-screen pt-32 pb-20"}`}>
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none hero-img-drift"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(13,17,24,0.52)] to-[rgba(13,17,24,0.78)] pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-6 relative z-10 w-full">
        <div className="max-w-[740px]">
          <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#C9A84C] mb-5">
            {label}
          </span>
          <h1 className="text-[clamp(2rem,4.5vw,3.75rem)] font-normal text-white tracking-tight leading-[1.12] font-serif-display mb-5">
            {title}
          </h1>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-white/65 leading-[1.78] font-normal max-w-[620px]">
            {description}
          </p>
          {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}
