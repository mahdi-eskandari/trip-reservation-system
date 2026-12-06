"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { TripCard, type Trip } from "@/components/TripCard";
import { DateStrip } from "@/components/DateStrip"; // Import DateStrip
import Hero from "@/components/Hero";

function TripsResultsContent() {
  const searchParams = useSearchParams();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const date = searchParams.get("date") || "";

  useEffect(() => {
    let isMounted = true;

    const fetchTrips = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (from) query.set("from", from);
        if (to) query.set("to", to);
        if (date) query.set("date", date);

        const res = await fetch(`/api/trips?${query.toString()}`, {
          cache: "no-store",
        });
        const data = await res.json();

        if (isMounted) {
          const results: Trip[] = Array.isArray(data) ? data : data.trips || [];
          setTrips(results);
        }
      } catch (error) {
        console.error("Error loading trips:", error);
        if (isMounted) setTrips([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTrips();

    return () => {
      isMounted = false;
    };
  }, [from, to, date]);



  const handleConfirm = async(id: string): Promise<void> => {

  }

  return (
    
        <main className="w-full min-h-screen bg-slate-50">



       {/* Hero */}
       <Hero />
    <div className="mx-auto max-w-[1100px] ">


       
      {/* Route Header */}
      <div className="mb-4 mt-8 mx-auto">
        <h1 className="text-2xl font-extrabold text-slate-800 ">
          <span className="capitalize text-orange-600">{from || "All"}</span>
          {" to "}
          <span className="capitalize text-orange-600">{to || "All"}</span>
        </h1>
      </div>

      {/* Horizontal Date Selector Box */}
      <div className="mb-8 rounded-2xl bg-slate-50/80 p-4 border border-slate-100">
        <DateStrip currentDate={date} />
      </div>

      {/* Trips List / Loading / Empty States */}
      {loading ? (
        <div className="py-16 text-center text-slate-500 font-medium">
          Loading matching trips...
        </div>
      ) : trips.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
          <p className="text-lg font-semibold text-slate-700">No trips found for this date</p>
          <p className="mt-1 text-sm">
            Try clicking on other dates above or changing your search filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 mb-14">
          {trips.map((trip) => (
            <TripCard key={trip._id} trip={trip} handleConfirm={handleConfirm}/>
          ))}
        </div>
      )}
    </div>
        </main>
  );
}

export default function TripsResultsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading page...</div>}>
      <TripsResultsContent />
    </Suspense>
  );
}
