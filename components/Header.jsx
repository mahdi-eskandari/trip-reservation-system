"use client";

import { usePathname } from "next/navigation";
import React from 'react'
import Image from "next/image";
import { Bus, Search, User } from "lucide-react";
import Link from "next/link";

export default function Header() {

  const pathname = usePathname()
const visibleHeaderRoutes = [
    "/",
    "/my-tickets",
    "/trips",
    "/dashboard",
    "/admin"
  ];

  const shouldShowHeader =
    pathname !== null && visibleHeaderRoutes.includes(pathname);

  if (!shouldShowHeader) {
    return null;
  }

  const isHomePage = pathname === "/" || pathname === "/my-tickets" || pathname === "/admin" || pathname === "/trips";

  const activeStyle =
    "border-b-2 border-orange-500 text-white pb-1";

  const inactiveStyle =
    "text-gray-200 transition-colors hover:text-orange-400";

      const date = new Date();
const day = date.getDate();
const month = date.toLocaleString("en-US", { month: "long" });
const year = date.getFullYear();

  return (
    






  <section className="relative h-full w-full ">
      <div className="h-[300px] md:h-[400px] w-full">
        <img
          src="/hero.png"
          alt="Bus travel"
          className="h-full w-full object-cover mt-[-40px] hidden md:block"
        />
        <div className="md:hidden bg-blue-800 h-[140px] w-full"></div>
      </div>
      <div>
         
{/* <Header /> */}
<header
      className={`h-[140px] md:h-[90px] absolute left-0 top-0 md:top-10 z-50 w-full text-white backdrop-blur-sm flex items-center ${
        isHomePage ? "bg-black/30" : "bg-blue-900 "
      }`}
    >

      <div className="flex w-full flex-col items-center justify-center md:flex-row md:justify-between gap-0 px-10 py-0 md:h-[90px]">
        {/* لوگو - وسط در موبایل، چپ در دسکتاپ */}
        <Link
          href="/"
          className="flex shrink-0 items-center justify-center gap-2 mt-5 md:mt-0"
        >
          <img
            src="https://img.icons8.com/?size=100&id=9351&format=png&color=F97316"
            alt="RideEasy bus logo"
            className="h-8 w-8 "
          />

          <div className="flex flex-col leading-none">
            <span className=" font-bold text-2xl">
              Ride<span className="text-orange-500">Easy</span>
            </span>

            <span className="mt-1 text-gray-200 text-[10px]">
              Book Smart. Travel Easy.
            </span>
          </div>
        </Link>

        {/* منو - زیر لوگو در موبایل، راست در دسکتاپ */}
        <nav className="flex items-center gap-10 mt-4 mb-2">
          <Link
            href="/"
            className={pathname === "/" ? activeStyle : inactiveStyle}
          >
            Home
          </Link>

          <Link
            href="/my-tickets"
            className={
              pathname === "/my-tickets"
                ? activeStyle
                : inactiveStyle
            }
          >
            My Tickets
          </Link>

          <button
            type="button"
            className=" md:ml-10 flex items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 transition hover:bg-black/50"
          >
            <User className="h-5 w-5" />
            <span className="text-sm hidden md:block">User Profile</span>
          </button>
        </nav>
      </div>
    </header>

      </div>

      <div className='hidden md:block absolute top-[150px] text-white w-[320px] left-[65px]'>
<h1 className='text-4xl font-bold mt-2'>Your Journey, Our <span className='text-orange-500'>Priority</span></h1>
<p className='text-md mt-2'>Book bus tickets online in seconds and travel across the city, the easy way.</p>
      </div>















     

    </section>
  );
}




//   <section className="relative z-20 mx-auto md:-mt-12 -mt-32 max-w-6xl px-6">
//   <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
//     <form className="grid grid-cols-1 gap-3 md:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
      
//       {/* From & To with Swap Button */}
//       <div className="relative flex flex-col gap-3 md:col-span-2 md:flex-row">
//         {/* From City */}
//         <div className="w-full">
//           <label className="text-xs font-semibold uppercase text-slate-400">From City</label>
//           <input
//             type="text"
//             placeholder="Departure city"
//             defaultValue="New York"
//             className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
//           />
//         </div>

//         {/* Swap Button (Centered between inputs) */}
//         <button
//           type="button"
//           title="Swap Cities"
//           className="absolute md:left-1/2 right-11  top-[59%] z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-orange-50 hover:text-orange-600 active:scale-95 md:top-[68%]"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth="2"
//             stroke="currentColor"
//             className="w-5 h-5 md:h-4 md:w-4 rotate-90 md:rotate-0"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
//             />
//           </svg>
//         </button>

//         {/* To City */}
//         <div className="w-full">
//           <label className="text-xs font-semibold uppercase text-slate-400">To City</label>
//           <input
//             type="text"
//             placeholder="Destination city"
//             defaultValue="Washington DC"
//             className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
//           />
//         </div>
//       </div>

//       {/* Departure Date */}
//       <div>
//         <label className="text-xs font-semibold uppercase text-slate-400">Departure Date</label>
//         <input
//           type="date"
//           defaultValue="2026-08-18"
//           className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
//         />
//       </div>

//       {/* Submit Button */}
//       <div className="flex items-end">
//         <button
//           type="submit"
//           className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-orange-600 active:scale-95"
//         >
//           Search Trips
//         </button>
//       </div>

//     </form>
//   </div>
// </section>