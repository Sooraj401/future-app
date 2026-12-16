"use client";

import Link from "next/link";
import { Star, Navigation, ChevronRight, Mountain } from "lucide-react";
import { MOCK_DESTINATIONS } from "@/data/alakode.mock";
import { useUserMode } from "@/context/UserModeContext";
import {
  calculateDistanceKm,
  formatDistance,
  getGoogleMapsDirectionsUrl,
} from "@/services/location.service";

export function ExploreHighlightSection() {
  const { userCoords } = useUserMode();

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold">Explore Nearby</h2>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Waterfalls, viewpoints &amp; weekend spots
          </p>
        </div>
        <Link
          href="/explore"
          className="inline-flex items-center gap-0.5 text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          Explore all <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {MOCK_DESTINATIONS.map((dest) => {
          const distKm = calculateDistanceKm(userCoords, dest.coords);
          const mapsUrl = getGoogleMapsDirectionsUrl(
            dest.coords,
            userCoords,
            dest.name
          );

          return (
            <div
              key={dest.id}
              className="flex flex-col justify-between rounded-2xl border p-4"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/explore/${dest.slug}`} className="group">
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <Mountain className="h-3 w-3" />
                      {dest.category}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold group-hover:underline">
                      {dest.name}
                    </h3>
                  </Link>

                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-1 text-xs font-semibold text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {dest.rating.toFixed(1)}
                  </span>
                </div>

                <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                  {dest.shortDescription}
                </p>
              </div>

              <div
                className="mt-3.5 flex items-center justify-between border-t pt-3 text-xs"
                style={{ borderColor: "var(--border-color)" }}
              >
                <span style={{ color: "var(--text-secondary)" }}>
                  {dest.locality} ·{" "}
                  <strong style={{ color: "var(--text-primary)" }}>
                    {formatDistance(distKm)}
                  </strong>
                </span>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-semibold text-white"
                  style={{ backgroundColor: "var(--accent-primary)" }}
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Directions
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}