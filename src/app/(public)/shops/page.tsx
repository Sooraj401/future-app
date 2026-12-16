"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Star,
  BadgeCheck,
  Phone,
  Navigation,
  Bookmark,
  Sparkles,
} from "lucide-react";
import { MOCK_SHOPS } from "@/data/alakode.mock";
import { ShopCategory } from "@/types";
import { useUserMode } from "@/context/UserModeContext";
import { useSavedItems } from "@/context/SavedItemsContext";
import {
  calculateDistanceKm,
  formatDistance,
  getGoogleMapsDirectionsUrl,
} from "@/services/location.service";

const SHOP_CATEGORIES: ("All" | ShopCategory)[] = [
  "All",
  "Clothing",
  "Mobiles",
  "Electronics",
  "Footwear",
  "Jewellery",
  "Supermarkets",
  "Restaurants/Food",
  "Furniture",
  "Home & Buildware",
  "Beauty",
  "Automotive",
  "Other",
];

export default function ShopsPage() {
  const { userCoords, locality } = useUserMode();
  const { isSaved, toggleSaved } = useSavedItems();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ShopCategory>(
    "All"
  );
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [sortByNearby, setSortByNearby] = useState(true);

  const filteredShops = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = MOCK_SHOPS.map((shop) => ({
      ...shop,
      distanceKm: calculateDistanceKm(userCoords, shop.coords),
    })).filter((shop) => {
      const matchesCategory =
        selectedCategory === "All" || shop.category === selectedCategory;
      const matchesFeatured = !onlyFeatured || shop.featured;
      const matchesSearch =
        !q ||
        shop.name.toLowerCase().includes(q) ||
        shop.category.toLowerCase().includes(q) ||
        shop.locality.toLowerCase().includes(q) ||
        shop.productCategories.some((p) => p.toLowerCase().includes(q));

      return matchesCategory && matchesFeatured && matchesSearch;
    });

    if (sortByNearby) {
      list.sort((a, b) => a.distanceKm - b.distanceKm);
    }

    return list;
  }, [search, selectedCategory, onlyFeatured, sortByNearby, userCoords]);

  return (
    <div className="space-y-4">
      <div>
        <p
          className="text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          {locality}
        </p>
        <h1 className="text-xl font-bold">Shops &amp; Businesses</h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Browse local stores, check distance, call, or open Google Maps
        </p>
      </div>

      {/* Search Bar */}
      <div
        className="flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <Search className="h-4 w-4 shrink-0" style={{ color: "var(--text-secondary)" }} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search shop name, category, items..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {/* Quick Filter Toggles */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSortByNearby((prev) => !prev)}
          className="rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
          style={{
            backgroundColor: sortByNearby
              ? "var(--accent-soft)"
              : "var(--bg-card)",
            borderColor: sortByNearby
              ? "var(--accent-primary)"
              : "var(--border-color)",
            color: sortByNearby ? "var(--accent-primary)" : "var(--text-primary)",
          }}
        >
          Nearby First
        </button>

        <button
          type="button"
          onClick={() => setOnlyFeatured((prev) => !prev)}
          className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
          style={{
            backgroundColor: onlyFeatured
              ? "var(--accent-soft)"
              : "var(--bg-card)",
            borderColor: onlyFeatured
              ? "var(--accent-primary)"
              : "var(--border-color)",
            color: onlyFeatured
              ? "var(--accent-primary)"
              : "var(--text-primary)",
          }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Featured
        </button>
      </div>

      {/* Category Chips */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {SHOP_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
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
              {cat}
            </button>
          );
        })}
      </div>

      {/* Shops Grid */}
      {filteredShops.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center text-sm"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          No shops found matching your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredShops.map((shop) => {
            const saved = isSaved("shops", shop.id);
            const mapsUrl = getGoogleMapsDirectionsUrl(
              shop.coords,
              userCoords,
              shop.name
            );

            return (
              <div
                key={shop.id}
                className="flex flex-col justify-between rounded-2xl border p-4"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/shops/${shop.slug}`} className="group min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h2 className="truncate text-base font-bold group-hover:underline">
                          {shop.name}
                        </h2>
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

                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-500">
                        <Star className="h-3 w-3 fill-current" />
                        {shop.rating.toFixed(1)}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSaved("shops", shop.id)}
                        aria-label={saved ? "Remove saved shop" : "Save shop"}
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
                    {shop.about}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-medium ${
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
                    <span style={{ color: "var(--text-secondary)" }}>
                      · {shop.openingHours}
                    </span>
                  </div>
                </div>

                <div
                  className="mt-4 flex items-center gap-2 border-t pt-3"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  <Link
                    href={`/shops/${shop.slug}`}
                    className="inline-flex flex-1 items-center justify-center rounded-xl border py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    Details
                  </Link>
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
      )}
    </div>
  );
}