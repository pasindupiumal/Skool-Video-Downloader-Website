// Single source of truth for the lifetime plan's early-bird pricing,
// used by the landing page, dashboard, and checkout — keep these in sync or
// the displayed price and the amount actually charged will drift apart.

import { LIFETIME_PRICE } from "@/lib/site";

export interface LifetimePricing {
  price: number;
  slotsTaken: number;
  slotsTotal: number;
  nextPrice: number;
}

export const LIFETIME_PRICING: LifetimePricing = {
  price: LIFETIME_PRICE,
  slotsTaken: 190,
  slotsTotal: 200,
  nextPrice: 79,
};

export function getLifetimePricing(): LifetimePricing {
  return LIFETIME_PRICING;
}
