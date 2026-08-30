import React from "react";
import { Search, CreditCard, Ticket } from "lucide-react";

interface StepItem {
  icon: React.ReactNode;
  step: string;
  title: string;
  description: string;
}

export default function HowItWorksSection() {
  const steps: StepItem[] = [
    {
      icon: <Search className="h-6 w-6 text-orange-500" />,
      step: "01",
      title: "Search Your Route",
      description: "Enter your departure city, destination, and travel date to find all available trips.",
    },
    {
      icon: <CreditCard className="h-6 w-6 text-orange-500" />,
      step: "02",
      title: "Choose & Pay",
      description: "Select your preferred bus, seat, and pay securely via multiple payment gateways.",
    },
    {
      icon: <Ticket className="h-6 w-6 text-orange-500" />,
      step: "03",
      title: "Get Your Ticket",
      description: "Receive instant SMS & Email confirmation with your e-ticket ready for travel.",
    },
  ];

  return (
    <section className="bg-slate-100/70 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            How Does It Work?
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Book your bus ticket quickly in three simple steps.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50">
                  {item.icon}
                </div>
                <span className="text-2xl font-black text-slate-200">
                  {item.step}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
