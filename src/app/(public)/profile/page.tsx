"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Home,
  Palmtree,
  Layers,
  MapPin,
  RefreshCw,
  Sun,
  Moon,
  Monitor,
  Bookmark,
  Trash2,
  ChevronRight,
} from "lucide-react";
import { APP_CONFIG } from "@/config/app.config";
import { useUserMode, UserRoleMode } from "@/context/UserModeContext";
import { useSavedItems } from "@/context/SavedItemsContext";
import {
  MOCK_SHOPS,
  MOCK_DESTINATIONS,
  MOCK_SERVICES,
  MOCK_CONTACTS,
} from "@/data/alakode.mock";

const LOCALITY_OPTIONS = [
  "Alakode / Cherupuzha",
  "Alakode",
  "Cherupuzha",
  "Udayagiri",
];

export default function ProfileSettingsPage() {
  const {
    roleMode,
    setRoleMode,
    locality,
    setLocality,
    isLiveLocation,
    isLocating,
    refreshLocation,
  } = useUserMode();
  const { saved, toggleSaved } = useSavedItems();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const savedShops = MOCK_SHOPS.filter((s) => saved.shops.includes(s.id));
  const savedDestinations = MOCK_DESTINATIONS.filter((d) =>
    saved.destinations.includes(d.id)
  );
  const savedServices = MOCK_SERVICES.filter((s) =>
    saved.services.includes(s.id)
  );
  const savedContacts = MOCK_CONTACTS.filter((c) =>
    saved.contacts.includes(c.id)
  );

  const modeOptions: {
    id: UserRoleMode;
    title: string;
    desc: string;
    icon: typeof Home;
  }[] = [
    {
      id: "resident",
      title: "Resident",
      desc: "Prioritizes local updates, spice rates, services & emergency contacts",
      icon: Home,
    },
    {
      id: "tourist",
      title: "Tourist",
      desc: "Prioritizes waterfalls, viewpoints, stays & places to explore",
      icon: Palmtree,
    },
    {
      id: "general",
      title: "General (Default)",
      desc: "Balanced view of local updates, shops & tourism",
      icon: Layers,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p
          className="text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          {APP_CONFIG.name} · Public Access
        </p>
        <h1 className="text-xl font-bold">Profile &amp; Settings</h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          No login required — your mode and saved items are stored on this
          device.
        </p>
      </div>

      {/* 1. Experience Mode Switcher (Resident / Tourist / General) */}
      <section
        className="space-y-3 rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div>
          <h2 className="text-sm font-bold">Experience Mode</h2>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Switch between Resident, Tourist, or Default view anytime
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {modeOptions.map((opt) => {
            const Icon = opt.icon;
            const active = roleMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRoleMode(opt.id)}
                className="flex flex-col items-start rounded-xl border p-3 text-left transition-all"
                style={{
                  backgroundColor: active
                    ? "var(--accent-soft)"
                    : "var(--bg-elevated)",
                  borderColor: active
                    ? "var(--accent-primary)"
                    : "var(--border-color)",
                }}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon
                    className="h-4 w-4"
                    style={{
                      color: active
                        ? "var(--accent-primary)"
                        : "var(--text-secondary)",
                    }}
                  />
                  {active && (
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: "var(--accent-primary)" }}
                    >
                      Active
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm font-bold">{opt.title}</p>
                <p
                  className="mt-0.5 text-[11px] leading-snug"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {opt.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Locality & GPS Settings */}
      <section
        className="space-y-3 rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold">Locality &amp; GPS Distance</h2>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {isLiveLocation
                ? "Using your live GPS coordinates for distances"
                : "Using default locality coordinates"}
            </p>
          </div>

          <button
            type="button"
            onClick={refreshLocation}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-color)",
            }}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLocating ? "animate-spin" : ""}`}
            />
            Refresh GPS
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {LOCALITY_OPTIONS.map((loc) => {
            const active = locality === loc;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => setLocality(loc)}
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: active
                    ? "var(--accent-primary)"
                    : "var(--bg-elevated)",
                  borderColor: active
                    ? "var(--accent-primary)"
                    : "var(--border-color)",
                  color: active ? "#ffffff" : "var(--text-primary)",
                }}
              >
                <MapPin className="h-3 w-3" />
                {loc}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Theme Settings */}
      <section
        className="space-y-3 rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <h2 className="text-sm font-bold">Theme Appearance</h2>
        {mounted && (
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "light", label: "Light", icon: Sun },
              { id: "dark", label: "Pure Black", icon: Moon },
              { id: "system", label: "System", icon: Monitor },
            ].map((item) => {
              const Icon = item.icon;
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: active
                      ? "var(--accent-soft)"
                      : "var(--bg-elevated)",
                    borderColor: active
                      ? "var(--accent-primary)"
                      : "var(--border-color)",
                    color: active
                      ? "var(--accent-primary)"
                      : "var(--text-primary)",
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Saved Items (Shops, Destinations, Services, Contacts) */}
      <section className="space-y-4">
        <div className="flex items-center gap-1.5">
          <Bookmark
            className="h-4 w-4"
            style={{ color: "var(--accent-primary)" }}
          />
          <h2 className="text-base font-bold">Saved Bookmarks</h2>
        </div>

        {/* Saved Shops */}
        <div
          className="space-y-2 rounded-2xl border p-4"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Saved Shops ({savedShops.length})
          </h3>
          {savedShops.length === 0 ? (
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              No saved shops yet.
            </p>
          ) : (
            <div className="space-y-2">
              {savedShops.map((shop) => (
                <div
                  key={shop.id}
                  className="flex items-center justify-between rounded-xl p-2.5"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <Link href={`/shops/${shop.slug}`} className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{shop.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {shop.category} · {shop.locality}
                    </p>
                  </Link>
                  <div className="flex items-center gap-1">
                    <Link href={`/shops/${shop.slug}`} className="p-1.5">
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaved("shops", shop.id)}
                      aria-label="Remove shop"
                      className="p-1.5 text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Saved Destinations */}
        <div
          className="space-y-2 rounded-2xl border p-4"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Saved Destinations ({savedDestinations.length})
          </h3>
          {savedDestinations.length === 0 ? (
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              No saved destinations yet.
            </p>
          ) : (
            <div className="space-y-2">
              {savedDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="flex items-center justify-between rounded-xl p-2.5"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <Link href={`/explore/${dest.slug}`} className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{dest.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {dest.category} · {dest.locality}
                    </p>
                  </Link>
                  <div className="flex items-center gap-1">
                    <Link href={`/explore/${dest.slug}`} className="p-1.5">
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaved("destinations", dest.id)}
                      aria-label="Remove destination"
                      className="p-1.5 text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Saved Services */}
        <div
          className="space-y-2 rounded-2xl border p-4"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Saved Services ({savedServices.length})
          </h3>
          {savedServices.length === 0 ? (
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              No saved services yet.
            </p>
          ) : (
            <div className="space-y-2">
              {savedServices.map((srv) => (
                <div
                  key={srv.id}
                  className="flex items-center justify-between rounded-xl p-2.5"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <Link href={`/services/${srv.slug}`} className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{srv.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {srv.category} · {srv.locality}
                    </p>
                  </Link>
                  <div className="flex items-center gap-1">
                    <Link href={`/services/${srv.slug}`} className="p-1.5">
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaved("services", srv.id)}
                      aria-label="Remove service"
                      className="p-1.5 text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Saved Contacts */}
        <div
          className="space-y-2 rounded-2xl border p-4"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Saved Contacts ({savedContacts.length})
          </h3>
          {savedContacts.length === 0 ? (
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              No saved contacts yet.
            </p>
          ) : (
            <div className="space-y-2">
              {savedContacts.map((cnt) => (
                <div
                  key={cnt.id}
                  className="flex items-center justify-between rounded-xl p-2.5"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <div>
                    <p className="text-sm font-semibold">{cnt.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {cnt.group} · {cnt.phone}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${cnt.phone}`}
                      className="rounded-lg px-2.5 py-1 text-xs font-semibold text-white"
                      style={{ backgroundColor: "var(--accent-primary)" }}
                    >
                      Call
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleSaved("contacts", cnt.id)}
                      aria-label="Remove contact"
                      className="p-1.5 text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}