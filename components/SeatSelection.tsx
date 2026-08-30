"use client";

import React, { useState } from "react";
import { User, Check } from "lucide-react";

export type SeatStatus = "available" | "booked_male" | "booked_female" | "disabled";

export interface Seat {
  id: number;
  row: number; // 1 to 3 (Row 1: top, Row 2: middle top, Row 3: bottom single seat)
  col: number; // Column index from front to back
  status: SeatStatus;
}

// 25-seat standard VIP bus layout
const initialSeats: Seat[] = [
  // Front Section (Top Double Seats)
  { id: 1, row: 1, col: 1, status: "booked_male" },
  { id: 2, row: 2, col: 1, status: "booked_male" },
  { id: 3, row: 1, col: 2, status: "booked_male" },
  { id: 4, row: 2, col: 2, status: "booked_male" },
  { id: 7, row: 1, col: 3, status: "available" },
  { id: 8, row: 2, col: 3, status: "available" },
  { id: 10, row: 1, col: 4, status: "available" },
  { id: 11, row: 2, col: 4, status: "available" },

  // Rear Section (Top Double Seats)
  { id: 14, row: 1, col: 6, status: "available" },
  { id: 15, row: 2, col: 6, status: "available" },
  { id: 17, row: 1, col: 7, status: "available" },
  { id: 18, row: 2, col: 7, status: "available" },
  { id: 20, row: 1, col: 8, status: "available" },
  { id: 21, row: 2, col: 8, status: "available" },
  { id: 23, row: 1, col: 9, status: "available" },
  { id: 24, row: 2, col: 9, status: "available" },

  // Bottom Single Seats (Row 3)
  { id: 5, row: 3, col: 1, status: "booked_male" },
  { id: 6, row: 3, col: 2, status: "booked_male" },
  { id: 9, row: 3, col: 3, status: "booked_male" },
  { id: 12, row: 3, col: 4, status: "available" },
  { id: 13, row: 3, col: 5, status: "available" },
  { id: 16, row: 3, col: 6, status: "available" },
  { id: 19, row: 3, col: 7, status: "available" },
  { id: 22, row: 3, col: 8, status: "available" },
  { id: 25, row: 3, col: 9, status: "available" },
];

