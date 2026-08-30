import React from "react";
import { ShieldCheck, Clock, Headphones, BadgePercent } from "lucide-react";

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function FeaturesSection() {
  const features: FeatureItem[] = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-500" />,
      title: "100% Secure Payment",
      description: "Transactions are encrypted and verified through trusted national banking systems.",
    },
    {
      icon: <Clock className="h-6 w-6 text-sky-500" />,
      title: "Real-time Timetable",
      description: "Live schedule updates and immediate seat availability directly from bus terminals.",
    },
    {
      icon: <BadgePercent className="h-6 w-6 text-amber-500" />,
      title: "Best Price Guarantee",
      description: "Transparent pricing without any hidden charges and special holiday discounts.",
    },
    {
      icon: <Headphones className="h-6 w-6 text-indigo-500" />,
      title: "24/7 Support",
      description: "Our dedicated support team is here to assist you at every step of your trip.",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Why Book With Us?
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
           We make finding and booking bus tickets simple, fast, and convenient.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/50 p-6 text-center transition hover:-translate-y-1 hover:border-slate-200 hover:shadow-sm"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
                {feature.icon}
              </div>
              <h3 className="text-base font-bold text-slate-800">{feature.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
