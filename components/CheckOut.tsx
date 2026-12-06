"use client";

import React, { useEffect, useState } from "react";
import BusSeatSelector from "./BusSeatSelector";
import {
    LoaderCircle,
  Bus,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  ShieldCheck,
  Timer,
  Tag,
  CreditCard,
  ArrowRight,
} from "lucide-react";

export interface ITrip {
  _id: string;
  operator?: string;
  busType?: "vip" | "classic" | string;
  totalSeats?: number;
  availableSeats?: number;
  price?: number;
  origin?: string;
  originTerminal?: string;
  destination?: string;
  destinationTerminal?: string;
  departureDate?: string;
  departureTime?: string;
  bookedSeats?: { seatNumber: number; gender?: "male" | "female" }[];
  [key: string]: any;
}
interface CheckOutProps {
  tripId: string;
}


export default function CheckOut({ tripId }: CheckOutProps) {
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [trip, setTrip] = useState<ITrip | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const tripId = sessionStorage.getItem("selectedTripId");

    if (!tripId) {
      setError("No trip selected. Please go back and select a trip.");
      setLoading(false);
      return;
    }

    const fetchTrip = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`/api/trips/${tripId}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch trip details");
        }

        setTrip(data);
      } catch (err: any) {
        setError(err.message || "An unexpected error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, []);



  // Helper functions for safe formatting
const formatDepartureDate = (trip: ITrip | null): string => {
  if (!trip) return "---";
  const rawDate = trip.departureDate || trip.departureTime || trip.date;
  if (!rawDate) return "---";

  try {
    const d = new Date(rawDate);
    if (isNaN(d.getTime())) return String(rawDate);
    // Formats as YYYY-MM-DD in local time
    return d.toLocaleDateString("en-CA");
  } catch {
    return String(rawDate);
  }
};

const formatDepartureTime = (trip: ITrip | null): string => {
  if (!trip) return "---";
  // If you have a separate string field like "14:30"
  if (trip.time && typeof trip.time === "string" && !trip.time.includes("T")) {
    return trip.time;
  }
  
  const rawTime = trip.departureTime || trip.departureDate || trip.time;
  if (!rawTime) return "---";

  try {
    const d = new Date(rawTime);
    if (isNaN(d.getTime())) return String(rawTime);
    // Returns HH:MM in local 24-hour format
    return d.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  } catch {
    return String(rawTime);
  }
};


  const handleSeatToggle = (seatId: number) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId].sort((a, b) => a - b)
    );
  };

  // Price calculations
  const unitPrice = trip?.price || 0;
  const totalPrice = unitPrice * selectedSeats.length;

if (loading) {
  return (
     <div
          className="flex min-h-[calc(100svh-80px)] w-full items-center justify-center bg-slate-50 px-4"
          role="status"
          aria-live="polite"
          aria-label="Loading page"
        >
          <div className="flex flex-col items-center">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-slate-200" />
    
              <LoaderCircle
                className="absolute inset-0 h-20 w-20 animate-spin text-blue-600"
                strokeWidth={1.5}
              />
    
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
                <Bus className="h-6 w-6 text-blue-600" />
              </div>
            </div>
    
            <p className="mt-5 text-sm font-semibold text-slate-700">
              Loading your trip
            </p>
    
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600" />
            </div>
          </div>
    
          <span className="sr-only">Loading page, please wait.</span>
        </div>
  );
}


  if (error || !trip) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
          {error || "Trip not found"}
        </div>
      </div>
    );
  }

  const isVip = trip.busType?.toLowerCase().includes("vip") || trip.totalSeats === 44;

  return (
    <div className="min-h-[49.2vh] bg-slate-50 py-8 text-slate-900">
      <div className="mx-auto max-w-6xl px-4">
        {/* Reservation Timeout Alert */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-amber-900 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-200 text-amber-800">
              <Timer className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <p className="text-sm font-bold">Seats Reserved Temporarily</p>
              <p className="text-xs text-amber-700">
                Please complete the checkout before the timer expires to hold your seats.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 font-mono text-base font-black text-amber-600 shadow-inner">
            <span>15:00</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Left Column */}
          <div className="space-y-6 lg:col-span-8">
            {/* 1. Visual Bus Seat Selector */}
            <BusSeatSelector
              busType={trip.busType}
              totalSeats={isVip ? 44 : 25}
              availableSeatsCount={trip.availableSeats}
              bookedSeats={trip.bookedSeats || []}
              selectedSeats={selectedSeats}
              onSeatToggle={handleSeatToggle}
            />

            {/* 2. Dynamic Trip Details */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Bus className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      {trip.operator || "Bus Operator"}
                    </h2>
                    <span className="text-xs font-semibold text-slate-500">
                      {isVip ? "VIP Bus (44 Seats)" : "Standard Bus (25 Seats)"}
                    </span>
                  </div>
                </div>
                <div className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
                  Selected Seats: {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                    <MapPin className="h-4 w-4 text-emerald-500" />
                    <span>Departure Origin</span>
                  </div>
                  <p className="text-base font-bold text-slate-900">{trip.origin || "Origin City"}</p>
                  <p className="text-xs text-slate-500">{trip.originTerminal || "Main Terminal"}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                    <MapPin className="h-4 w-4 text-rose-500" />
                    <span>Destination</span>
                  </div>
                  <p className="text-base font-bold text-slate-900">{trip.destination || "Destination City"}</p>
                  <p className="text-xs text-slate-500">{trip.destinationTerminal || "Main Terminal"}</p>
                </div>

<div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3.5">
  <Calendar className="h-5 w-5 text-slate-500" />
  <div>
    <p className="text-xs text-slate-400">Departure Date</p>
    <p className="text-sm font-bold text-slate-800">
      {formatDepartureDate(trip)}
    </p>
  </div>
</div>

<div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3.5">
  <Clock className="h-5 w-5 text-slate-500" />
  <div>
    <p className="text-xs text-slate-400">Departure Time</p>
    <p className="text-sm font-bold text-slate-800">
      {formatDepartureTime(trip)}
    </p>
  </div>
</div>

              </div>
            </div>

            {/* 3. Dynamic Passenger Details Form */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <User className="h-5 w-5 text-blue-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Passenger Information ({selectedSeats.length})
                </h2>
              </div>

              {selectedSeats.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 py-10 text-center">
                  <p className="text-sm font-medium text-slate-400">
                    Please select your seat(s) from the bus layout above to enter passenger details.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {selectedSeats.map((seatId, index) => (
                    <div
                      key={seatId}
                      className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between border-b border-slate-200/60 pb-2">
                        <span className="text-sm font-bold text-slate-800">
                          Passenger {index + 1}
                        </span>
                        <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-bold text-white">
                          Seat #{seatId}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                            Gender
                          </label>
                          <select className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium focus:border-blue-500 focus:outline-none">
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                          </select>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                            First Name
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Ali"
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-blue-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                            Last Name
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Rezaei"
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-blue-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                            National ID
                          </label>
                          <input
                            type="text"
                            placeholder="0012345678"
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-blue-500 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>


          </div>

          {/* Right Sidebar: Dynamic Summary & Checkout */}
          <div className="space-y-6 lg:col-span-4">
            <div className="sticky top-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 border-b border-slate-100 pb-3 text-base font-bold text-slate-900">
                Price Breakdown
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Unit Price</span>
                  <span className="font-semibold text-slate-900">
                    {unitPrice.toLocaleString()} $
                  </span>
                </div>

                <div className="flex justify-between text-slate-600">
                  <span>Ticket Price ({selectedSeats.length} Seats)</span>
                  <span className="font-semibold text-slate-900">
                    {totalPrice.toLocaleString()} $
                  </span>
                </div>

               

               

                <div className="border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-700">Total Payable:</span>
                    <span className="text-xl font-black text-blue-600">
                      {totalPrice.toLocaleString()}{" "}
                      <span className="text-[18px] font-medium text-blue-500">$</span>
                    </span>
                  </div>
                </div>
              </div>



              <button
                type="button"
                disabled={selectedSeats.length === 0}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold shadow-lg transition-all ${
                  selectedSeats.length > 0
                    ? "bg-blue-600 text-white shadow-blue-500/20 hover:bg-blue-700 active:scale-95 cursor-pointer"
                    : "bg-slate-200 text-slate-400 shadow-none cursor-not-allowed"
                }`}
              >
                <CreditCard className="h-4 w-4" />
                <span>Proceed to Payment</span>
                <ArrowRight className="h-4 w-4" />
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
