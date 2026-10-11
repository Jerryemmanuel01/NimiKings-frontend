"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface DatePickerProps {
  label?: string;
  value?: string; // Format: "YYYY-MM-DD"
  onChange: (dateStr: string) => void;
  minDate?: string; // Format: "YYYY-MM-DD"
  maxDate?: string;
  placeholder?: string;
  id?: string;
  className?: string;
  error?: string;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function CustomDatePicker({
  label,
  value,
  onChange,
  minDate,
  placeholder = "Select date",
  id,
  className = "",
  error,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize viewing date
  const parsedValue = value ? new Date(value + "T00:00:00") : null;
  const initialViewDate = parsedValue || new Date();
  const [viewYear, setViewYear] = useState(initialViewDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialViewDate.getMonth());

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

  // Calendar calculations
  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const formattedMonth = String(viewMonth + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    const dateString = `${viewYear}-${formattedMonth}-${formattedDay}`;

    onChange(dateString);
    setIsOpen(false);
  };

  const isDateDisabled = (day: number) => {
    if (!minDate) return false;
    const formattedMonth = String(viewMonth + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    const current = `${viewYear}-${formattedMonth}-${formattedDay}`;
    return current < minDate;
  };

  // Format date display for trigger
  const getFormattedDisplay = () => {
    if (!value) return null;
    const date = new Date(value + "T00:00:00");
    if (isNaN(date.getTime())) return null;

    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className={`relative flex flex-col gap-1.5 ${className}`} ref={containerRef}>
      {label && (
        <span
          id={id ? `${id}-label` : undefined}
          className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5 select-none"
        >
          <CalendarIcon className="w-3.5 h-3.5 text-[#C9A84C]" />
          {label}
        </span>
      )}

      {/* Date Picker Trigger Button */}
      <button
        type="button"
        id={id}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#FAF9F5] border text-left md:text-sm text-xs font-sans rounded-xl transition-all duration-200 outline-none ${
          isOpen
            ? "border-[#C9A84C] bg-white ring-2 ring-[#C9A84C]/20 shadow-sm"
            : error
            ? "border-red-400 bg-red-50/20"
            : "border-[#E8E4DC] hover:border-[#D4CEBC] hover:bg-white text-[#1C1916]"
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          <CalendarIcon className="w-4 h-4 text-[#9B9490] shrink-0" />
          <span className={value ? "font-semibold text-[#1C1916]" : "text-[#9B9490]"}>
            {getFormattedDisplay() || placeholder}
          </span>
        </div>

        {value ? (
          <span
            onClick={(e) => {
              e.stopPropagation();
              onChange("");
            }}
            className="p-1 rounded-full hover:bg-[#E8E4DC] text-[#9B9490] hover:text-[#1C1916] transition-colors"
            title="Clear date"
          >
            <X className="w-3.5 h-3.5" />
          </span>
        ) : (
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C] bg-[#C9A84C]/10 px-2 py-0.5 rounded-md">
            Pick
          </span>
        )}
      </button>

      {/* Floating Calendar Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="dialog"
            aria-label="Calendar date picker"
            className="absolute top-full left-0 z-50 mt-1 w-72 sm:w-80 bg-white border border-[#E8E4DC] rounded-2xl shadow-2xl p-4 focus:outline-none"
          >
            {/* Header: Month/Year navigation */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-serif-display text-base font-semibold text-[#1C1916]">
                {MONTH_NAMES[viewMonth]} {viewYear}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={prevMonth}
                  className="w-7 h-7 rounded-lg hover:bg-[#FAF9F5] flex items-center justify-center text-[#5A5651] hover:text-[#1C1916] transition-colors"
                  aria-label="Previous month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextMonth}
                  className="w-7 h-7 rounded-lg hover:bg-[#FAF9F5] flex items-center justify-center text-[#5A5651] hover:text-[#1C1916] transition-colors"
                  aria-label="Next month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Days of week header */}
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {DAYS_OF_WEEK.map((d) => (
                <span
                  key={d}
                  className="text-[11px] font-bold text-[#9B9490] uppercase tracking-wider py-1"
                >
                  {d}
                </span>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Blank cells for offset */}
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="h-8 w-8" />
              ))}

              {/* Day cells */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const formattedMonth = String(viewMonth + 1).padStart(2, "0");
                const formattedDay = String(day).padStart(2, "0");
                const currentStr = `${viewYear}-${formattedMonth}-${formattedDay}`;

                const isSelected = value === currentStr;
                const isToday = todayStr === currentStr;
                const disabled = isDateDisabled(day);

                return (
                  <button
                    key={day}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleSelectDay(day)}
                    className={`h-8 w-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-all ${
                      isSelected
                        ? "bg-[#0A6033] text-white shadow-md font-bold scale-105"
                        : disabled
                        ? "text-[#D4CEBC] cursor-not-allowed"
                        : isToday
                        ? "border border-[#C9A84C] text-[#0A6033] hover:bg-[#C9A84C]/15 font-bold"
                        : "text-[#1C1916] hover:bg-[#FAF9F5] hover:text-[#0A6033]"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Quick Actions Footer */}
            <div className="mt-4 pt-3 border-t border-[#E8E4DC] flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => {
                  const today = new Date().toISOString().split("T")[0];
                  onChange(today);
                  setIsOpen(false);
                }}
                className="text-[#0A6033] font-bold hover:underline"
              >
                Today
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-[#9B9490] hover:text-[#1C1916] font-medium"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
