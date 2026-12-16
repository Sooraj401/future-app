"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Compass,
  Newspaper,
  User,
  Wrench,
  Mountain,
  Calendar,
  ShoppingBag,
  BedDouble,
  Heart,
  X,
} from "lucide-react";

interface RadialCategory {
  id: string;
  label: string;
  href: string;
  icon: typeof Mountain;
  bgColor: string;
  glowColor: string;
}

const RADIAL_ITEMS: RadialCategory[] = [
  {
    id: "health",
    label: "Health",
    href: "/contacts?group=Hospital",
    icon: Heart,
    bgColor: "#059669",
    glowColor: "rgba(16, 185, 129, 0.5)",
  },
  {
    id: "events",
    label: "Events",
    href: "/updates?category=Community",
    icon: Calendar,
    bgColor: "#ea580c",
    glowColor: "rgba(249, 115, 22, 0.5)",
  },
  {
    id: "tourism",
    label: "Tourism",
    href: "/explore",
    icon: Mountain,
    bgColor: "#6366f1",
    glowColor: "rgba(129, 140, 248, 0.65)",
  },
  {
    id: "shops",
    label: "Shops",
    href: "/shops",
    icon: ShoppingBag,
    bgColor: "#db2777",
    glowColor: "rgba(244, 114, 182, 0.5)",
  },
  {
    id: "hotels",
    label: "Hotels",
    href: "/explore?filter=Stays",
    icon: BedDouble,
    bgColor: "#dc2626",
    glowColor: "rgba(248, 113, 113, 0.5)",
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
    icon: Wrench,
    bgColor: "#0284c7",
    glowColor: "rgba(56, 189, 248, 0.5)",
  },
];

