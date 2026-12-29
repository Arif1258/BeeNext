// Year-End Special Offer ends on 31 December 2026 at 11:59:59 PM IST,
// restoring regular pricing (₹79 / ₹599) from 1 January 2027 (00:00:00 IST).
export const YEAR_END_OFFER_END_MS = new Date("2027-01-01T00:00:00+05:30").getTime();

export const REGULAR_MEMBERSHIP_PRICES = {
  MONTHLY: 79,
  YEARLY: 599,
} as const;

export const OFFER_MEMBERSHIP_PRICES = {
  MONTHLY: 39,
  YEARLY: 299,
} as const;

export const MEMBERSHIP_PLANS = {
  MONTHLY: {
    id: "MONTHLY",
    name: "Monthly Plan",
    price: REGULAR_MEMBERSHIP_PRICES.MONTHLY,
    durationDays: 30,
    tagline: "Ideal for short-term interview preparation",
    features: [
      "Access to all 500 DSA Sheet coding problems",
      "Interactive Monaco Coding Playground",
      "Instant code execution (Java, C++, Python, JS)",
      "Submit against hidden test cases & verdicts",
      "Full access to Brute Force & Optimal code",
      "Full access to 5 groups of Premium PDF notes",
      "Time & Space complexity breakdowns",
      "DSA completion certificate eligibility (at ≥85%)",
    ],
  },
  YEARLY: {
    id: "YEARLY",
    name: "Yearly Plan",
    price: REGULAR_MEMBERSHIP_PRICES.YEARLY,
    durationDays: 365,
    tagline: "Best value — complete roadmap for a full year",
    discount: "Save 37%",
    features: [
      "Everything in Monthly Plan",
      "365 days of uninterrupted access",
      "Lowest price per month (≈ ₹50/mo equivalent)",
    ],
  },
} as const;

export type PlanType = keyof typeof MEMBERSHIP_PLANS;
export type CurrentMembershipPlan = "NORMAL" | "MONTHLY" | "YEARLY" | "LIFETIME_PLUS";

export function isYearEndOfferActive(at: Date | number = Date.now()): boolean {
  const ts = typeof at === "number" ? at : at.getTime();
  return Number.isFinite(ts) && ts < YEAR_END_OFFER_END_MS;
}

export function getPlanEffectivePrice(
  plan: PlanType,
  at: Date | number = Date.now()
): number {
  return isYearEndOfferActive(at)
    ? OFFER_MEMBERSHIP_PRICES[plan]
    : REGULAR_MEMBERSHIP_PRICES[plan];
}

export function getEffectiveMembershipPricing(at: Date | number = Date.now()) {
  const offerActive = isYearEndOfferActive(at);

  return {
    offerActive,
    offerTitle: "Year-End Special Offer — 50% OFF",
    offerDescription:
      "Upgrade to BeeNext Plus at exclusive discounted prices. Limited-time offer valid until 31 December 2026.",
    MONTHLY: {
      ...MEMBERSHIP_PLANS.MONTHLY,
      price: offerActive ? OFFER_MEMBERSHIP_PRICES.MONTHLY : REGULAR_MEMBERSHIP_PRICES.MONTHLY,
      originalPrice: REGULAR_MEMBERSHIP_PRICES.MONTHLY,
      isDiscounted: offerActive,
      discountBadge: offerActive ? "50% OFF" : null,
    },
    YEARLY: {
      ...MEMBERSHIP_PLANS.YEARLY,
      price: offerActive ? OFFER_MEMBERSHIP_PRICES.YEARLY : REGULAR_MEMBERSHIP_PRICES.YEARLY,
      originalPrice: REGULAR_MEMBERSHIP_PRICES.YEARLY,
      isDiscounted: offerActive,
      discountBadge: offerActive ? "Best Value • 50% OFF" : "Best Value • Save 37%",
      monthlyEquivalent: offerActive ? 25 : 50,
      features: [
        "Everything in Monthly Plan",
        "365 days of uninterrupted access",
        offerActive
          ? "Lowest price per month (≈ ₹25/mo equivalent)"
          : "Lowest price per month (≈ ₹50/mo equivalent)",
      ],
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
