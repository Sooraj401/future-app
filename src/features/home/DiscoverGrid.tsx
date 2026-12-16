"use client";

import Link from "next/link";
import {
  Store,
  Wrench,
  Compass,
  Megaphone,
  Tag,
  PhoneCall,
} from "lucide-react";

const DISCOVER_ITEMS = [
  {
    label: "Shops",
    href: "/shops",
    icon: Store,
    iconColor: "#059669",
    badgeBg: "rgba(5, 150, 105, 0.14)",
  },
  {
    label: "Services",
    href: "/services",
    icon: Wrench,
    iconColor: "#0284c7",
    badgeBg: "rgba(2, 132, 199, 0.14)",
  },
  {
    label: "Explore",
    href: "/explore",
    icon: Compass,
    iconColor: "#d97706",
    badgeBg: "rgba(217, 119, 6, 0.14)",
  },
  {
    label: "What's Happening",
    href: "/updates",
    icon: Megaphone,
    iconColor: "#ea580c",
    badgeBg: "rgba(234, 88, 12, 0.14)",
  },
  {
    label: "Offers",
    href: "/offers",
    icon: Tag,
    iconColor: "#9333ea",
    badgeBg: "rgba(147, 51, 234, 0.14)",
  },
  {
    label: "Emergency",
    href: "/contacts",
    icon: PhoneCall,
    iconColor: "#dc2626",
    badgeBg: "rgba(220, 38, 38, 0.14)",
  },
];

export function DiscoverGrid() {
  return (
    <section>
      <div className="mb-2.5 flex items-center justify-between">
        <h2 className="text-base font-bold">Discover</h2>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
        {DISCOVER_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center justify-center gap-2 rounded-2xl border p-3.5 text-center transition-transform active:scale-[0.98]"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: item.badgeBg }}
              >
                <Icon className="h-5 w-5" style={{ color: item.iconColor }} />
              </span>
              <span className="text-xs font-semibold leading-tight">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}