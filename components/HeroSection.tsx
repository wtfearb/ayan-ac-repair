import { Clock, MessageCircle, Phone, Star } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";
import { WhatsAppServiceSelector } from "@/components/WhatsAppServiceSelector";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[#F8FAFC]">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      >
        <svg
          className="h-full w-full text-slate-200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="architectural-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#architectural-grid)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-xs tabular-nums">
                <Star
                  className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
                <span>
                  {BUSINESS_INFO.rating} ★ · {BUSINESS_INFO.reviewCount} Verified Google Reviews
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold text-[#065F46] tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open 24 Hours (Mon–Sun)</span>
              </span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              24/7 Emergency AC &amp; Home Appliance Repair in Sharjah
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Dispatched around the clock from Industrial Area 6, {BUSINESS_INFO.name}{" "}
              delivers quick work, solid AC maintenance, fair charges, and cooperative
              technicians for air conditioning systems and essential home appliances
              across {BUSINESS_INFO.cityCountry}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0369A1] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#075985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 tabular-nums"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-[#0F172A] transition-colors hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5 text-[#0369A1]" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp 24/7</span>
              </a>
            </div>

            <div className="mt-8 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Workshop Base
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  Industrial Area 6, Sharjah
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Coverage
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  AC, Duct AC &amp; 5 Appliances
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Schedule
                </p>
                <p className="mt-1 text-sm font-semibold text-[#065F46] tabular-nums">
                  Mon–Sun · Open 24 hours
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <WhatsAppServiceSelector />
          </div>
        </div>
      </div>
    </section>
  );
}
