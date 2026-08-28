"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface SearchFormData {
  from: string;
  to: string;
  date: string;
}

export default function Hero() {
  const router = useRouter();

  const [formData, setFormData] = useState<SearchFormData>({
    from: "New York",
    to: "Washington DC",
    date: "2026-08-18",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSwap = () => {
    setFormData((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Clean up empty params
    const params = new URLSearchParams();
    if (formData.from.trim()) params.set("from", formData.from.trim());
    if (formData.to.trim()) params.set("to", formData.to.trim());
    if (formData.date.trim()) params.set("date", formData.date.trim());

    const targetUrl = `/trips?${params.toString()}`;
    console.log("Navigating to:", targetUrl); // بررسی در کنسول مرورگر (F12)

    router.push(targetUrl);
  };

  return (
    <main className="bg-slate-50">
      <section className="relative z-20 mx-auto -mt-32 max-w-6xl px-6 md:-mt-12">
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
          <form className="grid grid-cols-1 gap-3 md:grid-cols-4" onSubmit={handleSearch}>
            <div className="relative flex flex-col gap-3 md:col-span-2 md:flex-row">
              {/* From City */}
              <div className="w-full">
                <label className="text-xs font-semibold uppercase text-slate-400">From City</label>
                <input
                  name="from"
                  type="text"
                  placeholder="Departure city"
                  value={formData.from}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
                />
              </div>

              {/* Swap Button */}
              <button
                type="button"
                onClick={handleSwap}
                title="Swap Cities"
                className="absolute right-11 top-[59%] z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-orange-50 hover:text-orange-600 active:scale-95 md:left-1/2 md:top-[68%]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="h-5 w-5 rotate-90 md:h-4 md:w-4 md:rotate-0"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
                  />
                </svg>
              </button>

              {/* To City */}
              <div className="w-full">
                <label className="text-xs font-semibold uppercase text-slate-400">To City</label>
                <input
                  name="to"
                  type="text"
                  placeholder="Destination city"
                  value={formData.to}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Departure Date */}
            <div>
              <label className="text-xs font-semibold uppercase text-slate-400">Departure Date</label>
              <input
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:border-orange-500 focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-orange-600 active:scale-95"
              >
                Search Trips
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
