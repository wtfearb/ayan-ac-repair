import { Clock, MessageSquareQuote, Smartphone, Star } from "lucide-react";
import { BUSINESS_INFO, FACILITY_DETAILS } from "@/lib/business";

export function TrustStrip() {
  const metrics = [
    {
      label: "Google Rating",
      value: `${BUSINESS_INFO.rating} ★`,
      icon: Star,
      accent: "text-amber-500",
    },
    {
      label: "Verified Reviews",
      value: `${BUSINESS_INFO.reviewCount}`,
      icon: MessageSquareQuote,
      accent: "text-[#0369A1]",
    },
    {
      label: "Mon–Sun Open 24 Hours",
      value: "24/7",
      icon: Clock,
      accent: "text-[#065F46]",
    },
    {
      label: FACILITY_DETAILS[0],
      value: "NFC",
      icon: Smartphone,
      accent: "text-[#0369A1]",
    },
  ] as const;

  return (
    <section
      aria-label="Key business metrics"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
                  <Icon className={`h-5 w-5 ${metric.accent}`} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xl font-extrabold tracking-tight text-[#0F172A] tabular-nums sm:text-2xl">
                    {metric.value}
                  </p>
                  <p className="truncate text-xs font-medium text-slate-600 sm:text-sm">
                    {metric.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
