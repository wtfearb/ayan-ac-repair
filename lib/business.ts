export const BUSINESS_INFO = {
  name: "Ayan AC Repair",
  cityCountry: "Sharjah, United Arab Emirates",
  address:
    "8CCF+5F6 behind of haji Muhammad Imam machines - Industrial Area 6 - Industrial Area - Sharjah - United Arab Emirates",
  hours: "Mon–Sun: Open 24 hours (24/7 Emergency AC & Appliance Dispatch)",
  phoneDisplay: "+971 55 812 6876",
  phoneHref: "tel:+971558126876",
  whatsappBase: "https://wa.me/971558126876",
  email: "info@ayanacrepairsharjah.com",
  emailHref: "mailto:info@ayanacrepairsharjah.com",
  rating: 4.8,
  reviewCount: 67,
  reviewProof:
    "Google reviewers consistently praise Ayan AC Repair for quick work, solid AC maintenance, fair charges, and very cooperative staff across Sharjah.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=8CCF%2B5F6+Industrial+Area+6+Sharjah+United+Arab+Emirates",
} as const;

export const SERVICES = [
  "24/7 AC Repair, Installation, Cleaning & Maintenance",
  "Duct AC Installation, Cleaning & Duct Filter Cleaning",
  "Washing Machine Repair & Maintenance",
  "Refrigerator & Fridge Repair Service",
  "Cooker & Oven Repair Service",
  "Dishwasher & Dryer Repair Service",
  "Microwave Oven Repair Service",
] as const;

export type VerifiedService = (typeof SERVICES)[number];

export const SELECTOR_OPTIONS = [
  "AC Repair",
  "Duct AC & Filter Cleaning",
  "Washing Machine",
  "Refrigerator",
  "Cooker & Oven",
  "Dishwasher & Dryer",
  "Microwave Oven",
] as const;

export type SelectorOption = (typeof SELECTOR_OPTIONS)[number];

export const FACILITY_DETAILS = [
  "NFC mobile payments accepted",
  "Wheelchair-accessible entrance, parking lot, restroom & seating at the Industrial Area 6, Sharjah workshop",
] as const;

export type ServiceIconKey =
  | "ac"
  | "duct"
  | "washing-machine"
  | "refrigerator"
  | "cooker"
  | "dishwasher"
  | "microwave";

export interface ServiceCatalogItem {
  readonly title: VerifiedService;
  readonly shortLabel: SelectorOption;
  readonly description: string;
  readonly icon: ServiceIconKey;
}

export const SERVICE_CATALOG: readonly ServiceCatalogItem[] = [
  {
    title: SERVICES[0],
    shortLabel: SELECTOR_OPTIONS[0],
    description:
      "Round-the-clock air conditioning repair, unit installation, thorough cleaning, and preventive maintenance across Sharjah.",
    icon: "ac",
  },
  {
    title: SERVICES[1],
    shortLabel: SELECTOR_OPTIONS[1],
    description:
      "Complete ducted AC system installation, interior duct cleaning, and duct filter cleaning for clean airflow.",
    icon: "duct",
  },
  {
    title: SERVICES[2],
    shortLabel: SELECTOR_OPTIONS[2],
    description:
      "Diagnostic troubleshooting, mechanical repair, and routine maintenance for household washing machines.",
    icon: "washing-machine",
  },
  {
    title: SERVICES[3],
    shortLabel: SELECTOR_OPTIONS[3],
    description:
      "Reliable refrigerator and fridge repair service to restore steady cooling and daily kitchen performance.",
    icon: "refrigerator",
  },
  {
    title: SERVICES[4],
    shortLabel: SELECTOR_OPTIONS[4],
    description:
      "Dedicated repair service for kitchen cookers and ovens across residential and commercial properties.",
    icon: "cooker",
  },
  {
    title: SERVICES[5],
    shortLabel: SELECTOR_OPTIONS[5],
    description:
      "Targeted repair and servicing for dishwashers and laundry dryers to keep utility appliances running smoothly.",
    icon: "dishwasher",
  },
  {
    title: SERVICES[6],
    shortLabel: SELECTOR_OPTIONS[6],
    description:
      "Focused inspection and repair service for microwave ovens with straightforward diagnostics.",
    icon: "microwave",
  },
] as const;

export function buildWhatsAppUrl(service?: string, area?: string): string {
  const cleanService = service?.trim();
  const cleanArea = area?.trim();

  let message: string;
  if (cleanService && cleanArea) {
    message = `Hello ${BUSINESS_INFO.name}, I need ${cleanService} service in ${cleanArea}, Sharjah.`;
  } else if (cleanService) {
    message = `Hello ${BUSINESS_INFO.name}, I need ${cleanService} service in Sharjah.`;
  } else if (cleanArea) {
    message = `Hello ${BUSINESS_INFO.name}, I need 24/7 AC or appliance repair service in ${cleanArea}, Sharjah.`;
  } else {
    message = `Hello ${BUSINESS_INFO.name}, I need 24/7 AC or appliance repair service in Sharjah.`;
  }

  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}
