import { Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="bg-[#0F172A] pb-24 text-slate-200 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 text-sm font-medium text-emerald-300 tabular-nums">
              {BUSINESS_INFO.hours}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {BUSINESS_INFO.reviewProof}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Verified Services
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact &amp; Workshop
            </h2>
            <ul className="mt-3 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-white tabular-nums hover:text-sky-300"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="break-all hover:text-white"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {BUSINESS_INFO.name} · {BUSINESS_INFO.cityCountry}
          </p>
          <p className="tabular-nums">
            Rated {BUSINESS_INFO.rating} ★ ({BUSINESS_INFO.reviewCount} Google reviews)
          </p>
        </div>
      </div>
    </footer>
  );
}
