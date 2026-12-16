"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { APP_CONFIG } from "@/config/app.config";

export type SavedCategory = "shops" | "destinations" | "services" | "contacts";

export interface SavedStore {
  shops: string[];
  destinations: string[];
  services: string[];
  contacts: string[];
}

const EMPTY_SAVED: SavedStore = {
  shops: [],
  destinations: [],
  services: [],
  contacts: [],
};

interface SavedItemsContextType {
  saved: SavedStore;
  isSaved: (category: SavedCategory, id: string) => boolean;
  toggleSaved: (category: SavedCategory, id: string) => void;
}

const SavedItemsContext = createContext<SavedItemsContextType | undefined>(
  undefined
);

export function SavedItemsProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<SavedStore>(EMPTY_SAVED);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(APP_CONFIG.storageKeys.savedItems);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedStore>;
        setSaved({
          shops: parsed.shops ?? [],
          destinations: parsed.destinations ?? [],
          services: parsed.services ?? [],
          contacts: parsed.contacts ?? [],
        });
      }
    } catch {
      // Ignore malformed localStorage data
    }
  }, []);

  const persist = (next: SavedStore) => {
    setSaved(next);
    localStorage.setItem(APP_CONFIG.storageKeys.savedItems, JSON.stringify(next));
  };

  const isSaved = (category: SavedCategory, id: string) =>
    saved[category].includes(id);

  const toggleSaved = (category: SavedCategory, id: string) => {
    const exists = saved[category].includes(id);
    const updatedList = exists
      ? saved[category].filter((item) => item !== id)
      : [...saved[category], id];
    persist({ ...saved, [category]: updatedList });
  };

  return (
    <SavedItemsContext.Provider value={{ saved, isSaved, toggleSaved }}>
      {children}
    </SavedItemsContext.Provider>
  );
}

export function useSavedItems() {
  const ctx = useContext(SavedItemsContext);
  if (!ctx) {
    throw new Error("useSavedItems must be used within a SavedItemsProvider");
  }
  return ctx;
}