"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Star,
  BadgeCheck,
  Phone,
  MessageCircle,
  Navigation,
  Bookmark,
  Briefcase,
} from "lucide-react";
import { MOCK_SERVICES } from "@/data/alakode.mock";
import { ServiceCategory } from "@/types";
import { useUserMode } from "@/context/UserModeContext";
import { useSavedItems } from "@/context/SavedItemsContext";
import {
  calculateDistanceKm,
  formatDistance,
  getGoogleMapsDirectionsUrl,
} from "@/services/location.service";

const SERVICE_CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "Plumber",
  "Electrician",
  "Mechanic",
  "Carpenter",
  "AC Repair",
  "Painter",
  "Home Cleaning",
  "Appliance Repair",
  "RO Service",
  "Civil Work",
  "Other Services",
];

export default function ServicesPage() {
  const { userCoords, locality } = useUserMode();
  const { isSaved, toggleSaved } = useSavedItems();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ServiceCategory
  >("All");

  const filteredProviders = useMemo(() => {
    const q = search.trim().toLowerCase();

    return MOCK_SERVICES.map((srv) => ({
      ...srv,
      distanceKm: calculateDistanceKm(userCoords, srv.coords),
    }))
      .filter((srv) => {
        const matchesCat =
          selectedCategory === "All" || srv.category === selectedCategory;
        const matchesQuery =
          !q ||
          srv.name.toLowerCase().includes(q) ||
          srv.category.toLowerCase().includes(q) ||
          srv.locality.toLowerCase().includes(q) ||
          srv.serviceAreas.some((area) => area.toLowerCase().includes(q)) ||
          srv.servicesOffered.some((item) => item.toLowerCase().includes(q));

        return matchesCat && matchesQuery;
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [search, selectedCategory, userCoords]);

  return (
    <div className="space-y-4">
      <div>
        <p
          className="text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          {locality}
        </p>
        <h1 className="text-xl font-bold">Local Services</h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Find trusted technicians &amp; workers — Call or WhatsApp directly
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
        <Search
          className="h-4 w-4 shrink-0"
          style={{ color: "var(--text-secondary)" }}
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search plumber, electrician, area..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {/* Category Chips */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {SERVICE_CATEGORIES.map((cat) => {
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

      {/* Providers List */}
      {filteredProviders.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center text-sm"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          No service providers found in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredProviders.map((provider) => {
            const saved = isSaved("services", provider.id);
            const mapsUrl = getGoogleMapsDirectionsUrl(
              provider.coords,
              userCoords,
              provider.name
            );
            const whatsappUrl = `https://wa.me/${provider.whatsapp}?text=${encodeURIComponent(
              `Hello ${provider.name}, I need ${provider.category} service (via Future App).`
            )}`;

            return (
              <div
                key={provider.id}
                className="flex flex-col justify-between rounded-2xl border p-4"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/services/${provider.slug}`}
                      className="group min-w-0 flex-1"
                    >
                      <div className="flex items-center gap-1.5">
                        <h2 className="truncate text-base font-bold group-hover:underline">
                          {provider.name}
                        </h2>
                        {provider.verified && (
                          <BadgeCheck
                            className="h-4 w-4 shrink-0"
                            style={{ color: "var(--accent-primary)" }}
                          />
                        )}
                      </div>
                      <p
                        className="text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {provider.category} · {provider.locality}
                      </p>
                    </Link>

                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-500">
                        <Star className="h-3 w-3 fill-current" />
                        {provider.rating.toFixed(1)}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSaved("services", provider.id)}
                        aria-label={
                          saved ? "Remove saved provider" : "Save provider"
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

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-medium ${
                        provider.availability === "Available"
                          ? "bg-emerald-500/15 text-emerald-500"
                          : "bg-sky-500/15 text-sky-400"
                      }`}
                    >
                      {provider.availability}
                    </span>
                    <span
                      className="inline-flex items-center gap-1"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Briefcase className="h-3 w-3" />
                      {provider.experienceYears} yrs exp
                    </span>
                    <span style={{ color: "var(--text-secondary)" }}>
                      · {formatDistance(provider.distanceKm)}
                    </span>
                  </div>

                  <p
                    className="mt-2 line-clamp-2 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {provider.about}
                  </p>
                </div>

                <div
                  className="mt-4 grid grid-cols-3 gap-2 border-t pt-3"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  <a
                    href={`tel:${provider.phone}`}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-600 py-2 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold text-white"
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