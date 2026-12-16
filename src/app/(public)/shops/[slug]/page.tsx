"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Star,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Bookmark,
} from "lucide-react";
import { MOCK_SHOPS } from "@/data/alakode.mock";
import { useUserMode } from "@/context/UserModeContext";
import { useSavedItems } from "@/context/SavedItemsContext";
import {
  calculateDistanceKm,
  formatDistance,
  getGoogleMapsDirectionsUrl,
} from "@/services/location.service";

function ShopDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { userCoords } = useUserMode();
  const { isSaved, toggleSaved } = useSavedItems();

  const shop = MOCK_SHOPS.find((s) => s.slug === slug);

  if (!shop) {
    return (
      <div className="space-y-4 py-8 text-center">
        <p className="text-base font-bold">Shop not found</p>
        <Link
          href="/shops"
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
          style={{ backgroundColor: "var(--accent-primary)" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shops
        </Link>
      </div>
    );
  }

  const saved = isSaved("shops", shop.id);
  const distanceKm = calculateDistanceKm(userCoords, shop.coords);
  const mapsUrl = getGoogleMapsDirectionsUrl(
    shop.coords,
    userCoords,
    shop.name
  );
  const whatsappUrl = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(
    `Hello ${shop.name}, I found you on Future App.`
  )}`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href="/shops"
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shops
        </Link>

        <button
          type="button"
          onClick={() => toggleSaved("shops", shop.id)}
          className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
          style={{
            backgroundColor: saved ? "var(--accent-soft)" : "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: saved ? "var(--accent-primary)" : "var(--text-primary)",
          }}
        >
          <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      {/* Main Header Card */}
      <div
        className="rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl font-bold">{shop.name}</h1>
              {shop.verified && (
                <BadgeCheck
                  className="h-5 w-5"
                  style={{ color: "var(--accent-primary)" }}
                />
              )}
            </div>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {shop.category} · {shop.locality}
            </p>
          </div>

          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" />
            {shop.rating.toFixed(1)} ({shop.reviewCount})
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold ${
              shop.isOpen
                ? "bg-emerald-500/15 text-emerald-500"
                : "bg-rose-500/15 text-rose-500"
            }`}
          >
            {shop.isOpen ? "Open Now" : "Closed"}
          </span>
          <span style={{ color: "var(--text-secondary)" }}>
            {formatDistance(distanceKm)} from your location
          </span>
        </div>

        <div
          className="mt-4 space-y-2 border-t pt-3 text-xs"
          style={{
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{shop.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" />
            <span>{shop.openingHours}</span>
          </p>
        </div>

        {/* Action Buttons: Call, WhatsApp, Directions */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <a
            href={`tel:${shop.phone}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-color)",
            }}
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold text-white"
            style={{ backgroundColor: "var(--accent-primary)" }}
          >
            <Navigation className="h-4 w-4" />
            Directions
          </a>
        </div>
      </div>

      {/* About & Categories */}
      <div
        className="rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <h2 className="text-sm font-bold">About</h2>
        <p
          className="mt-1.5 text-xs leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {shop.about}
        </p>

        <h3 className="mt-4 text-sm font-bold">Products &amp; Offerings</h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {shop.productCategories.map((item) => (
            <span
              key={item}
              className="rounded-full px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: "var(--bg-elevated)",
                color: "var(--text-primary)",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-4 text-sm">Loading shop details...</div>}>
      <ShopDetailContent params={params} />
    </Suspense>
  );
}