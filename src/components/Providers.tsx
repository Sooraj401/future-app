"use client";

import { ThemeProvider } from "next-themes";
import { UserModeProvider } from "@/context/UserModeContext";
import { SavedItemsProvider } from "@/context/SavedItemsContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <UserModeProvider>
        <SavedItemsProvider>{children}</SavedItemsProvider>
      </UserModeProvider>
    </ThemeProvider>
  );
}