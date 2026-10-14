"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface CustomSelectOption {
  value: string;
  label: string;
  badge?: string;
}

interface CustomSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  placeholder?: string;
  id?: string;
  className?: string;
  error?: string;
}

export function CustomSelect({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  id,
  className = "",
  error,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div className={`relative flex flex-col gap-1.5 ${className}`} ref={containerRef}>
      {label && (
        <span
          id={id ? `${id}-label` : undefined}
          className="text-xs font-bold uppercase tracking-wider text-[#9B9490] select-none"
        >
          {label}
        </span>
      )}

      {/* Select Trigger Button */}
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={id && label ? `${id}-label ${id}` : undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#FAF9F5] border text-left text-xs sm:text-sm font-sans rounded-xl transition-all duration-200 outline-none ${
          error ? "border-red-400 bg-red-50/10" : ""
        } ${
          isOpen
            ? "border-[#C9A84C] bg-white ring-2 ring-[#C9A84C]/20 shadow-sm"
            : "border-[#E8E4DC] hover:border-[#D4CEBC] hover:bg-white text-[#1C1916]"
        }`}
      >
        <span className="truncate font-medium text-[#1C1916]">
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <ChevronDown
          className={`w-4 h-4 text-[#9B9490] shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#0A6033]" : ""
          }`}
        />
      </button>

      {/* Custom Dropdown Menu with animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="listbox"
            tabIndex={-1}
            className="absolute top-full left-0 right-0 z-50 mt-1 max-h-64 overflow-y-auto bg-white border border-[#E8E4DC] rounded-xl shadow-xl py-1.5 focus:outline-none"
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  type="button"
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(option.value)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs sm:text-sm font-sans text-left transition-colors ${
                    isSelected
                      ? "bg-[#0A6033]/8 text-[#0A6033] font-semibold"
                      : "text-[#5A5651] hover:text-[#1C1916] hover:bg-[#FAF9F5]"
                  }`}
                >
                  <span className="truncate">{option.label}</span>

                  <div className="flex items-center gap-2 shrink-0">
                    {option.badge && (
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#FAF9F5] border border-[#E8E4DC] text-[#9B9490]">
                        {option.badge}
                      </span>
                    )}
                    {isSelected && (
                      <Check className="w-4 h-4 text-[#0A6033]" />
                    )}
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <span className="text-[11px] text-red-500 font-medium">
          {error}
        </span>
      )}
    </div>
  );
}
