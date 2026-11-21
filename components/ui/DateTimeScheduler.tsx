"use client";

import React from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import {
  useDateTimeScheduler,
  DAYS_OF_WEEK,
  HOURS_12,
  MINUTES_STEP,
} from "@/hooks/useDateTimeScheduler";
import { CustomSelect } from "@/components/ui/CustomSelect";

export interface DateTimeSchedulerProps {
  value: string;
  onChange: (dateTimeLocal: string) => void;
  label?: string;
  disallowPastDates?: boolean;
}

export function DateTimeScheduler({
  value,
  onChange,
  label = "Preferred Date & Time *",
  disallowPastDates = true,
}: DateTimeSchedulerProps) {
  const {
    viewYear,
    viewMonth,
    monthLabel,
    firstDayOfMonth,
    daysInMonth,
    todayStr,
    selectedDateStr,
    timeParts12,
    quickPresets,
    canGoPrevMonth,
    goToPrevMonth,
    goToNextMonth,
    handleSelectDay,
    handleSelectDateStr,
    handleTimePartChange,
    isDayDisabled,
    formattedSummary,
  } = useDateTimeScheduler({
    value,
    onChange,
    disallowPastDates,
  });

  // Ensure current minute is in options even if initial value was e.g. "23"
  const minuteOptions = MINUTES_STEP.includes(timeParts12.minute)
    ? MINUTES_STEP
    : [...MINUTES_STEP, timeParts12.minute].sort();

  return (
    <div className="space-y-2">
      {/* Header & Quick Date Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-bold text-text-primary flex items-center gap-1.5">
          <CalendarIcon className="w-3.5 h-3.5 text-green" />
          <span>{label}</span>
        </label>

        <div className="flex items-center gap-1">
          {quickPresets.map((preset) => {
            const isActive = selectedDateStr === preset.dateStr;
            return (
              <button
                key={preset.dateStr}
                type="button"
                onClick={() => handleSelectDateStr(preset.dateStr)}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all border ${
                  isActive
                    ? "bg-green text-white border-green shadow-2xs"
                    : "bg-surface text-text-secondary border-border-light hover:border-green/40 hover:text-text-primary"
                }`}
              >
                {preset.label} ({preset.sublabel})
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Single-Card Calendar + Preferred Time Bar */}
      <div className="rounded-2xl border border-border-light bg-white shadow-2xs">
        {/* 1. Calendar Section */}
        <div className="p-3.5 rounded-t-2xl">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-bg-elevated">
            <span className="font-serif-display text-sm font-bold text-text-primary">
              {monthLabel}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={!canGoPrevMonth}
                onClick={goToPrevMonth}
                className="w-6 h-6 rounded-lg border border-border-light bg-surface flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-elevated disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={goToNextMonth}
                className="w-6 h-6 rounded-lg border border-border-light bg-surface flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                aria-label="Next month"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {DAYS_OF_WEEK.map((dayName) => (
              <span
                key={dayName}
                className="text-[10px] font-bold uppercase tracking-wider text-text-muted py-0.5"
              >
                {dayName}
              </span>
            ))}
          </div>

          {/* Calendar Days Matrix */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <div key={`offset-${idx}`} className="h-7" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const formattedMonth = String(viewMonth + 1).padStart(2, "0");
              const formattedDay = String(day).padStart(2, "0");
              const candidateStr = `${viewYear}-${formattedMonth}-${formattedDay}`;

              const isSelected = selectedDateStr === candidateStr;
              const isToday = todayStr === candidateStr;
              const disabled = isDayDisabled(day);

              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleSelectDay(day)}
                  className={`relative h-7 rounded-lg text-xs font-semibold flex items-center justify-center transition-all ${
                    isSelected
                      ? "bg-green text-white font-bold shadow-2xs"
                      : disabled
                      ? "text-text-muted/35 cursor-not-allowed"
                      : isToday
                      ? "border border-gold bg-gold-pale/50 text-green font-bold hover:bg-gold-pale"
                      : "text-text-primary hover:bg-surface hover:text-green"
                  }`}
                >
                  <span>{day}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Simple Preferred Time Selector Row */}
        <div className="px-3.5 py-2.5 bg-surface border-t border-border-light flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
            <Clock className="w-3.5 h-3.5 text-green" />
            <span>Preferred Time</span>
          </div>

          {/* Clean Hour : Minute + AM/PM Controls */}
          <div className="flex items-center gap-1.5">
            <div className="inline-flex items-center gap-1">
              <CustomSelect
                compact
                dropUp
                value={timeParts12.hour12}
                onChange={(val) => handleTimePartChange("hour12", val)}
                options={HOURS_12.map((h) => ({ value: h, label: h }))}
                className="w-16"
              />

              <span className="text-xs font-bold text-text-muted">:</span>

              <CustomSelect
                compact
                dropUp
                value={timeParts12.minute}
                onChange={(val) => handleTimePartChange("minute", val)}
                options={minuteOptions.map((m) => ({ value: m, label: m }))}
                className="w-16"
              />
            </div>

            <div className="inline-flex rounded-xl border border-border-light bg-white p-0.5 shadow-2xs">
              {(["AM", "PM"] as const).map((period) => {
                const active = timeParts12.period === period;
                return (
                  <button
                    key={period}
                    type="button"
                    onClick={() => handleTimePartChange("period", period)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                      active
                        ? "bg-green text-white shadow-2xs"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {period}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Subtle Selected Summary Footer */}
        <div className="px-3.5 py-2 rounded-b-2xl bg-green/8 border-t border-green/15 flex items-center justify-between text-[11px] font-bold text-green">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{formattedSummary}</span>
          </span>
          <span className="text-[10px] font-semibold text-text-secondary">
            WAT
          </span>
        </div>
      </div>
    </div>
  );
}
