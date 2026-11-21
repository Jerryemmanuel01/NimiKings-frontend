"use client";

import { useState, useMemo, useEffect, useCallback } from "react";

export interface QuickDatePreset {
  label: string;
  sublabel: string;
  dateStr: string; // YYYY-MM-DD
}

export const MONTH_NAMES = [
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

export const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export const HOURS_12 = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
];

export const MINUTES_STEP = ["00", "15", "30", "45"];

function formatLocalDateStr(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatLocalTimeStr(d: Date): string {
  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export interface UseDateTimeSchedulerProps {
  value: string; // "YYYY-MM-DDTHH:mm" or ISO string
  onChange: (dateTimeLocal: string) => void;
  disallowPastDates?: boolean;
}

export function useDateTimeScheduler({
  value,
  onChange,
  disallowPastDates = true,
}: UseDateTimeSchedulerProps) {
  const todayDate = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  }, []);

  const todayStr = useMemo(() => formatLocalDateStr(todayDate), [todayDate]);

  // Parse incoming value ("YYYY-MM-DDTHH:mm" or full ISO)
  const parsed = useMemo(() => {
    if (!value) return null;
    const d = new Date(value);
    if (isNaN(d.getTime())) return null;
    return {
      dateStr: formatLocalDateStr(d),
      timeStr: formatLocalTimeStr(d),
      year: d.getFullYear(),
      month: d.getMonth(),
    };
  }, [value]);

  // Default to tomorrow if no value is provided
  const defaultInitialDate = useMemo(() => {
    const tomorrow = new Date(todayDate);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
  }, [todayDate]);

  const [viewYear, setViewYear] = useState<number>(
    parsed?.year ?? defaultInitialDate.getFullYear()
  );
  const [viewMonth, setViewMonth] = useState<number>(
    parsed?.month ?? defaultInitialDate.getMonth()
  );

  const selectedDateStr = parsed?.dateStr ?? "";
  const selectedTimeStr = parsed?.timeStr ?? "10:00";

  // Derive 12-hour parts from 24-hour selectedTimeStr ("HH:mm")
  const timeParts12 = useMemo(() => {
    const [rawH, rawM] = (selectedTimeStr || "10:00").split(":").map(Number);
    const h24 = isNaN(rawH) ? 10 : rawH;
    const m = isNaN(rawM) ? 0 : rawM;
    const period: "AM" | "PM" = h24 >= 12 ? "PM" : "AM";
    const h12Num = h24 % 12 === 0 ? 12 : h24 % 12;
    const hour12 = String(h12Num).padStart(2, "0");
    // Snap minute to nearest 15 for dropdown or keep exact
    const minute = String(m).padStart(2, "0");
    return { hour12, minute, period };
  }, [selectedTimeStr]);

  // Sync calendar view when external value changes to a different month
  useEffect(() => {
    if (parsed) {
      setViewYear(parsed.year);
      setViewMonth(parsed.month);
    }
  }, [parsed?.year, parsed?.month]);

  // Quick Date Presets (Tomorrow, +2 Days, This Saturday)
  const quickPresets = useMemo<QuickDatePreset[]>(() => {
    const tomorrow = new Date(todayDate);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const twoDaysOut = new Date(todayDate);
    twoDaysOut.setDate(twoDaysOut.getDate() + 2);

    const nextSat = new Date(todayDate);
    const dayOfWeek = nextSat.getDay();
    const daysUntilSat = dayOfWeek === 6 ? 7 : 6 - dayOfWeek;
    nextSat.setDate(nextSat.getDate() + daysUntilSat);

    return [
      {
        label: "Tomorrow",
        sublabel: tomorrow.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
        }),
        dateStr: formatLocalDateStr(tomorrow),
      },
      {
        label: twoDaysOut.toLocaleDateString("en-GB", { weekday: "short" }),
        sublabel: twoDaysOut.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
        }),
        dateStr: formatLocalDateStr(twoDaysOut),
      },
      {
        label: "Saturday",
        sublabel: nextSat.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
        }),
        dateStr: formatLocalDateStr(nextSat),
      },
    ];
  }, [todayDate]);

  const emitChange = useCallback(
    (newDateStr: string, newTimeStr: string) => {
      if (!newDateStr) return;
      const safeTime = newTimeStr || "10:00";
      onChange(`${newDateStr}T${safeTime}`);
    },
    [onChange]
  );

  // If no value is set initially, initialize with Tomorrow at 10:00 AM when mounted
  useEffect(() => {
    if (!value) {
      const tomorrowStr = formatLocalDateStr(defaultInitialDate);
      emitChange(tomorrowStr, "10:00");
    }
  }, [value, defaultInitialDate, emitChange]);

  const handleSelectDateStr = (dateStr: string) => {
    const [y, m] = dateStr.split("-").map(Number);
    if (y && m) {
      setViewYear(y);
      setViewMonth(m - 1);
    }
    emitChange(dateStr, selectedTimeStr);
  };

  const handleSelectDay = (day: number) => {
    const formattedMonth = String(viewMonth + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    const dateStr = `${viewYear}-${formattedMonth}-${formattedDay}`;
    emitChange(dateStr, selectedTimeStr);
  };

  const handleSelectTime = (time24: string) => {
    const baseDate = selectedDateStr || formatLocalDateStr(defaultInitialDate);
    emitChange(baseDate, time24);
  };

  const handleTimePartChange = (
    part: "hour12" | "minute" | "period",
    newVal: string
  ) => {
    const nextHour12 = part === "hour12" ? newVal : timeParts12.hour12;
    const nextMinute = part === "minute" ? newVal : timeParts12.minute;
    const nextPeriod =
      part === "period" ? (newVal as "AM" | "PM") : timeParts12.period;

    let h24 = parseInt(nextHour12, 10);
    if (nextPeriod === "PM" && h24 < 12) h24 += 12;
    if (nextPeriod === "AM" && h24 === 12) h24 = 0;

    const time24 = `${String(h24).padStart(2, "0")}:${nextMinute}`;
    handleSelectTime(time24);
  };

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const canGoPrevMonth = useMemo(() => {
    if (!disallowPastDates) return true;
    return (
      viewYear > todayDate.getFullYear() ||
      (viewYear === todayDate.getFullYear() && viewMonth > todayDate.getMonth())
    );
  }, [disallowPastDates, viewYear, viewMonth, todayDate]);

  const firstDayOfMonth = useMemo(
    () => new Date(viewYear, viewMonth, 1).getDay(),
    [viewYear, viewMonth]
  );

  const daysInMonth = useMemo(
    () => new Date(viewYear, viewMonth + 1, 0).getDate(),
    [viewYear, viewMonth]
  );

  const isDayDisabled = useCallback(
    (day: number) => {
      if (!disallowPastDates) return false;
      const formattedMonth = String(viewMonth + 1).padStart(2, "0");
      const formattedDay = String(day).padStart(2, "0");
      const candidateStr = `${viewYear}-${formattedMonth}-${formattedDay}`;
      return candidateStr < todayStr;
    },
    [disallowPastDates, viewYear, viewMonth, todayStr]
  );

  const formattedSummary = useMemo(() => {
    if (!selectedDateStr) return "Select date & time";
    const combined = new Date(`${selectedDateStr}T${selectedTimeStr || "10:00"}`);
    if (isNaN(combined.getTime())) return "Select date & time";

    const datePart = combined.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    const timePart = combined.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    return `${datePart} • ${timePart}`;
  }, [selectedDateStr, selectedTimeStr]);

  return {
    viewYear,
    viewMonth,
    monthLabel: `${MONTH_NAMES[viewMonth]} ${viewYear}`,
    firstDayOfMonth,
    daysInMonth,
    todayStr,
    selectedDateStr,
    selectedTimeStr,
    timeParts12,
    quickPresets,
    canGoPrevMonth,
    goToPrevMonth,
    goToNextMonth,
    handleSelectDay,
    handleSelectDateStr,
    handleSelectTime,
    handleTimePartChange,
    isDayDisabled,
    formattedSummary,
  };
}
