"use client";

import Link from "next/link";
import { Tag, ArrowLeft, MapPin, Calendar } from "lucide-react";
import { MOCK_OFFERS } from "@/data/alakode.mock";

export default function OffersPage() {
  return (
    <div className="space-y-4">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold"
        style={{ color: "var(--text-secondary)" }}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div>
        <h1 className="text-xl font-bold">Local Offers</h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          Current deals and discounts around your locality
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {MOCK_OFFERS.map((offer) => (
          <div
            key={offer.id}
            className="rounded-2xl border p-4"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent-primary)",
                }}
              >
                <Tag className="h-3.5 w-3.5" />
                {offer.discountBadge}
              </span>
              <span
                className="inline-flex items-center gap-1 text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                <Calendar className="h-3.5 w-3.5" />
                {offer.validTill}
              </span>
            </div>

            <h2 className="mt-2.5 text-base font-bold">{offer.title}</h2>
            <p
              className="mt-1 text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              {offer.description}
            </p>

            <p
              className="mt-3 flex items-center gap-1.5 border-t pt-2.5 text-xs font-medium"
              style={{
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <MapPin className="h-3.5 w-3.5" />
              {offer.shopName} · {offer.locality}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}