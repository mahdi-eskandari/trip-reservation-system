// src/constants/companies.ts
import { Bus, ShieldCheck, Navigation, Compass, LucideIcon } from "lucide-react";

export interface CompanyInfo {
  name: string;
  icon: LucideIcon;
  bgColor: string;
  iconColor: string;
  tagline: string;
}

export const BUS_COMPANIES: Record<string, CompanyInfo> = {
  ROYAL_SAFAR: {
    name: "Royal Safar",
    icon: ShieldCheck,
    bgColor: "bg-amber-50 border-amber-200",
    iconColor: "text-amber-600",
    tagline: "VIP Premium",
  },
  HAMSAFAR: {
    name: "Hamsafar",
    icon: Bus,
    bgColor: "bg-indigo-50 border-indigo-200",
    iconColor: "text-indigo-600",
    tagline: "Express Line",
  },
  SEIR_O_SAFAR: {
    name: "Seir o Safar",
    icon: Compass,
    bgColor: "bg-emerald-50 border-emerald-200",
    iconColor: "text-emerald-600",
    tagline: "Eco Route",
  },
  IRAN_PEYMA: {
    name: "Iran Peyma",
    icon: Navigation,
    bgColor: "bg-rose-50 border-rose-200",
    iconColor: "text-rose-600",
    tagline: "Classic Trip",
  },
} as const;
