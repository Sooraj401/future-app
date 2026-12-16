"use client";

import { Home, Palmtree, Sparkles, X } from "lucide-react";
import { useUserMode } from "@/context/UserModeContext";

export function RoleSelectionModal() {
  const { isLoaded, hasChosenMode, setRoleMode, skipModeSelection, locality } =
    useUserMode();

  if (!isLoaded || hasChosenMode) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-xs sm:items-center">
      <div
        className="relative w-full max-w-md rounded-2xl border p-5 shadow-2xl"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <button
          type="button"
          onClick={skipModeSelection}
          aria-label="Skip selection"
          className="absolute right-4 top-4 rounded-full p-1.5 transition-opacity hover:opacity-75"
          style={{ backgroundColor: "var(--bg-elevated)" }}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-primary)",
            }}
          >
            <Sparkles className="h-3 w-3" />
            FUTURE APP · {locality}
          </span>
          <h2 className="mt-2 text-xl font-bold">Welcome! How are you visiting?</h2>
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Choose your experience. You can switch this anytime in Profile &
            Settings.
          </p>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setRoleMode("resident")}
            className="flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all hover:scale-[1.01]"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: "var(--accent-primary)" }}
            >
              <Home className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">I&apos;m a Resident</p>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Local news & updates, spice rates, shops, home services, and
                emergency contacts.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setRoleMode("tourist")}
            className="flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all hover:scale-[1.01]"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white">
              <Palmtree className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">I&apos;m a Tourist</p>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Waterfalls, viewpoints, things to do, stays, food spots, and
                nearby attractions.
              </p>
            </div>
          </button>
        </div>

        <button
          type="button"
          onClick={skipModeSelection}
          className="mt-4 w-full rounded-xl py-2.5 text-sm font-medium transition-colors"
          style={{ color: "var(--text-secondary)" }}
        >
          Skip for now (Default View)
        </button>
      </div>
    </div>
  );
}