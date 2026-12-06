import React from "react";
import Link from "next/link";
import connectDB from "@/lib/mongodb";
import { Trip as TripModel } from "@/app/model/Trip";
import { TripCard, type Trip } from "@/components/TripCard";
import Hero from "@/components/Hero";
import HowItWorksSection from "@/components/HowItWorksSection";
import FeaturesSection from "@/components/FeaturesSection";
import FaqSection from "@/components/FaqSection";
// import SeatSelection from "@/components/SeatSelection";

// Direct database fetch via Server Component
async function getTrips(): Promise<Trip[]> {
  try {
    await connectDB();
    const trips = await TripModel.find({}).lean();
    return JSON.parse(JSON.stringify(trips));
  } catch (error) {
    console.error("Error fetching trips directly from DB:", error);
    return [];
  }
}

export default async function HomePage() {
  const trips = await getTrips();

  return (
    <main className="w-full min-h-screen bg-slate-50">
      {/* 1. Hero & Search Bar */}
      <Hero />

      {/* 2. Featured Trips Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Trips</h2>
            <p className="text-sm text-slate-500 mt-1">Popular routes available for booking</p>
          </div>
        </div>

        {trips.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            No featured trips available right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {trips.slice(0, 4).map((trip) => (
              <TripCard key={trip._id} trip={trip} />
            ))}
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <Link
            href="/trips"
            className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-orange-600 hover:shadow-lg active:scale-95"
          >
            View All Trips
          </Link>
        </div>
      </section>
      {/* 3. How It Works Section */}
      <HowItWorksSection />
      
    {/* 4. Why Choose Us / Features Section */}
      <FeaturesSection />
      
      {/* 5. FAQ Section */}
      <FaqSection />






{/* <SeatSelection /> */}


    </main>
  );
}
