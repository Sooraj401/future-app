"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Phone,
  MessageCircle,
  Navigation,
  Bookmark,
  ShieldAlert,
  Building,
} from "lucide-react";
import { MOCK_CONTACTS } from "@/data/alakode.mock";
import { ContactGroup } from "@/types";
import { useUserMode } from "@/context/UserModeContext";
import { useSavedItems } from "@/context/SavedItemsContext";
import { getGoogleMapsDirectionsUrl } from "@/services/location.service";

const CONTACT_FILTERS: ("All" | "Emergency" | ContactGroup)[] = [
  "All",
  "Emergency",
  "Hospital",
  "Police",
  "Ambulance",
  "Fire & Rescue",
  "KSEB",
  "Water Authority",
  "Panchayat",
  "Government offices",
  "Banks",
  "Schools",
  "Religious institutions",
  "Gas agencies",
];

function ContactsContent() {
  const searchParams = useSearchParams();
  const { userCoords, locality } = useUserMode();
  const { isSaved, toggleSaved } = useSavedItems();

  const initialGroup = searchParams.get("group") as
    | ("Emergency" | ContactGroup)
    | null;
  const [selectedFilter, setSelectedFilter] = useState<
    "All" | "Emergency" | ContactGroup
  >(initialGroup || "All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const paramGroup = searchParams.get("group") as
      | ("Emergency" | ContactGroup)
      | null;
    if (paramGroup && CONTACT_FILTERS.includes(paramGroup)) {
      setSelectedFilter(paramGroup);
    }
  }, [searchParams]);

  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();

    return MOCK_CONTACTS.filter((cnt) => {
      const matchesGroup =
        selectedFilter === "All" ||
        (selectedFilter === "Emergency" && cnt.isEmergency) ||
        cnt.group === selectedFilter;

      const matchesQuery =
        !q ||
        cnt.name.toLowerCase().includes(q) ||
        cnt.group.toLowerCase().includes(q) ||
        cnt.locality.toLowerCase().includes(q) ||
        cnt.phone.includes(q);

      return matchesGroup && matchesQuery;
    });
  }, [search, selectedFilter]);

  const emergencyContacts = filteredContacts.filter((c) => c.isEmergency);
  const otherContacts = filteredContacts.filter((c) => !c.isEmergency);

  const renderContactCard = (cnt: (typeof MOCK_CONTACTS)[number]) => {
    const saved = isSaved("contacts", cnt.id);
    const mapsUrl = cnt.coords
      ? getGoogleMapsDirectionsUrl(cnt.coords, userCoords, cnt.name)
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${cnt.name} ${cnt.locality}`
        )}`;

    return (
      <div
        key={cnt.id}
        className="flex flex-col justify-between rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  cnt.isEmergency
                    ? "bg-rose-500/15 text-rose-500"
                    : "bg-emerald-500/15 text-emerald-500"
                }`}
              >
                {cnt.group}
              </span>
              <h3 className="mt-1.5 text-base font-bold">{cnt.name}</h3>
              <p
                className="text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                {cnt.address} · {cnt.locality}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleSaved("contacts", cnt.id)}
              aria-label={saved ? "Remove saved contact" : "Save contact"}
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
              <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
            </button>
          </div>

          <p className="mt-2.5 text-xs font-semibold">Phone: {cnt.phone}</p>
        </div>

        <div
          className="mt-3.5 flex flex-wrap items-center gap-2 border-t pt-3"
          style={{ borderColor: "var(--border-color)" }}
        >
          <a
            href={`tel:${cnt.phone}`}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-white ${
              cnt.isEmergency ? "bg-rose-600" : ""
            }`}
            style={
              !cnt.isEmergency
                ? { backgroundColor: "var(--accent-primary)" }
                : undefined
            }
          >
            <Phone className="h-3.5 w-3.5" />
            Call
          </a>

          {cnt.whatsapp && (
            <a
              href={`https://wa.me/${cnt.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          )}

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-color)",
            }}
          >
            <Navigation className="h-3.5 w-3.5" />
            Directions
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <p
          className="text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          {locality}
        </p>
        <h1 className="text-xl font-bold">Contact Book</h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Emergency helplines &amp; important local office numbers
        </p>
      </div>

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
          placeholder="Search police, hospital, KSEB, panchayat..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {/* Group Chips */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {CONTACT_FILTERS.map((group) => {
          const active = selectedFilter === group;
          return (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedFilter(group)}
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
              {group}
            </button>
          );
        })}
      </div>

      {filteredContacts.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center text-sm"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          No contacts found for your search.
        </div>
      ) : (
        <div className="space-y-6">
          {emergencyContacts.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-1.5 text-sm font-bold text-rose-500">
                <ShieldAlert className="h-4 w-4" />
                Emergency Numbers
              </h2>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {emergencyContacts.map(renderContactCard)}
              </div>
            </section>
          )}

          {otherContacts.length > 0 && (
            <section className="space-y-3">
              <h2 className="flex items-center gap-1.5 text-sm font-bold">
                <Building
                  className="h-4 w-4"
                  style={{ color: "var(--accent-primary)" }}
                />
                Other Important Contacts
              </h2>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {otherContacts.map(renderContactCard)}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

export default function ContactsPage() {
  return (
    <Suspense fallback={<div className="p-4 text-sm">Loading contacts...</div>}>
      <ContactsContent />
    </Suspense>
  );
}