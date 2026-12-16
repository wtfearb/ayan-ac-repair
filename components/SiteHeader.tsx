import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex min-w-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 rounded-lg"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#0369A1]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="4"
                width="18"
                height="12"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M6.5 12.5h11M7.5 19.5c.8-1 2.2-1 3 0M13.5 19.5c.8-1 2.2-1 3 0"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="16.5" cy="8.25" r="1" fill="#065F46" />
            </svg>
          </span>
          <div className="min-w-0">
            <span className="block truncate font-display text-base font-bold tracking-tight text-[#0F172A] sm:text-lg">
              {BUSINESS_INFO.name}
            </span>
            <span className="block truncate text-xs font-medium text-slate-600">
              Industrial Area 6 · Sharjah
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            <a
              href="#services"
              className="text-sm font-medium text-[#334155] transition-colors hover:text-[#0369A1]"
            >
              Services
            </a>
            <a
              href="#reviews"
              className="text-sm font-medium text-[#334155] transition-colors hover:text-[#0369A1]"
            >
              Reviews
            </a>
            <a
              href="#workshop"
              className="text-sm font-medium text-[#334155] transition-colors hover:text-[#0369A1]"
            >
              Workshop
            </a>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#065F46] tabular-nums">
            <span className="h-2 w-2 rounded-full bg-[#065F46]" aria-hidden="true" />
            Open 24 Hours
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#065F46] tabular-nums lg:hidden">
            <span className="h-1.5 w-1.5 rounded-full bg-[#065F46]" aria-hidden="true" />
            Open 24 Hours
          </span>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#0F172A] tabular-nums transition-colors hover:border-slate-400 hover:bg-[#F8FAFC] md:inline-flex"
          >
            <Phone className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
            Call {BUSINESS_INFO.phoneDisplay}
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-[#0369A1] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#075985] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">WhatsApp 24/7</span>
          </a>
        </div>
      </div>
    </header>
  );
}
