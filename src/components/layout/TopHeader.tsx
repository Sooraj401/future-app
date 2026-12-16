"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  MapPin,
  Sun,
  Moon,
  RefreshCw,
  Compass,
  Wrench,
  Newspaper,
  User,
  Home,
} from "lucide-react";
import { useUserMode } from "@/context/UserModeContext";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/services", label: "Services", icon: Wrench },
  { href: "/updates", label: "Updates", icon: Newspaper },
  { href: "/profile", label: "Profile", icon: User },
];

export function TopHeader() {
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { locality, isLiveLocation, isLocating, refreshLocation, roleMode } =
    useUserMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-card) 88%, transparent)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        {/* Left: App Icon, Brand & Locality */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/icons/app-icon.png"
              alt="Cherupuzha App"
              className="h-8 w-8 rounded-lg object-cover shadow-xs"
              style={{ border: "1px solid var(--border-color)" }}
            />
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-wide">
                FUTURE APP
              </span>
              <button
                type="button"
                onClick={refreshLocation}
                title="Refresh current location"
                className="flex items-center gap-1 text-[11px] hover:underline"
                style={{ color: "var(--text-secondary)" }}
              >
                <MapPin
                  className="h-3 w-3 shrink-0"
                  style={{ color: "var(--accent-primary)" }}
                />
                <span className="max-w-[145px] truncate sm:max-w-[200px]">
                  {locality}
                </span>
                <RefreshCw
                  className={`h-2.5 w-2.5 ${isLocating ? "animate-spin" : ""}`}
                />
                {isLiveLocation && (
                  <span
                    className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"
                    title="Live GPS active"
                  />
                )}
              </button>
            </div>
          </Link>

          <span
            className="hidden rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize sm:inline-block"
            style={{
              backgroundColor: "var(--bg-elevated)",
              color: "var(--text-secondary)",
            }}
          >
            {roleMode}
          </span>
        </div>

        {/* Center: Desktop Navigation (Hidden on mobile, shown md+) */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: isActive
                    ? "var(--accent-soft)"
                    : "transparent",
                  color: isActive
                    ? "var(--accent-primary)"
                    : "var(--text-secondary)",
                }}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Theme Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light or Dark Theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-color)",
            }}
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}