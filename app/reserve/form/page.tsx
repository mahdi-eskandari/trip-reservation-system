"use client";

import CheckOut from "@/components/CheckOut";
import { useEffect, useState } from "react";

export default function ReserveFormPage() {
  const [tripId, setTripId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedTripId = window.sessionStorage.getItem("selectedTripId");
    setTripId(storedTripId);
    setIsLoading(false);
  }, []);


  return (
    <main className="min-h-[100.2vh] bg-slate-50">
      <CheckOut tripId={tripId} />
    </main>
  );
}

