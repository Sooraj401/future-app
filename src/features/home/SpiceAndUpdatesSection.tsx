"use client";

import Link from "next/link";
import { AlertCircle, Sprout, ChevronRight } from "lucide-react";
import { MOCK_UPDATES } from "@/data/alakode.mock";

export function SpiceAndUpdatesSection() {
  const spiceUpdate = MOCK_UPDATES.find((u) => u.category === "Spice Rates");
  const recentUpdates = MOCK_UPDATES.filter(
    (u) => u.category !== "Spice Rates"
  ).slice(0, 2);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">What&apos;s Happening &amp; Rates</h2>
        <Link
          href="/updates"
          className="inline-flex items-center gap-0.5 text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          View all <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Spice & Local Market Highlight Strip */}
      {spiceUpdate && (
        <Link
          href="/updates"
          className="flex items-center justify-between rounded-2xl border p-3.5 transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent-primary)",
              }}
            >
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--accent-primary)" }}>
                Local Spice &amp; Produce Rates
              </p>
              <p className="text-sm font-semibold">{spiceUpdate.spicePriceInfo?.item}</p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                {spiceUpdate.description}
              </p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0" style={{ color: "var(--text-secondary)" }} />
        </Link>
      )}

      {/* Recent Local Notices */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {recentUpdates.map((upd) => (
          <Link
            key={upd.id}
            href="/updates"
            className="rounded-2xl border p-3.5 transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="mb-1.5 flex items-center gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--text-primary)",
                }}
              >
                {upd.category}
              </span>
              {upd.isImportant && (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-600/15 px-2.5 py-0.5 text-[11px] font-semibold text-red-500">
                  <AlertCircle className="h-3 w-3" />
                  Important
                </span>
              )}
              <span className="ml-auto text-[11px]" style={{ color: "var(--text-secondary)" }}>
                {upd.date}
              </span>
            </div>
            <p className="text-sm font-semibold">{upd.title}</p>
            <p className="mt-0.5 line-clamp-2 text-xs" style={{ color: "var(--text-secondary)" }}>
              {upd.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}