// Wide semi-circle from -176 deg (left, near nav bar) to -4 deg (right, near nav bar)
const RADIUS_PX = 122;
const STEP_DEG = 43;

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [angleOffset, setAngleOffset] = useState(0);

  const dragStartXRef = useRef<number | null>(null);
  const dragStartOffsetRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);

  useEffect(() => {
    setIsOpen(false);
    setAngleOffset(0);
  }, [pathname]);

  const openArc = () => {
    setAngleOffset(0);
    setIsOpen(true);
  };

  // Continuous infinite slots across the wide semi-circle
  const visibleSlots = useMemo(() => {
    const count = RADIAL_ITEMS.length;
    const centerSlotIndex = Math.round(-angleOffset / STEP_DEG);
    const slots = [];

    for (let k = -3; k <= 3; k++) {
      const slotIdx = centerSlotIndex + k;
      const itemIndex = mod(slotIdx + 2, count);
      const item = RADIAL_ITEMS[itemIndex];
      const angleDeg = -90 + slotIdx * STEP_DEG + angleOffset;
      const diffFromTop = angleDeg - -90;
      const isCentered = Math.abs(diffFromTop) < STEP_DEG * 0.45;
      const closeness = Math.max(0, 1 - Math.abs(diffFromTop) / 68);
      const withinArc = angleDeg >= -184 && angleDeg <= 4;

      slots.push({
        slotKey: `slot-${slotIdx}`,
        item,
        angleDeg,
        diffFromTop,
        isCentered,
        closeness,
        withinArc,
      });
    }
    return slots;
  }, [angleOffset]);

  const snapToNearest = (currentOffset: number) => {
    const snapped = Math.round(currentOffset / STEP_DEG) * STEP_DEG;
    setAngleOffset(snapped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = angleOffset;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      didDragRef.current = true;
    }
    setAngleOffset(dragStartOffsetRef.current + deltaX * 0.48);
  };

  const handlePointerUp = () => {
    if (dragStartXRef.current === null) return;
    dragStartXRef.current = null;
    if (didDragRef.current) {
      snapToNearest(angleOffset);
    }
  };

  const handleSlotClick = (slot: (typeof visibleSlots)[number]) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (slot.isCentered) {
      setIsOpen(false);
      router.push(slot.item.href);
    } else {
      setAngleOffset(angleOffset - slot.diffFromTop);
    }
  };

  const isExploreActive = pathname.startsWith("/explore");

  return (
    <>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-transparent backdrop-blur-xs transition-opacity md:hidden"
        />
      )}

      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 left-0 right-0 z-50 overflow-visible bg-transparent md:hidden"
      >
        {/* Wide Semi-Circular Swipeable Zone flush with bottom bar */}
        {isOpen && (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="pointer-events-auto relative mx-auto h-40 w-full max-w-md touch-none select-none overflow-visible bg-transparent"
          >
            {visibleSlots.map((slot) => {
              const Icon = slot.item.icon;
              const rad = (slot.angleDeg * Math.PI) / 180;
              const tx = Math.round(Math.cos(rad) * RADIUS_PX);
              const ty = Math.round(Math.sin(rad) * RADIUS_PX);
              const scale = slot.isCentered
                ? 1.15
                : 0.92 + slot.closeness * 0.08;

              return (
                <div
                  key={slot.slotKey}
                  style={{
                    transform: `translate(calc(-50% + ${tx}px), ${ty}px) scale(${scale})`,
                    opacity: slot.withinArc ? 1 : 0,
                    pointerEvents: slot.withinArc ? "auto" : "none",
                    zIndex: slot.isCentered ? 55 : 50,
                  }}
                  className="pointer-events-auto absolute bottom-0 left-1/2 overflow-visible bg-transparent transition-transform duration-150 ease-out"
                >
                  <button
                    type="button"
                    aria-label={slot.item.label}
                    onClick={() => handleSlotClick(slot)}
                    className="flex flex-col items-center gap-1.5 bg-transparent"
                  >
                    <span
                      style={{
                        backgroundColor: slot.item.bgColor,
                        boxShadow: slot.isCentered
                          ? `0 0 18px ${slot.item.glowColor}, 0 0 28px ${slot.item.glowColor}`
                          : "0 4px 12px rgba(0,0,0,0.35)",
                      }}
                      className={`flex h-12 w-12 items-center justify-center rounded-full text-white transition-all duration-150 ${
                        slot.isCentered
                          ? "ring-2 ring-white"
                          : "opacity-90 ring-1 ring-white/25"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      style={{ color: "var(--text-primary)" }}
                      className={`whitespace-nowrap text-[11px] leading-none ${
                        slot.isCentered
                          ? "font-semibold"
                          : "font-normal opacity-80"
                      }`}
                    >
                      {slot.item.label}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Main 5-Slot Bar */}
        <div
          className="relative mx-auto flex h-16 max-w-md items-center justify-around border-t px-1 backdrop-blur-md"
          style={{
            backgroundColor: "color-mix(in srgb, var(--bg-card) 94%, transparent)",
            borderColor: "var(--border-color)",
          }}
        >
          <Link
            href="/"
            className="flex min-w-[56px] flex-col items-center justify-center gap-1 rounded-xl py-1 transition-colors"
            style={{
              color:
                pathname === "/" && !isOpen
                  ? "var(--accent-primary)"
                  : "var(--text-secondary)",
            }}
          >
            <div
              className="flex h-7 w-11 items-center justify-center rounded-full"
              style={{
                backgroundColor:
                  pathname === "/" && !isOpen
                    ? "var(--accent-soft)"
                    : "transparent",
              }}
            >
              <Home className="h-4 w-4" />
            </div>
            <span
              className={`text-[11px] ${
                pathname === "/" && !isOpen ? "font-semibold" : "font-medium"
              }`}
            >
              Home
            </span>
          </Link>

          <Link
            href="/explore"
            className="flex min-w-[56px] flex-col items-center justify-center gap-1 rounded-xl py-1 transition-colors"
            style={{
              color:
                isExploreActive && !isOpen
                  ? "var(--accent-primary)"
                  : "var(--text-secondary)",
            }}
          >
            <div
              className="flex h-7 w-11 items-center justify-center rounded-full"
              style={{
                backgroundColor:
                  isExploreActive && !isOpen
                    ? "var(--accent-soft)"
                    : "transparent",
              }}
            >
              <Compass className="h-4 w-4" />
            </div>
            <span
              className={`text-[11px] ${
                isExploreActive && !isOpen ? "font-semibold" : "font-medium"
              }`}
            >
              Explore
            </span>
          </Link>

          {/* Center Glowing Orb Button */}
          <div className="relative flex -translate-y-3 flex-col items-center">
            <button
              type="button"
              onClick={() => (isOpen ? setIsOpen(false) : openArc())}
              aria-expanded={isOpen}
              aria-label="Open quick categories menu"
              className="relative flex h-14 w-14 items-center justify-center rounded-full text-white transition-transform duration-200 active:scale-95"
              style={{
                background: isOpen
                  ? "#1e1b4b"
                  : "linear-gradient(135deg, #4f46e5, #7c3aed)",
                boxShadow:
                  "0 0 18px rgba(139, 92, 246, 0.65), 0 0 34px rgba(99, 102, 241, 0.45)",
              }}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Mountain className="h-6 w-6" />
              )}
            </button>
          </div>

          <Link
            href="/updates"
            className="flex min-w-[56px] flex-col items-center justify-center gap-1 rounded-xl py-1 transition-colors"
            style={{
              color:
                pathname.startsWith("/updates") && !isOpen
                  ? "var(--accent-primary)"
                  : "var(--text-secondary)",
            }}
          >
            <div
              className="flex h-7 w-11 items-center justify-center rounded-full"
              style={{
                backgroundColor:
                  pathname.startsWith("/updates") && !isOpen
                    ? "var(--accent-soft)"
                    : "transparent",
              }}
            >
              <Newspaper className="h-4 w-4" />
            </div>
            <span
              className={`text-[11px] ${
                pathname.startsWith("/updates") && !isOpen
                  ? "font-semibold"
                  : "font-medium"
              }`}
            >
              Updates
            </span>
          </Link>

          <Link
            href="/profile"
            className="flex min-w-[56px] flex-col items-center justify-center gap-1 rounded-xl py-1 transition-colors"
            style={{
              color:
                pathname.startsWith("/profile") && !isOpen
                  ? "var(--accent-primary)"
                  : "var(--text-secondary)",
            }}
          >
            <div
              className="flex h-7 w-11 items-center justify-center rounded-full"
              style={{
                backgroundColor:
                  pathname.startsWith("/profile") && !isOpen
                    ? "var(--accent-soft)"
                    : "transparent",
              }}
            >
              <User className="h-4 w-4" />
            </div>
            <span
              className={`text-[11px] ${
                pathname.startsWith("/profile") && !isOpen
                  ? "font-semibold"
                  : "font-medium"
              }`}
            >
              Profile
            </span>
          </Link>
        </div>
      </nav>
    </>
  );
}