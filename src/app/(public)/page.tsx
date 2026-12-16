"use client";

import Link from "next/link";
import { ShieldAlert, SlidersHorizontal } from "lucide-react";
import { APP_CONFIG } from "@/config/app.config";
import { useUserMode } from "@/context/UserModeContext";
import { HomeSearchBar } from "@/features/home/HomeSearchBar";
import { DiscoverGrid } from "@/features/home/DiscoverGrid";
import { SpiceAndUpdatesSection } from "@/features/home/SpiceAndUpdatesSection";
import { ExploreHighlightSection } from "@/features/home/ExploreHighlightSection";
import { BusinessesSection } from "@/features/home/BusinessesSection";

export default function HomePage() {
  const { roleMode, locality } = useUserMode();

  return (
    <div className="space-y-6">
      {/* Top Welcome & Mode Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold" style={{ color: "var(--accent-primary)" }}>
            {APP_CONFIG.name} · {locality}
          </p>
          <h1 className="text-xl font-bold">
            {roleMode === "tourist"
              ? "Explore Places & Local Spots"
              : roleMode === "resident"
              ? "Local Updates, Shops & Services"
              : "Discover Your Locality"}
          </h1>
        </div>

        <Link
          href="/profile"
          className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span className="capitalize">{roleMode} Mode</span>
        </Link>
      </div>

      {/* Universal Search */}
      <HomeSearchBar />

      {/* Main Category Shortcuts */}
      <DiscoverGrid />

      {/* Role-Adaptive Sections */}
      {roleMode === "tourist" ? (
        <>
          <ExploreHighlightSection />
          <BusinessesSection />
          <SpiceAndUpdatesSection />
        </>
      ) : (
        <>
          <SpiceAndUpdatesSection />
          <BusinessesSection />
          <ExploreHighlightSection />
        </>
      )}

      {/* Quick Emergency Contact Strip */}
      <div
        className="flex items-center justify-between rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold">Emergency &amp; Helplines</p>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              Police (100), Ambulance (108), Fire (101) &amp; local offices
            </p>
          </div>
        </div>
        <Link
          href="/contacts"
          className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white"
        >
          Contacts
        </Link>
      </div>
    </div>
  );
}