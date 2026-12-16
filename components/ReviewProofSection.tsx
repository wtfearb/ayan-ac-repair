import {
  BadgeCheck,
  ExternalLink,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

const REVIEW_PILLARS = [
  {
    title: "Quick Work",
    detail: "Prompt troubleshooting and dispatch across Sharjah.",
    icon: Zap,
  },
  {
    title: "Solid AC Maintenance",
    detail: "Thorough cooling checks, duct cleaning, and filter care.",
    icon: ShieldCheck,
  },
  {
    title: "Fair Charges",
    detail: "Clear, straightforward repair and maintenance estimates.",
    icon: BadgeCheck,
  },
  {
    title: "Very Cooperative Staff",
    detail: "Respectful, helpful technicians at your home or workshop.",
    icon: Users,
  },
] as const;

export function ReviewProofSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0F172A]">
                <Star
                  className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
                <span>Verified Google Maps Rating</span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-5xl font-extrabold tracking-tight text-[#0F172A] tabular-nums">
                  {BUSINESS_INFO.rating} ★
                </span>
                <span className="text-sm font-semibold text-slate-600 tabular-nums">
                  across {BUSINESS_INFO.reviewCount} verified Google reviews
                </span>
              </div>

              <h2
                id="reviews-heading"
                className="mt-4 font-display text-2xl font-bold tracking-tight text-[#0F172A]"
              >
                Trusted Across Sharjah
              </h2>

              <p className="mt-3 text-base leading-relaxed text-[#334155]">
                {BUSINESS_INFO.reviewProof}
              </p>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-slate-400 hover:bg-[#F8FAFC]"
              >
                <span>View Google Maps Listing</span>
                <ExternalLink className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {REVIEW_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0369A1]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3.5 font-display text-base font-bold text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
