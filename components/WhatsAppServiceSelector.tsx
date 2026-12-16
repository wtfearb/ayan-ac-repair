"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, MessageCircle, Wrench } from "lucide-react";
import {
  BUSINESS_INFO,
  SELECTOR_OPTIONS,
  type SelectorOption,
  buildWhatsAppUrl,
} from "@/lib/business";

export function WhatsAppServiceSelector() {
  const [selectedService, setSelectedService] = useState<SelectorOption>(
    SELECTOR_OPTIONS[0],
  );
  const [area, setArea] = useState<string>("");

  const whatsappHref = buildWhatsAppUrl(selectedService, area);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            Direct Dispatch Request
          </div>
          <h2 className="mt-1 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
            Request 24/7 Service on WhatsApp
          </h2>
        </div>
        <span className="shrink-0 rounded-full border border-emerald-200 bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#065F46] tabular-nums">
          24/7 Live
        </span>
      </div>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
          1. Select AC or Appliance Service
        </p>
        <div
          className="mt-2.5 flex flex-wrap gap-2"
          role="group"
          aria-label="Select service type"
        >
          {SELECTOR_OPTIONS.map((option) => {
            const isSelected = selectedService === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedService(option)}
                aria-pressed={isSelected}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-1 sm:text-sm ${
                  isSelected
                    ? "border-[#0369A1] bg-[#0369A1] text-white"
                    : "border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="sharjah-area-input"
          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600"
        >
          <MapPin className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
          2. Sharjah Area (Optional)
        </label>
        <input
          id="sharjah-area-input"
          type="text"
          value={area}
          onChange={(event) => setArea(event.target.value)}
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#0369A1] focus:outline-none focus:ring-2 focus:ring-[#0369A1]/20"
          aria-describedby="sharjah-area-help"
        />
        <p id="sharjah-area-help" className="mt-1.5 text-xs text-slate-500">
          Leave blank for general Sharjah dispatch, or enter your location in Sharjah.
        </p>
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Selected Request Summary
        </p>
        <p className="mt-1 text-sm font-medium text-[#0F172A]">
          {selectedService}
          {area.trim() ? ` — ${area.trim()}, Sharjah` : " — Sharjah"}
        </p>
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0369A1] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#075985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 sm:text-base"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>Open WhatsApp Dispatch</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>

      <p className="mt-3 text-center text-xs text-slate-500 tabular-nums">
        Direct line: {BUSINESS_INFO.phoneDisplay} · {BUSINESS_INFO.cityCountry}
      </p>
    </div>
  );
}
