import {
  AirVent,
  ArrowUpRight,
  Flame,
  Microwave,
  Snowflake,
  Sparkles,
  WashingMachine,
  Wind,
  type LucideIcon,
} from "lucide-react";
import {
  SERVICE_CATALOG,
  type ServiceIconKey,
  buildWhatsAppUrl,
} from "@/lib/business";

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  ac: AirVent,
  duct: Wind,
  "washing-machine": WashingMachine,
  refrigerator: Snowflake,
  cooker: Flame,
  dishwasher: Sparkles,
  microwave: Microwave,
};

export function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-slate-200 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
            Verified Sharjah Services
          </p>
          <h2
            id="services-heading"
            className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            AC &amp; Home Appliance Repair Services
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Seven core AC, ducting, and kitchen or laundry appliance services
            available <span className="font-semibold text-[#0F172A] tabular-nums">24 hours</span> a
            day from our Sharjah workshop.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CATALOG.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <article
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0369A1]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#0F172A]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-4">
                  <a
                    href={buildWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] transition-colors hover:text-[#075985]"
                  >
                    <span>Request Estimate on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
