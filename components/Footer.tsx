// components/Footer.tsx
"use client";

import Link from "next/link";
import React, { useState } from "react";

interface FooterLink {
  label: string;
  href: string;
}

const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Search Trips", href: "/trips" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

const popularRoutes: FooterLink[] = [
  { label: "Tehran to Isfahan", href: "/trips?from=Tehran&to=Isfahan" },
  { label: "Tehran to Shiraz", href: "/trips?from=Tehran&to=Shiraz" },
  { label: "Tehran to Mashhad", href: "/trips?from=Tehran&to=Mashhad" },
  { label: "Tehran to Tabriz", href: "/trips?from=Tehran&to=Tabriz" },
  { label: "Isfahan to Tehran", href: "/trips?from=Isfahan&to=Tehran" },
];

function FooterAccordion({
  title,
  children,
  isOpen,
  onToggle,
}: {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-slate-800 md:border-none">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between py-3 md:py-0 md:mb-3 text-white font-semibold text-sm md:cursor-default"
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <svg
          className={`w-4 h-4 text-slate-400 transition-transform duration-300 md:hidden ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out md:max-h-full ${
          isOpen ? "max-h-96 pb-3 md:pb-0" : "max-h-0 md:max-h-full md:pb-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <footer style={{ backgroundColor: "#07102f" }} className="text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Top Bar: Brand + Quick Newsletter (Balanced & compact) */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <Link href="/" className="text-2xl font-bold text-white tracking-tight">
              Ride<span className="text-orange-500">Easy</span>
            </Link>
            <p className="text-xs text-slate-400 mt-1 max-w-md">
              Fast, reliable, and convenient bus ticket booking across the country.
            </p>
          </div>

          {/* Newsletter Box (Fixed clean width, no stretching) */}
          <form onSubmit={handleSubscribe} className="relative flex w-full md:w-72">
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full bg-slate-800/80 border border-slate-700 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-orange-500 pr-16 placeholder:text-slate-500"
            />
            <button
              type="submit"
              className="absolute right-1 top-1 bottom-1 bg-orange-500 hover:bg-orange-600 text-white px-3 rounded-md text-xs font-medium transition-colors"
            >
              Join
            </button>
          </form>
        </div>

        {/* Middle Section: 3 Balanced Columns (Full-width distribution on tablet/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          
          {/* Col 1: Quick Links */}
          <FooterAccordion
            title="Quick Links"
            isOpen={openSection === "quickLinks"}
            onToggle={() => toggleSection("quickLinks")}
          >
            <ul className="space-y-2 text-xs text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterAccordion>

          {/* Col 2: Popular Routes */}
          <FooterAccordion
            title="Popular Routes"
            isOpen={openSection === "popularRoutes"}
            onToggle={() => toggleSection("popularRoutes")}
          >
            <ul className="space-y-2 text-xs text-slate-400">
              {popularRoutes.map((route) => (
                <li key={route.label}>
                  <Link
                    href={route.href}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterAccordion>

          {/* Col 3: Contact & Support Info */}
          <div className="border-b border-slate-800 md:border-none pb-4 md:pb-0">
            <h4 className="text-white font-semibold text-sm mb-3">Customer Support</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="text-orange-400 font-medium">24/7 Phone:</span>
                <span>+98 (21) 1234 5678</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-orange-400 font-medium">Email:</span>
                <span>support@rideeasy.com</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-orange-400 font-medium">Location:</span>
                <span>Tehran, Iran</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-slate-800/80 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {currentYear} RideEasy. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-slate-400 transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-slate-400 transition-colors">
              Privacy
            </Link>
            <Link href="/faq" className="hover:text-slate-400 transition-colors">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
