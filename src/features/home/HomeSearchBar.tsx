"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Store, Wrench, Compass, X } from "lucide-react";
import { MOCK_SHOPS, MOCK_SERVICES, MOCK_DESTINATIONS } from "@/data/alakode.mock";

export function HomeSearchBar() {
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) return { shops: [], services: [], destinations: [] };

    return {
      shops: MOCK_SHOPS.filter(
        (s) =>
          s.name.toLowerCase().includes(trimmed) ||
          s.category.toLowerCase().includes(trimmed) ||
          s.locality.toLowerCase().includes(trimmed)
      ),
      services: MOCK_SERVICES.filter(
        (s) =>
          s.name.toLowerCase().includes(trimmed) ||
          s.category.toLowerCase().includes(trimmed) ||
          s.serviceAreas.some((a) => a.toLowerCase().includes(trimmed))
      ),
      destinations: MOCK_DESTINATIONS.filter(
        (d) =>
          d.name.toLowerCase().includes(trimmed) ||
          d.category.toLowerCase().includes(trimmed) ||
          d.locality.toLowerCase().includes(trimmed)
      ),
    };
  }, [trimmed]);

  const hasResults =
    results.shops.length > 0 ||
    results.services.length > 0 ||
    results.destinations.length > 0;

  return (
    <div className="relative">
      <div
        className="flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 shadow-xs transition-colors"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <Search className="h-4 w-4 shrink-0" style={{ color: "var(--text-secondary)" }} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search shops, services, places..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="rounded-full p-1"
            style={{ color: "var(--text-secondary)" }}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {trimmed && (
        <div
          className="absolute left-0 right-0 top-13 z-30 max-h-80 overflow-y-auto rounded-2xl border p-3 shadow-xl"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          {!hasResults ? (
            <p className="py-4 text-center text-sm" style={{ color: "var(--text-secondary)" }}>
              No matching shops, services, or places found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="space-y-3">
              {results.shops.map((shop) => (
                <Link
                  key={shop.id}
                  href={`/shops/${shop.slug}`}
                  className="flex items-center justify-between rounded-xl p-2 text-sm transition-colors hover:opacity-80"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <div className="flex items-center gap-2.5">
                    <Store className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
                    <div>
                      <p className="font-medium">{shop.name}</p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        {shop.category} · {shop.locality}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium">Shop</span>
                </Link>
              ))}

              {results.services.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/services/${srv.slug}`}
                  className="flex items-center justify-between rounded-xl p-2 text-sm transition-colors hover:opacity-80"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <div className="flex items-center gap-2.5">
                    <Wrench className="h-4 w-4 text-sky-500" />
                    <div>
                      <p className="font-medium">{srv.name}</p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        {srv.category} · {srv.locality}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium">Service</span>
                </Link>
              ))}

              {results.destinations.map((dest) => (
                <Link
                  key={dest.id}
                  href={`/explore/${dest.slug}`}
                  className="flex items-center justify-between rounded-xl p-2 text-sm transition-colors hover:opacity-80"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <div className="flex items-center gap-2.5">
                    <Compass className="h-4 w-4 text-amber-500" />
                    <div>
                      <p className="font-medium">{dest.name}</p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        {dest.category} · {dest.locality}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium">Explore</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}