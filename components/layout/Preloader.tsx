"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-green flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center gap-3"
          >
            <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-white/20 shadow-xl">
              <Image src="/logo.jpg" alt="Nimi Kings" fill className="object-cover animate-pulse" priority />
            </div>
            <span className="font-extrabold text-xl text-white font-serif-display tracking-tight">
              NIMI <span className="text-gold">KINGS</span>
            </span>
            <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