export default function SeatSelection() {
  const [selectedSeatIds, setSelectedSeatIds] = useState<number[]>([]);

  const handleSeatClick = (seat: Seat) => {
    if (seat.status !== "available") return;

    setSelectedSeatIds((prev) =>
      prev.includes(seat.id)
        ? prev.filter((id) => id !== seat.id)
        : [...prev, seat.id]
    );
  };

  const getSeatStyle = (seat: Seat, isSelected: boolean) => {
    if (isSelected) {
      return "bg-emerald-500 text-white border-emerald-600 shadow-md scale-105";
    }
    switch (seat.status) {
      case "available":
        return "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer shadow-sm";
      case "booked_male":
        return "bg-amber-50 text-amber-500 border border-amber-200 cursor-not-allowed opacity-80";
      case "booked_female":
        return "bg-purple-50 text-purple-500 border border-purple-200 cursor-not-allowed opacity-80";
      case "disabled":
      default:
        return "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
      {/* Legend / راهنمای رنگ‌ها */}
      <div className="flex flex-wrap items-center justify-end gap-6 mb-8 text-xs font-semibold text-slate-600 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md bg-blue-600"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md bg-emerald-500"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-500">
            <User className="w-2.5 h-2.5" />
          </div>
          <span>Reserved (Male)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-500">
            <User className="w-2.5 h-2.5" />
          </div>
          <span>Reserved (Female)</span>
        </div>
      </div>

      {/* Bus Body */}
      <div className="relative border-2 border-slate-200 rounded-[40px] p-6 bg-slate-50/50 shadow-inner overflow-x-auto">
        {/* Front of Bus indicator */}
        <div className="flex items-center justify-between mb-4 border-b border-dashed border-slate-200 pb-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <span>Front of Bus</span>
            <div className="w-2 h-2 rounded-full bg-slate-300"></div>
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Back of Bus
          </span>
        </div>

        {/* Bus Grid Layout */}
        <div className="min-w-[650px] flex flex-col gap-3 py-2">
          {/* Row 1: Top Seats */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12"></div> {/* Empty space aligned with driver */}
            {Array.from({ length: 9 }).map((_, colIdx) => {
              const seat = initialSeats.find(
                (s) => s.row === 1 && s.col === colIdx + 1
              );
              if (!seat) return <div key={colIdx} className="w-11 h-11" />;

              const isSelected = selectedSeatIds.includes(seat.id);
              return (
                <button
                  key={seat.id}
                  disabled={seat.status !== "available"}
                  onClick={() => handleSeatClick(seat)}
                  className={`w-11 h-11 rounded-xl font-bold text-sm flex items-center justify-center transition-all ${getSeatStyle(
                    seat,
                    isSelected
                  )}`}
                >
                  {isSelected ? (
                    <Check className="w-5 h-5" />
                  ) : seat.status.startsWith("booked") ? (
                    <User className="w-4 h-4" />
                  ) : (
                    seat.id
                  )}
                </button>
              );
            })}
          </div>

          {/* Row 2: Top Inner Seats */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12"></div>
            {Array.from({ length: 9 }).map((_, colIdx) => {
              const seat = initialSeats.find(
                (s) => s.row === 2 && s.col === colIdx + 1
              );
              if (!seat) return <div key={colIdx} className="w-11 h-11" />;

              const isSelected = selectedSeatIds.includes(seat.id);
              return (
                <button
                  key={seat.id}
                  disabled={seat.status !== "available"}
                  onClick={() => handleSeatClick(seat)}
                  className={`w-11 h-11 rounded-xl font-bold text-sm flex items-center justify-center transition-all ${getSeatStyle(
                    seat,
                    isSelected
                  )}`}
                >
                  {isSelected ? (
                    <Check className="w-5 h-5" />
                  ) : seat.status.startsWith("booked") ? (
                    <User className="w-4 h-4" />
                  ) : (
                    seat.id
                  )}
                </button>
              );
            })}
          </div>

          {/* Aisle (راهرو وسط اتوبوس) */}
          <div className="h-6 flex items-center justify-center">
            <div className="w-full border-t border-dashed border-slate-200"></div>
          </div>

          {/* Row 3: Bottom Single Seats + Driver */}
          <div className="flex items-center gap-3">
            {/* Driver Seat Icon */}
            <div className="w-12 h-12 rounded-xl bg-slate-200 border border-slate-300 flex flex-col items-center justify-center text-slate-500 text-[10px] font-bold">
              <span className="text-base">🛞</span>
            </div>

            {Array.from({ length: 9 }).map((_, colIdx) => {
              const seat = initialSeats.find(
                (s) => s.row === 3 && s.col === colIdx + 1
              );
              if (!seat) return <div key={colIdx} className="w-11 h-11" />;

              const isSelected = selectedSeatIds.includes(seat.id);
              return (
                <button
                  key={seat.id}
                  disabled={seat.status !== "available"}
                  onClick={() => handleSeatClick(seat)}
                  className={`w-11 h-11 rounded-xl font-bold text-sm flex items-center justify-center transition-all ${getSeatStyle(
                    seat,
                    isSelected
                  )}`}
                >
                  {isSelected ? (
                    <Check className="w-5 h-5" />
                  ) : seat.status.startsWith("booked") ? (
                    <User className="w-4 h-4" />
                  ) : (
                    seat.id
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Info & Action */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-6">
        <div>
          <p className="text-xs text-slate-500">Selected Seats:</p>
          <p className="text-base font-bold text-slate-900">
            {selectedSeatIds.length > 0
              ? selectedSeatIds.join(", ")
              : "No seat selected"}
          </p>
        </div>

        <button
          disabled={selectedSeatIds.length === 0}
          className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
            selectedSeatIds.length > 0
              ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md cursor-pointer"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          }`}
        >
          Continue to Booking ({selectedSeatIds.length})
        </button>
      </div>
    </div>
  );
}
