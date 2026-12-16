import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur supports-[backdrop-filter]:bg-white/90 md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-[#0369A1] px-3 py-3 text-xs font-semibold text-white tabular-nums transition-colors hover:bg-[#075985]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Call {BUSINESS_INFO.phoneDisplay}</span>
        </a>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-3 text-xs font-semibold text-[#0F172A] tabular-nums transition-colors hover:bg-slate-100"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[#0369A1]" aria-hidden="true" />
          <span>WhatsApp 24/7</span>
        </a>
      </div>
    </div>
  );
}
