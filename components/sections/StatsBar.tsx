"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const stats = [
  { target: 500, suffix: "+", label: "Land Transactions" },
  { target: 1200, suffix: "+", label: "Properties Analysed" },
  { target: 85, suffix: "+", label: "Partner Landowners" },
  { target: 40, suffix: "+", label: "Projects Supervised" },
  { target: 99, suffix: "%", label: "Document Accuracy" },
];

export function StatsBar() {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const hasAnimated = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1800;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
            const currentProgress = easeOut(progress);

            setCounts(stats.map((s) => Math.round(currentProgress * s.target)));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      className="stats-bar bg-white border-b border-[#E8E4DC] py-10 relative z-10"
      aria-label="Key metrics"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="stats-grid flex flex-wrap md:flex-nowrap items-center justify-around gap-6 md:gap-4">
          {stats.map((stat, idx) => (
            <React.Fragment key={stat.label}>
              {/* Stat Item */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="stat-item flex-1 min-w-[120px] flex flex-col items-center text-center"
              >
                <span className="stat-number font-serif-display font-normal text-[clamp(2.2rem,4vw,4.5rem)] tracking-[-0.03em] text-[#0A6033] leading-none">
                  {counts[idx].toLocaleString()}
                  {stat.suffix}
                </span>
                <span className="stat-label text-xs font-semibold text-[#9B9490] mt-2 uppercase tracking-[0.08em]">
                  {stat.label}
                </span>
              </motion.div>

              {/* Vertical Divider (Hidden on mobile, visible between items on desktop) */}
              {idx < stats.length - 1 && (
                <div
                  className="stat-divider hidden md:block w-[1px] h-12 bg-[#E8E4DC] shrink-0"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
