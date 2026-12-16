"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Star,
  Clock,
  Briefcase,
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Bookmark,
  CheckCircle2,
} from "lucide-react";
import { MOCK_SERVICES } from "@/data/alakode.mock";
import { useUserMode } from "@/context/UserModeContext";
import { useSavedItems } from "@/context/SavedItemsContext";
import {
  calculateDistanceKm,
  formatDistance,
  getGoogleMapsDirectionsUrl,
} from "@/services/location.service";

function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { userCoords } = useUserMode();
  const { isSaved, toggleSaved } = useSavedItems();

  const provider = MOCK_SERVICES.find((s) => s.slug === slug);

  if (!provider) {
    return (
      <div className="space-y-4 py-8 text-center">
        <p className="text-base font-bold">Service provider not found</p>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
          style={{ backgroundColor: "var(--accent-primary)" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>
      </div>
    );
  }

  const saved = isSaved("services", provider.id);
  const distanceKm = calculateDistanceKm(userCoords, provider.coords);
  const mapsUrl = getGoogleMapsDirectionsUrl(
    provider.coords,
    userCoords,
    provider.name
  );
  const whatsappUrl = `https://wa.me/${provider.whatsapp}?text=${encodeURIComponent(
    `Hello ${provider.name}, I found your ${provider.category} profile on Future App.`
  )}`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>

        <button
          type="button"
          onClick={() => toggleSaved("services", provider.id)}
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

      {/* Main Profile Card */}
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
              <h1 className="text-xl font-bold">{provider.name}</h1>
              {provider.verified && (
                <BadgeCheck
                  className="h-5 w-5"
                  style={{ color: "var(--accent-primary)" }}
                />
              )}
            </div>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {provider.category} · {provider.locality}
            </p>
          </div>

          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" />
            {provider.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-500">
            {provider.availability}
          </span>
          <span
            className="inline-flex items-center gap-1"
            style={{ color: "var(--text-secondary)" }}
          >
            <Briefcase className="h-3.5 w-3.5" />
            {provider.experienceYears} Years Experience
          </span>
          <span style={{ color: "var(--text-secondary)" }}>
            · {formatDistance(distanceKm)} away
          </span>
        </div>

        <div
          className="mt-4 space-y-2 border-t pt-3 text-xs"
          style={{
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" />
            <span>Working Hours: {provider.workingHours}</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>Service Areas: {provider.serviceAreas.join(", ")}</span>
          </p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <a
            href={`tel:${provider.phone}`}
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

      {/* About & Services Offered */}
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
          {provider.about}
        </p>

        <h3 className="mt-4 text-sm font-bold">Services Offered</h3>
        <ul className="mt-2 space-y-2">
          {provider.servicesOffered.map((service) => (
            <li key={service} className="flex items-center gap-2 text-xs">
              <CheckCircle2
                className="h-4 w-4 shrink-0"
                style={{ color: "var(--accent-primary)" }}
              />
              <span>{service}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-4 text-sm">Loading service details...</div>}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}