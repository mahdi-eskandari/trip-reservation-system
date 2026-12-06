// components/TripCard.tsx
'use client'
import React from "react";
import { Wifi, Snowflake, Zap } from "lucide-react";
import { BUS_COMPANIES, CompanyInfo } from "../constants/companies";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";




export interface Trip {
  _id: string;
  origin: string;
  destination: string;
  departureTime: string;
  duration: number; // in minutes
  price: number;
  busType: 'VIP' | 'Normal';
    capacity?: number;
  availableSeats: number;
  status: "active" | "completed" | "cancelled";
  isPopular?: boolean;
  hasWifi: boolean;
  hasAirConditioning: boolean;
  hasPowerOutlet: boolean;
  company: "Royal Safar" | "Hamsafar" | "Iran Peyma" | "Seir o Safar"

  
}

interface TripCardProps {
  trip: Trip; // or your specific Trip interface
  handleConfirm?: any;}


// Map company string to constant object
const getCompanyInfo = (companyName: Trip["company"]): CompanyInfo => {
  switch (companyName) {
    case "Royal Safar":
      return BUS_COMPANIES.ROYAL_SAFAR;
    case "Hamsafar":
      return BUS_COMPANIES.HAMSAFAR;
    case "Seir o Safar":
      return BUS_COMPANIES.SEIR_O_SAFAR;
    case "Iran Peyma":
      return BUS_COMPANIES.IRAN_PEYMA;
    default:
      return BUS_COMPANIES.HAMSAFAR;
  }
};



export const TripCard: React.FC<TripCardProps> = ({ trip, handleConfirm }) => {

  const companyInfo = getCompanyInfo(trip.company);
  const CompanyIcon = companyInfo.icon;
    const router = useRouter();

  // Format departure time
  const departureDate = new Date(trip.departureTime);
  const formattedDeparture = departureDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  // Calculate arrival time
  const arrivalDate = new Date(departureDate.getTime() + trip.duration * 60000);
  const formattedArrival = arrivalDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  // Duration in hours and minutes
  const hours = Math.floor(trip.duration / 60);
  const minutes = trip.duration % 60;
  const formattedDuration = `${hours}h ${minutes > 0 ? `${minutes}m` : ""}`;

  const isSoldOut = trip.availableSeats === 0 || trip.status !== "active";



   const handleSelectTrip = () => {
    // Save tripId in browser session storage
    sessionStorage.setItem("selectedTripId", trip._id);
    // Navigate cleanly to the form page without query params
    router.push("/reserve/form");
  };

  return (
<div
  className={`relative flex flex-col justify-between gap-4 rounded-2xl p-8 lg:p-4 shadow-sm transition hover:shadow-md  lg:flex-row lg:items-center ${
    trip.isPopular
      ? "border-2 border-orange-300/50 bg-[#ffdeba4f]  before:rounded-br-xl before:rounded-tl-xl  before:absolute before:-top-[1px] before:left-[-1px] before:flex before:items-center before:gap-1.5 before:bg-amber-500 before:px-3 before:py-1 before:text-[12px] before:text-white before:shadow-sm before:content-['★_Recommended'] "
      : "border border-slate-100 bg-white"
  }`}
>      {/* 1. Company Info */}
      <div className="flex items-center gap-3 lg:min-w-[160px]">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-sm sm:h-11 sm:w-11 ${companyInfo.bgColor}`}
        >
          <CompanyIcon className={`h-5 w-5 ${companyInfo.iconColor}`} />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-slate-800">
            {companyInfo.name}
          </span>
          <span className="text-[11px] font-medium text-slate-400">
            {companyInfo.tagline}
          </span>
        </div>
      </div>

      {/* 2. Route & Times */}
      <div className="flex flex-1 items-center justify-between gap-2 border-y border-slate-100 py-3 sm:py-2.5 lg:border-y-0 lg:py-0">
        {/* Origin */}
        <div className="flex flex-col">
          <p className="text-xs font-medium text-slate-500">{trip.origin}</p>
          <span className="text-lg font-bold text-blue-800 sm:text-xl">{formattedDeparture}</span>
        </div>

        {/* Duration & Bus Type */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-[11px] font-semibold text-slate-400">{formattedDuration}</span>
          <div className="relative my-0.5 flex w-20 items-center justify-center sm:w-24">
            <div className="h-[2px] w-full bg-slate-200" />
            <span className="absolute text-xs font-bold text-slate-400">→</span>
          </div>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-600">
            {trip.busType}
          </span>
        </div>

        {/* Destination */}
        <div className="flex flex-col text-right lg:text-left">
          <p className="text-xs font-medium text-slate-500">{trip.destination}</p>
          <span className="text-lg font-bold text-blue-800 sm:text-xl">{formattedArrival}</span>
        </div>
      </div>

      {/* Vertical Divider (Only large screens) */}
      <div className="hidden h-12 w-[1.5px] bg-slate-200 lg:block dark:bg-slate-700" />

      {/* 3. Amenities & Seats Badge */}
      <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-center lg:gap-1.5">
        <div className="flex items-center gap-1.5">
          <div className="rounded-full bg-slate-100 p-1.5" title="Wi-Fi">
            <Wifi
              className={`h-4 w-4 ${
                trip.hasWifi ? "text-blue-700" : "text-slate-300"
              }`}
            />
          </div>

          <div className="rounded-full bg-slate-100 p-1.5" title="Air Conditioning">
            <Snowflake
              className={`h-4 w-4 ${
                trip.hasAirConditioning ? "text-blue-400" : "text-slate-300"
              }`}
            />
          </div>

          <div className="rounded-full bg-slate-100 p-1.5" title="Power Outlet">
            <Zap
              className={`h-4 w-4 ${
                trip.hasPowerOutlet ? "text-amber-500" : "text-slate-300"
              }`}
            />
          </div>
        </div>

        <span
          className={`text-xs font-semibold ${
            trip.availableSeats <= 5 ? "text-rose-500" : "text-emerald-600"
          }`}
        >
          {trip.availableSeats > 0 ? `${trip.availableSeats} seats left` : "Sold out"}
        </span>
      </div>

      {/* 4. Price & CTA Button */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0 lg:flex-col lg:items-end lg:gap-1.5">
        <div className="text-left lg:text-right">
          <span className="text-xl font-black text-slate-900">
            ${trip.price?.toFixed(2) ?? "0.00"}
          </span>
        </div>

{/* <Link href={`/reserve/form?tripId=${trip._id}`}> */}
        <button
        onClick={handleSelectTrip}
          disabled={isSoldOut}
          className="rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none sm:text-sm"
        >
          {isSoldOut ? "Sold Out" : "Select Seats"}
        </button>
{/* </Link> */}
      </div>
    </div>
  );
};
