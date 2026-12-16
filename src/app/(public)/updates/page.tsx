"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  AlertCircle,
  Calendar,
  MapPin,
  Building2,
  Sprout,
} from "lucide-react";
import { MOCK_UPDATES } from "@/data/alakode.mock";
import { UpdateCategory } from "@/types";
import { useUserMode } from "@/context/UserModeContext";

const UPDATE_CATEGORIES: ("All" | UpdateCategory)[] = [
  "All",
  "Panchayat",
  "Government",
  "Agriculture",
  "KSEB",
  "Health",
  "Education",
  "Community",
  "Spice Rates",
  "Other",
];

function UpdatesContent() {
  const searchParams = useSearchParams();
  const { locality } = useUserMode();

  const initialCat = searchParams.get("category") as UpdateCategory | null;
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | UpdateCategory
  >(initialCat || "All");
  const [onlyImportant, setOnlyImportant] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const paramCat = searchParams.get("category") as UpdateCategory | null;
    if (paramCat && UPDATE_CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const filteredUpdates = useMemo(() => {
    const q = search.trim().toLowerCase();

    return MOCK_UPDATES.filter((upd) => {
      const matchesCat =
        selectedCategory === "All" || upd.category === selectedCategory;
      const matchesImp = !onlyImportant || upd.isImportant;
      const matchesQuery =
        !q ||
        upd.title.toLowerCase().includes(q) ||
        upd.description.toLowerCase().includes(q) ||
        upd.source.toLowerCase().includes(q) ||
        upd.locality.toLowerCase().includes(q);

      return matchesCat && matchesImp && matchesQuery;
    });
  }, [search, selectedCategory, onlyImportant]);

  return (
    <div className="space-y-4">
      <div>
        <p
          className="text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          Local updates for {locality}
        </p>
        <h1 className="text-xl font-bold">What&apos;s Happening</h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Panchayat notices, KSEB alerts, health camps &amp; daily spice rates
        </p>
      </div>

      {/* Search & Important Toggle */}
      <div className="flex items-center gap-2">
        <div
          className="flex flex-1 items-center gap-2.5 rounded-2xl border px-3.5 py-2.5"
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
            placeholder="Search notices, KSEB, spice rates..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setOnlyImportant((prev) => !prev)}
          className={`inline-flex shrink-0 items-center gap-1 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
            onlyImportant
              ? "border-red-500 bg-red-600/15 text-red-500"
              : ""
          }`}
          style={
            !onlyImportant
              ? {
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-secondary)",
                }
              : undefined
          }
        >
          <AlertCircle className="h-3.5 w-3.5" />
          Important
        </button>
      </div>

      {/* Category Filter Chips */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {UPDATE_CATEGORIES.map((cat) => {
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

      {/* Updates Feed */}
      {filteredUpdates.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center text-sm"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          No updates available for the selected filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredUpdates.map((upd) => (
            <article
              key={upd.id}
              className="flex flex-col justify-between rounded-2xl border p-4"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor:
                        upd.category === "Spice Rates"
                          ? "var(--accent-soft)"
                          : "var(--bg-elevated)",
                      color:
                        upd.category === "Spice Rates"
                          ? "var(--accent-primary)"
                          : "var(--text-primary)",
                    }}
                  >
                    {upd.category === "Spice Rates" && (
                      <Sprout className="h-3 w-3" />
                    )}
                    {upd.category}
                  </span>

                  {upd.isImportant && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-600/15 px-2.5 py-0.5 text-[11px] font-semibold text-red-500">
                      <AlertCircle className="h-3 w-3" />
                      Important
                    </span>
                  )}

                  <span
                    className="ml-auto inline-flex items-center gap-1 text-[11px]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <Calendar className="h-3 w-3" />
                    {upd.date}
                  </span>
                </div>

                <h2 className="text-base font-bold">{upd.title}</h2>
                <p
                  className="mt-1 text-xs leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {upd.description}
                </p>

                {upd.spicePriceInfo && (
                  <div
                    className="mt-3 rounded-xl p-2.5 text-xs"
                    style={{ backgroundColor: "var(--bg-elevated)" }}
                  >
                    <p className="font-semibold">{upd.spicePriceInfo.item}</p>
                    <p
                      className="text-[11px]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Rate: {upd.spicePriceInfo.price} ({upd.spicePriceInfo.unit})
                    </p>
                  </div>
                )}
              </div>

              <div
                className="mt-3.5 flex flex-wrap items-center gap-3 border-t pt-2.5 text-[11px]"
                style={{
                  borderColor: "var(--border-color)",
                  color: "var(--text-secondary)",
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  {upd.source}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {upd.locality}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default function UpdatesPage() {
  return (
    <Suspense fallback={<div className="p-4 text-sm">Loading updates...</div>}>
      <UpdatesContent />
    </Suspense>
  );
}