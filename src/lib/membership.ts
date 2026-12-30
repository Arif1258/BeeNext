export const REGULAR_MEMBERSHIP_PRICES = {
  MONTHLY: 99,
  YEARLY: 999,
} as const;

export const YEARLY_SAVINGS_VS_MONTHLY =
  REGULAR_MEMBERSHIP_PRICES.MONTHLY * 12 - REGULAR_MEMBERSHIP_PRICES.YEARLY; // ₹189

export const MEMBERSHIP_PLANS = {
  MONTHLY: {
    id: "MONTHLY",
    name: "Monthly Plus",
    price: REGULAR_MEMBERSHIP_PRICES.MONTHLY,
    durationDays: 30,
    tagline: "Flexible 30-day access for focused interview prep",
    features: [
      "Full access to all 500 DSA & 91 SQL problems",
      "Cloud code execution (Java, C++, Python, JS)",
      "Hidden test case submissions & instant verdicts",
      "Brute Force & Optimal written solutions",
      "Full Study Notes & Company Preparation PDFs",
      "Unlimited job alert applications",
      "DSA completion certificate eligibility (≥85%)",
    ],
  },
  YEARLY: {
    id: "YEARLY",
    name: "Yearly Plus",
    price: REGULAR_MEMBERSHIP_PRICES.YEARLY,
    durationDays: 365,
    tagline: "Best value for year-round coding & placement prep",
    discount: `Save ₹${YEARLY_SAVINGS_VS_MONTHLY}`,
    features: [
      "Everything included in Monthly Plus",
      "365 days of uninterrupted full access",
      `Save ₹${YEARLY_SAVINGS_VS_MONTHLY} vs. 12 monthly plans`,
      `≈ ₹${Math.round(REGULAR_MEMBERSHIP_PRICES.YEARLY / 12)}/month effective cost`,
    ],
  },
} as const;

export type PlanType = keyof typeof MEMBERSHIP_PLANS;
export type CurrentMembershipPlan = "NORMAL" | "MONTHLY" | "YEARLY" | "LIFETIME_PLUS";

/** Standard pricing is always active (Year-End promotional pricing removed). */
export function isYearEndOfferActive(_at?: Date | number): boolean {
  void _at;
  return false;
}

export function getPlanEffectivePrice(
  plan: PlanType,
  _at?: Date | number
): number {
  void _at;
  return REGULAR_MEMBERSHIP_PRICES[plan];
}

export function getEffectiveMembershipPricing(_at?: Date | number) {
  void _at;

  return {
    offerActive: false,
    offerTitle: "",
    offerDescription: "",
    MONTHLY: {
      ...MEMBERSHIP_PLANS.MONTHLY,
      price: REGULAR_MEMBERSHIP_PRICES.MONTHLY,
      originalPrice: REGULAR_MEMBERSHIP_PRICES.MONTHLY,
      isDiscounted: false,
      discountBadge: null as string | null,
    },
    YEARLY: {
      ...MEMBERSHIP_PLANS.YEARLY,
      price: REGULAR_MEMBERSHIP_PRICES.YEARLY,
      originalPrice: REGULAR_MEMBERSHIP_PRICES.YEARLY,
      isDiscounted: false,
      discountBadge: "Best Value",
      savingsVsMonthly: YEARLY_SAVINGS_VS_MONTHLY,
      monthlyEquivalent: Math.round(REGULAR_MEMBERSHIP_PRICES.YEARLY / 12),
    },
  };
}

export function isUserActivePlus(
  user:
    | {
        role?: string | null;
        membershipType?: string | null;
        membershipExpiresAt?: Date | string | null;
      }
    | null
    | undefined
): boolean {
  if (!user) return false;
  if (user.role === "ADMIN") return true;
  if (user.membershipType !== "PLUS") return false;
  if (!user.membershipExpiresAt) return true;
  return new Date(user.membershipExpiresAt).getTime() > Date.now();
}

export function isUserLifetimePlus(
  user:
    | {
        role?: string | null;
        membershipType?: string | null;
        membershipExpiresAt?: Date | string | null;
      }
    | null
    | undefined
): boolean {
  if (!user) return false;
  if (user.role === "ADMIN") return true;
  return user.membershipType === "PLUS" && !user.membershipExpiresAt;
}

/**
 * Determine the user's active membership plan:
 * - Returns null for logged-out users.
 * - Returns "LIFETIME_PLUS" for admins and complimentary PLUS accounts with no expiration date.
 * - Returns "NORMAL" if user has NORMAL membership or if a PLUS membership has expired.
 * - Returns "MONTHLY" if user has an active Monthly Plus membership.
 * - Returns "YEARLY" if user has an active Yearly Plus membership.
 */
export function determineUserCurrentPlan(
  user:
    | {
        role?: string | null;
        membershipType?: string | null;
        membershipPlan?: string | null;
        membershipExpiresAt?: Date | string | null;
      }
    | null
    | undefined
): CurrentMembershipPlan | null {
  if (!user) return null;

  if (isUserLifetimePlus(user)) {
    return "LIFETIME_PLUS";
  }

  const isActive = isUserActivePlus(user);
  if (!isActive) {
    return "NORMAL";
  }

  if (user.membershipPlan === "MONTHLY") {
    return "MONTHLY";
  }
  if (user.membershipPlan === "YEARLY") {
    return "YEARLY";
  }

  // Fallback for active PLUS without an explicit plan set
  return "YEARLY";
}

export function calculateNewExpiry(
  currentExpiresAt: Date | string | null | undefined,
  plan: PlanType
): Date {
  const durationDays =
    MEMBERSHIP_PLANS[plan]?.durationDays || (plan === "MONTHLY" ? 30 : 365);
  const now = Date.now();

  let baseTime = now;
  if (currentExpiresAt) {
    const existingTime = new Date(currentExpiresAt).getTime();
    if (existingTime > now) {
      baseTime = existingTime;
    }
  }

  return new Date(baseTime + durationDays * 24 * 60 * 60 * 1000);
}

function hashString32(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
  }
  return h;
}

export function getCurrentISTDateString(): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    const istTime = new Date(Date.now() + 330 * 60 * 1000);
    return istTime.toISOString().slice(0, 10);
  }
}

/**
 * Deterministic Total Membership Taken count anchored to 43 on 2026-12-07 (IST),
 * increasing by 2, 3, or 4 each day at midnight IST.
 */
export function getDeterministicMembershipsCount(dateStr?: string): number {
  const BASE_DATE_STR = "2026-12-07";
  const INITIAL_COUNT = 43;
  const DAILY_STEPS = [2, 3, 4];

  const targetDate = dateStr || getCurrentISTDateString();
  if (targetDate <= BASE_DATE_STR) {
    return INITIAL_COUNT;
  }

  const [baseY, baseM, baseD] = BASE_DATE_STR.split("-").map(Number);
  const [currY, currM, currD] = targetDate.split("-").map(Number);
  const baseUtc = Date.UTC(baseY, baseM - 1, baseD);
  const currUtc = Date.UTC(currY, currM - 1, currD);
  const diffDays = Math.max(0, Math.floor((currUtc - baseUtc) / (86400 * 1000)));

  let total = INITIAL_COUNT;
  for (let i = 1; i <= diffDays; i++) {
    const dayStr = new Date(baseUtc + i * 86400 * 1000).toISOString().slice(0, 10);
    const h = hashString32(`beenext-membership-inc-${dayStr}`);
    total += DAILY_STEPS[h % DAILY_STEPS.length];
  }

  return total;
}
