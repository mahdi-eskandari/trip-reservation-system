// app/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import  {TripCard}  from "../components/TripCard";

        
        export default function HomePage() {
          const [trips, setTrips] = useState([])
          
          useEffect(() => {
            const getTrips = async () => {
              try {
                const response = await fetch("/api/trips");
          
                if (!response.ok) {
                  throw new Error("Failed to fetch trips");
                }
          
                const data = await response.json();
                setTrips(data.trips)
          
              } catch (error) {
                console.error("Error fetching trips:", error);
              }
            };
          
            getTrips();
          }, []);


           useEffect(() => {
    console.log("trips:", trips);
  }, [trips]);




          

  return (
    <main className="min-h-screen bg-slate-50">









      

      {/* Trip List */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6 flex items-center justify-between ">
          <h2 className="text-2xl font-bold text-slate-900">Available Trips</h2>
        </div>

        <div className="space-y-4">
          {trips.slice(0,3).map((trip, index) => (
            <TripCard key={index} trip={trip} />
          ))}
        </div>
      </section>
    </main>
  );
}
