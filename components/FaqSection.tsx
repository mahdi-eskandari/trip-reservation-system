"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqItems = [
  {
    question: "How can I book a bus ticket?",
    answer:
      "Enter your origin, destination, and travel date in the search form. Then choose your preferred trip, select a seat, and complete the payment.",
  },
  {
    question: "Can I choose my seat?",
    answer:
      "Yes. After selecting a trip, you can view the available seats and choose your preferred seat before completing the booking.",
  },
  {
    question: "How do I receive my ticket?",
    answer:
      "After successful payment, your ticket will be displayed in your account. You may also receive the booking details by email.",
  },
  {
    question: "Can I cancel my booking?",
    answer:
      "Cancellation depends on the travel company's cancellation policy and the time remaining before departure.",
  },
  {
    question: "Is online payment secure?",
    answer:
      "Yes. Payments are processed through a secure payment gateway, and your payment information is protected.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-gray-600">
            Find answers to common questions about searching and booking bus tickets.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-gray-50"
                >
                  <span className="text-base font-bold text-gray-900">
                    {item.question}
                  </span>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-blue-600 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-gray-100 px-5 pb-5 pt-4 text-sm leading-6 text-gray-600">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
