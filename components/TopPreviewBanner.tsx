import { Radio } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

export function TopPreviewBanner() {
  return (
    <div className="w-full border-b border-slate-800 bg-[#0F172A] px-4 py-2 text-center text-xs font-medium text-slate-100">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <Radio className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
        <span>
          Preview Concept Built for {BUSINESS_INFO.name} — Live{" "}
          <span className="tabular-nums">24/7</span> Sharjah Dispatch Demo
        </span>
      </div>
    </div>
  );
}
