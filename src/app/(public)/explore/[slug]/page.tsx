"use client";

import { Suspense, use, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  Ticket,
  CalendarDays,
  Info,
  Navigation,
  Bookmark,
  Share2,
  Check,
} from "lucide-react";
import { MOCK_DESTINATIONS } from "@/data/alakode.mock";
import { useUserMode } from "@/context/UserModeContext";
import { useSavedItems } from "@/context/SavedItemsContext";
import {
  calculateDistanceKm,
  formatDistance,
  getGoogleMapsDirectionsUrl,
} from "@/services/location.service";

function DestinationDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { userCoords } = useUserMode();
  const { isSaved, toggleSaved } = useSavedItems();
  const [copied, setCopied] = useState(false);

  const destination = MOCK_DESTINATIONS.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="space-y-4 py-8 text-center">
        <p className="text-base font-bold">Destination not found</p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
          style={{ backgroundColor: "var(--accent-primary)" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>
      </div>
    );
  }

  const saved = isSaved("destinations", destination.id);
  const distanceKm = calculateDistanceKm(userCoords, destination.coords);
  const mapsUrl = getGoogleMapsDirectionsUrl(
    destination.coords,
    userCoords,
    destination.name
  );

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      await navigator.share({
        title: destination.name,
        text: destination.shortDescription,
        url: shareUrl,
      });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Copied
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                Share
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => toggleSaved("destinations", destination.id)}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: saved ? "var(--accent-soft)" : "var(--bg-card)",
              borderColor: "var(--border-color)",
              color: saved ? "var(--accent-primary)" : "var(--text-primary)",
            }}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`}
            />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      <div
        className="rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: "var(--bg-elevated)",
                color: "var(--text-secondary)",
              }}
            >
              {destination.category}
            </span>
            <h1 className="mt-1.5 text-xl font-bold">{destination.name}</h1>
            <p
              className="mt-1 flex items-center gap-1 text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              <MapPin className="h-3.5 w-3.5" />
              {destination.locality} · {formatDistance(distanceKm)} away
            </p>
          </div>

          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" />
            {destination.rating.toFixed(1)}
          </span>
        </div>

        <div
          className="mt-4 grid grid-cols-1 gap-2.5 border-t pt-3 text-xs sm:grid-cols-3"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div
            className="rounded-xl p-2.5"
            style={{ backgroundColor: "var(--bg-elevated)" }}
          >
            <p
              className="flex items-center gap-1 text-[11px]"
              style={{ color: "var(--text-secondary)" }}
            >
              <Clock className="h-3.5 w-3.5" />
              Timings
            </p>
            <p className="mt-0.5 font-semibold">{destination.timings}</p>
          </div>

          <div
            className="rounded-xl p-2.5"
            style={{ backgroundColor: "var(--bg-elevated)" }}
          >
            <p
              className="flex items-center gap-1 text-[11px]"
              style={{ color: "var(--text-secondary)" }}
            >
              <Ticket className="h-3.5 w-3.5" />
              Entry Fee
            </p>
            <p className="mt-0.5 font-semibold">{destination.entryFee}</p>
          </div>

          <div
            className="rounded-xl p-2.5"
            style={{ backgroundColor: "var(--bg-elevated)" }}
          >
            <p
              className="flex items-center gap-1 text-[11px]"
              style={{ color: "var(--text-secondary)" }}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              Best Time
            </p>
            <p className="mt-0.5 font-semibold">{destination.bestTime}</p>
          </div>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold text-white"
          style={{ backgroundColor: "var(--accent-primary)" }}
        >
          <Navigation className="h-4 w-4" />
          Get Google Maps Directions
        </a>
      </div>

      <div
        className="space-y-4 rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div>
          <h2 className="text-sm font-bold">About</h2>
          <p
            className="mt-1 text-xs leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {destination.about}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold">Things to do</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {destination.thingsToDo.map((activity) => (
              <span
                key={activity}
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--text-primary)",
                }}
              >
                {activity}
              </span>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl p-3 text-xs"
          style={{ backgroundColor: "var(--bg-elevated)" }}
        >
          <p className="flex items-center gap-1.5 font-semibold">
            <Info
              className="h-4 w-4"
              style={{ color: "var(--accent-primary)" }}
            />
            Visitor Information
          </p>
          <p
            className="mt-1 leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {destination.visitorInfo}
          </p>
        </div>

        {destination.nearbyAttractions.length > 0 && (
          <div>
            <h3 className="text-sm font-bold">Nearby Attractions</h3>
            <p
              className="mt-1 text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              {destination.nearbyAttractions.join(" · ")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="p-4 text-sm">Loading destination...</div>}>
      <DestinationDetailContent params={params} />
    </Suspense>
  );
}