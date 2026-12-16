"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  Coordinates,
  DEFAULT_COORDS,
  getCurrentLocation,
} from "@/services/location.service";

export type UserRoleMode = "resident" | "tourist" | "general";

interface UserModeContextType {
  roleMode: UserRoleMode;
  hasChosenMode: boolean;
  locality: string;
  userCoords: Coordinates;
  isLiveLocation: boolean;
  isLocating: boolean;
  setRoleMode: (mode: UserRoleMode) => void;
  skipModeSelection: () => void;
  setLocality: (loc: string) => void;
  refreshLocation: () => Promise<void>;
  isLoaded: boolean;
}

const UserModeContext = createContext<UserModeContextType | undefined>(undefined);

const STORAGE_KEY_MODE = "futureApp_user_mode";
const STORAGE_KEY_CHOSEN = "futureApp_mode_chosen";
const STORAGE_KEY_LOCALITY = "futureApp_locality";

export function UserModeProvider({ children }: { children: React.ReactNode }) {
  const [roleMode, setRoleModeState] = useState<UserRoleMode>("general");
  const [hasChosenMode, setHasChosenMode] = useState<boolean>(true);
  const [locality, setLocalityState] = useState<string>("Alakode / Cherupuzha");
  const [userCoords, setUserCoords] = useState<Coordinates>(DEFAULT_COORDS);
  const [isLiveLocation, setIsLiveLocation] = useState<boolean>(false);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const refreshLocation = useCallback(async () => {
    setIsLocating(true);
    const result = await getCurrentLocation();
    setUserCoords(result.coords);
    setIsLiveLocation(result.isLive);
    setIsLocating(false);
  }, []);

  useEffect(() => {
    const savedMode = localStorage.getItem(STORAGE_KEY_MODE) as UserRoleMode | null;
    const savedChosen = localStorage.getItem(STORAGE_KEY_CHOSEN);
    const savedLocality = localStorage.getItem(STORAGE_KEY_LOCALITY);

    if (savedMode) setRoleModeState(savedMode);
    if (savedLocality) setLocalityState(savedLocality);
    setHasChosenMode(savedChosen === "true");
    setIsLoaded(true);

    refreshLocation();
  }, [refreshLocation]);

  const setRoleMode = (mode: UserRoleMode) => {
    setRoleModeState(mode);
    setHasChosenMode(true);
    localStorage.setItem(STORAGE_KEY_MODE, mode);
    localStorage.setItem(STORAGE_KEY_CHOSEN, "true");
  };

  const skipModeSelection = () => {
    setRoleModeState("general");
    setHasChosenMode(true);
    localStorage.setItem(STORAGE_KEY_MODE, "general");
    localStorage.setItem(STORAGE_KEY_CHOSEN, "true");
  };

  const setLocality = (loc: string) => {
    setLocalityState(loc);
    localStorage.setItem(STORAGE_KEY_LOCALITY, loc);
  };

  return (
    <UserModeContext.Provider
      value={{
        roleMode,
        hasChosenMode,
        locality,
        userCoords,
        isLiveLocation,
        isLocating,
        setRoleMode,
        skipModeSelection,
        setLocality,
        refreshLocation,
        isLoaded,
      }}
    >
      {children}
    </UserModeContext.Provider>
  );
}

export function useUserMode() {
  const context = useContext(UserModeContext);
  if (!context) {
    throw new Error("useUserMode must be used within a UserModeProvider");
  }
  return context;
}