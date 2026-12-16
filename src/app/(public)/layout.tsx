import { Suspense } from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { RoleSelectionModal } from "@/features/home/RoleSelectionModal";
import { InstallPromptModal } from "@/components/pwa/InstallPromptModal";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={<div className="h-14" />}>
        <TopHeader />
      </Suspense>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-4 md:pb-10">
        {children}
      </main>
      <Suspense fallback={null}>
        <BottomNav />
      </Suspense>
      <RoleSelectionModal />
      <InstallPromptModal />
    </div>
  );
}