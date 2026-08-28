"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface DateItem {
  fullDate: string;  // YYYY-MM-DD
  dayName: string;   // Fri, Sat, etc.
  dayNumber: number; // 28, 29, etc.
  monthName: string; // Aug, Sep, etc.
  isPast: boolean;   // true if earlier than today
}

interface DateStripProps {
  currentDate?: string;
}

export function DateStrip({ currentDate }: DateStripProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Normalize today's date to midnight for accurate day comparison
  const todayStr = useMemo(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }, []);

  // Selected date or fallback to today
  const selectedDateStr = useMemo(() => {
    return currentDate || todayStr;
  }, [currentDate, todayStr]);

  // Generate an array of 7 consecutive days starting from 1 day before the selected date
  const daysList = useMemo<DateItem[]>(() => {
    const baseDate = currentDate ? new Date(currentDate) : new Date();
    const startDate = new Date(baseDate);
    startDate.setDate(startDate.getDate() - 1);

    const todayDateOnly = new Date();
    todayDateOnly.setHours(0, 0, 0, 0);

    const items: DateItem[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);

      const dOnly = new Date(d);
      dOnly.setHours(0, 0, 0, 0);

      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const fullDate = `${year}-${month}-${day}`;

      items.push({
        fullDate,
        dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
        dayNumber: d.getDate(),
        monthName: d.toLocaleDateString("en-US", { month: "short" }),
        isPast: dOnly.getTime() < todayDateOnly.getTime(),
      });
    }
    return items;
  }, [currentDate]);

  const handleSelectDate = (date: string, isPast: boolean) => {
    if (isPast) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("date", date);
    router.push(`/trips?${params.toString()}`);
  };

  return (
    <div className="w-full overflow-x-auto py-2 flex justify-center">
      <div className="flex items-center gap-3 min-w-max">
        {daysList.map((item) => {
          const isSelected = item.fullDate === selectedDateStr;

          // Compute button styling based on state
          let buttonClasses = "flex flex-col items-center justify-center rounded-2xl px-5 py-3 transition-all duration-200 border ";
          
          if (item.isPast) {
            buttonClasses += "border-slate-100 bg-slate-100/60 text-slate-300 cursor-not-allowed opacity-50";
          } else if (isSelected) {
            buttonClasses += "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/20 scale-105";
          } else {
            buttonClasses += "border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:bg-orange-50/50 cursor-pointer";
          }

          return (
            <button
              key={item.fullDate}
              type="button"
              disabled={item.isPast}
              onClick={() => handleSelectDate(item.fullDate, item.isPast)}
              className={buttonClasses}
            >
              <span
                className={`text-xs font-medium uppercase tracking-wider ${
                  item.isPast
                    ? "text-slate-300"
                    : isSelected
                    ? "text-orange-100"
                    : "text-slate-400"
                }`}
              >
                {item.dayName}
              </span>
              <span
                className={`text-xl font-bold mt-0.5 ${
                  item.isPast ? "text-slate-300" : ""
                }`}
              >
                {item.dayNumber}
              </span>
              <span
                className={`text-xs font-medium ${
                  item.isPast
                    ? "text-slate-300"
                    : isSelected
                    ? "text-orange-100"
                    : "text-slate-500"
                }`}
              >
                {item.monthName}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
