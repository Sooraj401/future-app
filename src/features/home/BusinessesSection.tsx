"use client";

import Link from "next/link";
import { Star, BadgeCheck, Phone, Navigation, ChevronRight } from "lucide-react";
import { MOCK_SHOPS } from "@/data/alakode.mock";
import { useUserMode } from "@/context/UserModeContext";
import {
  calculateDistanceKm,
  formatDistance,
  getGoogleMapsDirectionsUrl,
} from "@/services/location.service";

export function BusinessesSection() {
  const { userCoords } = useUserMode();

  const shopsWithDistance = MOCK_SHOPS.map((shop) => ({
    ...shop,
    distanceKm: calculateDistanceKm(userCoords, shop.coords),
  })).sort((a, b) => a.distanceKm - b.distanceKm);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold">Shops &amp; Nearby Places</h2>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Swipe horizontally · Sorted by distance
          </p>
        </div>
        <Link
          href="/shops"
          className="inline-flex items-center gap-0.5 text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          All shops <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Horizontal Swipeable Cards Row */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
        {shopsWithDistance.map((shop) => {
          const mapsUrl = getGoogleMapsDirectionsUrl(
            shop.coords,
            userCoords,
            shop.name
          );

          return (
            <div
              key={shop.id}
              className="flex w-[76vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-2xl border p-4 sm:w-72"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/shops/${shop.slug}`} className="group min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="truncate text-sm font-bold group-hover:underline">
                        {shop.name}
                      </h3>
                      {shop.verified && (
                        <BadgeCheck
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--accent-primary)" }}
                        />
                      )}
                    </div>
                    <p
                      className="truncate text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {shop.category} · {shop.locality}
                    </p>
                  </Link>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-500">
                    <Star className="h-3 w-3 fill-current" />
                    {shop.rating.toFixed(1)}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs">
                  <span
                    className={`rounded-full px-2 py-0.5 font-medium ${
                      shop.isOpen
                        ? "bg-emerald-500/15 text-emerald-500"
                        : "bg-rose-500/15 text-rose-500"
                    }`}
                  >
                    {shop.isOpen ? "Open" : "Closed"}
                  </span>
                  <span style={{ color: "var(--text-secondary)" }}>
                    {formatDistance(shop.distanceKm)} away
                  </span>
                </div>

                <Link
                  href={`/shops/${shop.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold"
                  style={{ color: "var(--accent-primary)" }}
                >
                  View shop details <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div
                className="mt-3.5 flex items-center gap-2 border-t pt-3"
                style={{ borderColor: "var(--border-color)" }}
              >
                <a
                  href={`tel:${shop.phone}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--accent-primary)" }}
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Map
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}