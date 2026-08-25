"use client";

import { CallButton } from "@/components/ui/CallButton";

export function StickyCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-sm sm:hidden">
      <CallButton variant="sticky" className="w-full" page="sticky-bar" />
    </div>
  );
}
