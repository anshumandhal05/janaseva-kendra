import React from "react";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  BookOpen,
  Camera,
  ClipboardList,
  CreditCard,
  FileCheck2,
  FileText,
  HeartPulse,
  Home,
  Landmark,
  Printer,
  ShieldCheck,
  ShoppingBasket,
  Smartphone,
  Sprout,
  Users,
  Zap,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  CreditCard,
  BadgeCheck,
  FileCheck2,
  Award,
  Home,
  ShoppingBasket,
  HeartPulse,
  Sprout,
  ClipboardList,
  Zap,
  Printer,
  Camera,
  FileText,
  ShieldCheck,
  Landmark,
  Users,
  Smartphone,
  BookOpen,
};

export const AVAILABLE_ICON_NAMES = Object.keys(ICON_MAP);

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const IconComponent = ICON_MAP[name] ?? FileText;
  return React.createElement(IconComponent, {
    className,
    "aria-hidden": true,
  });
}
