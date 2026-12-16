"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Star,
  Navigation,
  Bookmark,
  Sparkles,
  Mountain,
} from "lucide-react";
import { MOCK_DESTINATIONS } from "@/data/alakode.mock";
import { DestinationCategory } from "@/types";
import { useUserMode } from "@/context/UserModeContext";
import { useSavedItems } from "@/context/SavedItemsContext";
import {
  calculateDistanceKm,
  formatDistance,
  getGoogleMapsDirectionsUrl,
} from "@/services/location.service";

const DESTINATION_FILTERS: ("All" | DestinationCategory)[] = [
  "All",
  "Nature",
  "Waterfalls",
  "Hills",
  "Adventure",
  "Heritage",
  "Viewpoints",
  "Food",
  "Stays",
];

function ExploreContent() {
  const searchParams = useSearchParams();
  const { userCoords, locality } = useUserMode();
  const { isSaved, toggleSaved } = useSavedItems();

  const initialFilter = searchParams.get("filter") as DestinationCategory | null;
  const [selectedFilter, setSelectedFilter] = useState<
    "All" | DestinationCategory
  >(initialFilter || "All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const paramFilter = searchParams.get("filter") as DestinationCategory | null;
    if (paramFilter && DESTINATION_FILTERS.includes(paramFilter)) {
      setSelectedFilter(paramFilter);
    }
  }, [searchParams]);

  const featuredDestination = useMemo(
    () => MOCK_DESTINATIONS.find((d) => d.featured) ?? MOCK_DESTINATIONS[0],
    []
  );

  const filteredDestinations = useMemo(() => {
    const q = search.trim().toLowerCase();

    return MOCK_DESTINATIONS.map((dest) => ({
      ...dest,
      distanceKm: calculateDistanceKm(userCoords, dest.coords),
    }))
      .filter((dest) => {
        const matchesFilter =
          selectedFilter === "All" || dest.category === selectedFilter;
        const matchesQuery =
          !q ||
          dest.name.toLowerCase().includes(q) ||
          dest.category.toLowerCase().includes(q) ||
          dest.locality.toLowerCase().includes(q) ||
          dest.shortDescription.toLowerCase().includes(q);

        return matchesFilter && matchesQuery;
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [search, selectedFilter, userCoords]);

  return (
    <div className="space-y-5">
      <div>
        <p
          className="text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          Tourism around {locality}
        </p>
        <h1 className="text-xl font-bold">Explore Destinations</h1>
      </div>

      {/* Featured Destination Banner */}
      {featuredDestination && (
        <Link
          href={`/explore/${featuredDestination.slug}`}
          className="block rounded-2xl border p-5 transition-opacity hover:opacity-95"
          style={{
            background:
              "linear-gradient(135deg, rgba(5, 150, 105, 0.2), rgba(79, 70, 229, 0.22))",
            borderColor: "var(--border-color)",
          }}
        >
          <span
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white"
            style={{ backgroundColor: "var(--accent-primary)" }}
          >
            <Sparkles className="h-3 w-3" />
            Featured destination
          </span>
          <h2 className="mt-2.5 text-xl font-bold">
            {featuredDestination.name}
          </h2>
          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {featuredDestination.shortDescription}
          </p>
        </Link>
      )}

      {/* Search */}
      <div
        className="flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <Search
          className="h-4 w-4 shrink-0"
          style={{ color: "var(--text-secondary)" }}
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search waterfalls, hills, viewpoints..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {/* Browse by Type Filter Chips */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {DESTINATION_FILTERS.map((filter) => {
          const active = selectedFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setSelectedFilter(filter)}
              className="shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: active
                  ? "var(--accent-primary)"
                  : "var(--bg-card)",
                borderColor: active
                  ? "var(--accent-primary)"
                  : "var(--border-color)",
                color: active ? "#ffffff" : "var(--text-secondary)",
              }}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Destinations Grid */}
      {filteredDestinations.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center text-sm"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          No destinations found for &ldquo;{selectedFilter}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.map((dest) => {
            const saved = isSaved("destinations", dest.id);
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
                    <Link
                      href={`/explore/${dest.slug}`}
                      className="group min-w-0 flex-1"
                    >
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

                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-500">
                        <Star className="h-3 w-3 fill-current" />
                        {dest.rating.toFixed(1)}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSaved("destinations", dest.id)}
                        aria-label={
                          saved ? "Remove saved destination" : "Save destination"
                        }
                        className="rounded-lg border p-1.5"
                        style={{
                          backgroundColor: saved
                            ? "var(--accent-soft)"
                            : "var(--bg-elevated)",
                          borderColor: "var(--border-color)",
                          color: saved
                            ? "var(--accent-primary)"
                            : "var(--text-secondary)",
                        }}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`}
                        />
                      </button>
                    </div>
                  </div>

                  <p
                    className="mt-2 line-clamp-2 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {dest.shortDescription}
                  </p>

                  <p
                    className="mt-2.5 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {dest.locality} ·{" "}
                    <strong style={{ color: "var(--text-primary)" }}>
                      {formatDistance(dest.distanceKm)}
                    </strong>
                  </p>
                </div>

                <div
                  className="mt-4 flex items-center gap-2 border-t pt-3"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  <Link
                    href={`/explore/${dest.slug}`}
                    className="inline-flex flex-1 items-center justify-center rounded-xl border py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    View Guide
                  </Link>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-white"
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
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-4 text-sm">Loading destinations...</div>}>
      <ExploreContent />
    </Suspense>
  );
}