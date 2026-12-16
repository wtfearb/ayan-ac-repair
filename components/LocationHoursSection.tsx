import {
  Accessibility,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Smartphone,
} from "lucide-react";
import {
  BUSINESS_INFO,
  FACILITY_DETAILS,
  buildWhatsAppUrl,
} from "@/lib/business";

export function LocationHoursSection() {
  return (
    <section
      id="workshop"
      aria-labelledby="workshop-heading"
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              Workshop &amp; 24/7 Dispatch Hub
            </p>
            <h2
              id="workshop-heading"
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Industrial Area 6, Sharjah
            </h2>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0369A1]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-600">
                    Workshop Address
                  </h3>
                  <p className="mt-1 text-base font-medium leading-relaxed text-[#0F172A]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-[#ECFDF5] text-[#065F46]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-600">
                      Hours
                    </h3>
                    <p className="mt-1 text-sm font-semibold leading-relaxed text-[#0F172A] tabular-nums">
                      {BUSINESS_INFO.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0369A1]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold uppercase tracking-wide text-slate-600">
                      Email &amp; Phone
                    </h3>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="mt-1 block truncate text-sm font-semibold text-[#0369A1] hover:underline"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 block text-sm font-semibold text-[#0F172A] tabular-nums hover:text-[#0369A1]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-400 hover:bg-[#F8FAFC]"
              >
                <Navigation className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0369A1] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#075985]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-400 hover:bg-slate-100"
              >
                <MessageCircle className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp 24/7</span>
              </a>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0369A1]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {FACILITY_DETAILS[0]}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                    Contactless NFC mobile payment support available for fast, convenient
                    settlement.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0369A1]">
                  <Accessibility className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    Accessible Sharjah Workshop
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                    {FACILITY_DETAILS[1]}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#0F172A] p-6 text-white">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Plus Code Location
                  </p>
                  <p className="mt-1 font-display text-lg font-bold tabular-nums">
                    8CCF+5F6 · Industrial Area 6
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    {BUSINESS_INFO.cityCountry}
                  </p>
                </div>
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  className="h-14 w-14 shrink-0 text-sky-400"
                  aria-hidden="true"
                >
                  <rect
                    x="4"
                    y="4"
                    width="56"
                    height="56"
                    rx="12"
                    stroke="currentColor"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M14 22h36M14 42h36M24 14v36M40 14v36"
                    stroke="currentColor"
                    strokeOpacity="0.25"
                    strokeWidth="1.2"
                  />
                  <circle cx="32" cy="32" r="6" fill="#0369A1" stroke="#FFFFFF" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
