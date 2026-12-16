"use client";

import { useEffect, useState } from "react";
import { Download, MonitorSmartphone, X } from "lucide-react";
import { useUserMode } from "@/context/UserModeContext";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "futureApp_pwa_dismissed";

export function InstallPromptModal() {
  const { hasChosenMode } = useUserMode();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showManualHint, setShowManualHint] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
    const dismissed = localStorage.getItem(DISMISS_KEY) === "true";

    if (isStandalone || dismissed) return;

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    // Fallback: show lightweight install prompt after user picks role
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 2500);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      clearTimeout(timer);
    };
  }, []);

  if (!hasChosenMode || !showBanner) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      if (choice.outcome === "accepted") {
        setShowBanner(false);
      }
    } else {
      setShowManualHint((prev) => !prev);
    }
  };

  const handleDismiss = () => {
    localStorage.setItem(DISMISS_KEY, "true");
    setShowBanner(false);
  };

  return (
    <div className="fixed bottom-20 left-3 right-3 z-40 mx-auto max-w-md md:bottom-5 md:left-auto md:right-5">
      <div
        className="rounded-2xl border p-3.5 shadow-xl"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: "var(--accent-primary)" }}
            >
              <MonitorSmartphone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Add FUTURE APP to Device</p>
              <p
                className="text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                Use it like a quick app on Mobile or Desktop.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleInstallClick}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
              style={{ backgroundColor: "var(--accent-primary)" }}
            >
              <Download className="h-3.5 w-3.5" />
              Add
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close install prompt"
              className="rounded-lg p-1.5"
              style={{ color: "var(--text-secondary)" }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {showManualHint && (
          <p
            className="mt-2.5 border-t pt-2 text-[11px] leading-relaxed"
            style={{
              borderColor: "var(--border-color)",
              color: "var(--text-secondary)",
            }}
          >
            Browser menu (⋮ or Share) →{" "}
            <strong>&ldquo;Add to Home Screen&rdquo;</strong> or{" "}
            <strong>&ldquo;Install App&rdquo;</strong> to use FUTURE APP in a
            clean app window.
          </p>
        )}
      </div>
    </div>
  );
}