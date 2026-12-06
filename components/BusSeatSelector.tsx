"use client";

import React, { useMemo } from "react";
import { User, Check } from "lucide-react";

export type SeatStatus = "available" | "booked_male" | "booked_female" | "disabled";
export type BusType = "vip" | "classic" | string;

export interface Seat {
  id: number;
  row: number;
  col: number;
  status: SeatStatus;
}

export interface BookedSeatInfo {
  seatNumber: number;
  gender?: "male" | "female";
}

export interface BusSeatSelectorProps {
  busType?: BusType;
  totalSeats?: number;
  availableSeatsCount?: number;
  bookedSeats?: BookedSeatInfo[];
  selectedSeats: number[];
  onSeatToggle: (seatId: number) => void;
}

// 25-Seat Standard Layout (3 Rows)
const generate25SeatsLayout = (
  bookedMap: Map<number, SeatStatus>
): { seats: Seat[]; totalCols: number } => {
  const seats: Seat[] = [];
  const totalCols = 9;
  let seatCounter = 1;

  for (let col = 1; col <= totalCols && seatCounter <= 25; col++) {
    // Single seat row (Top)
    seats.push({
      id: seatCounter,
      row: 1,
      col,
      status: bookedMap.get(seatCounter) || "available",
    });
    seatCounter++;

    // Paired seat row 1 (Bottom top)
    if (seatCounter <= 25) {
      seats.push({
        id: seatCounter,
        row: 2,
        col,
        status: bookedMap.get(seatCounter) || "available",
      });
      seatCounter++;
    }

    // Paired seat row 2 (Bottom low)
    if (seatCounter <= 25) {
      seats.push({
        id: seatCounter,
        row: 3,
        col,
        status: bookedMap.get(seatCounter) || "available",
      });
      seatCounter++;
    }
  }

  return { seats, totalCols };
};

// 44-Seat VIP Layout (4 Rows: 2 + 2)
const generate44SeatsLayout = (
  bookedMap: Map<number, SeatStatus>
): { seats: Seat[]; totalCols: number } => {
  const seats: Seat[] = [];
  const totalCols = 11;
  let seatCounter = 1;

  for (let col = 1; col <= totalCols && seatCounter <= 44; col++) {
    for (let row = 1; row <= 4 && seatCounter <= 44; row++) {
      seats.push({
        id: seatCounter,
        row,
        col,
        status: bookedMap.get(seatCounter) || "available",
      });
      seatCounter++;
    }
  }

  return { seats, totalCols };
};

export default function BusSeatSelector({
  busType = "classic",
  totalSeats,
  availableSeatsCount,
  bookedSeats = [],
  selectedSeats,
  onSeatToggle,
}: BusSeatSelectorProps) {
  const isVip = busType.toLowerCase().includes("vip") || totalSeats === 44;
  const resolvedTotalSeats = totalSeats ?? (isVip ? 44 : 25);

  const bookedMap = useMemo(() => {
    const map = new Map<number, SeatStatus>();

    // 1. Add explicitly booked seats
    bookedSeats.forEach((item) => {
      map.set(
        item.seatNumber,
        item.gender === "female" ? "booked_female" : "booked_male"
      );
    });

    // 2. Mock remaining booked seats if availableSeatsCount is passed
    if (
      typeof availableSeatsCount === "number" &&
      availableSeatsCount < resolvedTotalSeats
    ) {
      const neededBookedCount = resolvedTotalSeats - availableSeatsCount;
      let currentBookedCount = map.size;

      for (
        let i = 1;
        i <= resolvedTotalSeats && currentBookedCount < neededBookedCount;
        i++
      ) {
        if (!map.has(i)) {
          map.set(i, i % 2 === 0 ? "booked_female" : "booked_male");
          currentBookedCount++;
        }
      }
    }

    return map;
  }, [bookedSeats, resolvedTotalSeats, availableSeatsCount]);

  const { seats, totalCols } = useMemo(() => {
    return isVip
      ? generate44SeatsLayout(bookedMap)
      : generate25SeatsLayout(bookedMap);
  }, [isVip, bookedMap]);

  const getSeatStyle = (seat: Seat, isSelected: boolean) => {
    if (isSelected) {
      return "bg-emerald-600 text-white border-emerald-700 shadow-md scale-105";
    }
    switch (seat.status) {
      case "available":
        return "border border-slate-200 bg-white text-slate-700 hover:border-blue-500 hover:bg-blue-50/60 cursor-pointer shadow-sm";
      case "booked_male":
        return "bg-amber-50 text-amber-600 border border-amber-200 cursor-not-allowed opacity-80";
      case "booked_female":
        return "bg-purple-50 text-purple-600 border border-purple-200 cursor-not-allowed opacity-80";
      case "disabled":
      default:
        return "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed";
    }
  };

  const renderSeatRow = (rowNumber: number) => {
    return (
      <div className="flex items-center gap-2.5">
        {Array.from({ length: totalCols }).map((_, colIdx) => {
          const colNumber = colIdx + 1;
          const seat = seats.find(
            (s) => s.row === rowNumber && s.col === colNumber
          );

          if (!seat) {
            return (
              <div
                key={`empty-${rowNumber}-${colNumber}`}
                className="h-10 w-10 shrink-0"
              />
            );
          }

          const isSelected = selectedSeats.includes(seat.id);

          return (
            <button
              key={seat.id}
              type="button"
              disabled={seat.status !== "available"}
              onClick={() => onSeatToggle(seat.id)}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-all ${getSeatStyle(
                seat,
                isSelected
              )}`}
            >
              {isSelected ? (
                <Check className="h-4 w-4 stroke-[3]" />
              ) : seat.status.startsWith("booked") ? (
                <User className="h-3.5 w-3.5" />
              ) : (
                seat.id
              )}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-block rounded-lg bg-slate-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {isVip
              ? `VIP Bus (${resolvedTotalSeats} Seats)`
              : `Standard Bus (${resolvedTotalSeats} Seats)`}
          </span>
          {typeof availableSeatsCount === "number" && (
            <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
              {availableSeatsCount} Seats Available
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
          <div className="flex items-center gap-1.5">
            <div className="h-3.5 w-3.5 rounded border border-slate-300 bg-white" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3.5 w-3.5 rounded bg-emerald-600" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex h-3.5 w-3.5 items-center justify-center rounded border border-amber-300 bg-amber-100 text-amber-600">
              <User className="h-2 w-2" />
            </div>
            <span>Male</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex h-3.5 w-3.5 items-center justify-center rounded border border-purple-300 bg-purple-100 text-purple-600">
              <User className="h-2 w-2" />
            </div>
            <span>Female</span>
          </div>
        </div>
      </div>

      <div className="relative overflow-x-auto rounded-[32px] border-2 border-slate-200 bg-slate-50/60 p-6 shadow-inner">
        <div className="mb-4 flex items-center justify-between border-b border-dashed border-slate-200 pb-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
            <span>Front of Bus</span>
            <div className="h-2 w-2 rounded-full bg-slate-300" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Back of Bus
          </span>
        </div>

        <div className="flex min-w-[720px] flex-col gap-2.5 py-2">
          {/* Top Section */}
          {renderSeatRow(1)}
          {isVip && renderSeatRow(2)}

          {/* Center Aisle */}
          <div className="my-1 flex h-6 items-center justify-center">
            <div className="w-full border-t border-dashed border-slate-200" />
          </div>

          {/* Bottom Section */}
          {renderSeatRow(isVip ? 3 : 2)}
          {renderSeatRow(isVip ? 4 : 3)}
        </div>
      </div>
    </div>
  );
}
