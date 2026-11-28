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
  compact?: boolean;
  dropUp?: boolean;
  disabled?: boolean;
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
  compact = false,
  dropUp = false,
  disabled = false,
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
    <div
      className={`relative flex flex-col gap-1.5 ${className}`}
      ref={containerRef}
    >
      {label && (
        <span
          id={id ? `${id}-label` : undefined}
          className="text-xs font-bold text-text-primary select-none"
        >
          {label}
        </span>
      )}

      {/* Select Trigger Button */}
      <button
        type="button"
        id={id}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-disabled={disabled}
        aria-labelledby={id && label ? `${id}-label ${id}` : undefined}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 bg-surface border text-left font-sans transition-all duration-200 outline-none ${
          compact
            ? "px-2.5 py-1 text-xs rounded-lg"
            : "px-3.5 py-2.5 text-xs rounded-xl"
        } ${error ? "border-red-400 bg-red-50/10" : ""} ${
          disabled
            ? "opacity-60 cursor-not-allowed bg-surface/80 text-text-muted border-border-light hover:border-border-light"
            : isOpen
            ? "border-green bg-white ring-2 ring-green/15 shadow-xs"
            : "border-border-light hover:border-green/40 hover:bg-white text-text-primary"
        }`}
      >
        <span
          className={`truncate ${
            selectedOption
              ? "font-semibold text-text-primary"
              : "font-medium text-text-muted"
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <ChevronDown
          className={`${
            compact ? "w-3.5 h-3.5" : "w-4 h-4"
          } text-text-muted shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-green" : ""
          }`}
        />
      </button>

      {/* Custom Dropdown Menu with animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: dropUp ? 4 : -4, scale: 0.98 }}
            animate={{ opacity: 1, y: dropUp ? -4 : 4, scale: 1 }}
            exit={{ opacity: 0, y: dropUp ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="listbox"
            tabIndex={-1}
            className={`absolute left-0 right-0 z-50 max-h-56 overflow-y-auto bg-white border border-border-light rounded-xl shadow-xl py-1 focus:outline-none ${
              dropUp ? "bottom-full mb-1" : "top-full mt-1"
            } ${compact ? "min-w-[72px]" : ""}`}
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
                  className={`w-full flex items-center justify-between gap-2 text-xs font-sans text-left transition-colors ${
                    compact ? "px-2.5 py-1.5" : "px-3.5 py-2.5"
                  } ${
                    isSelected
                      ? "bg-green/10 text-green font-bold"
                      : "text-text-secondary hover:text-text-primary hover:bg-surface"
                  }`}
                >
                  <span className="truncate">{option.label}</span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {option.badge && (
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-surface border border-border-light text-text-muted">
                        {option.badge}
                      </span>
                    )}
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-green shrink-0" />
                    )}
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <span className="text-[11px] text-red-500 font-medium">{error}</span>
      )}
    </div>
  );
}
