/**
 * Shared company logo registry and fuzzy matcher for BEENEXT>.
 * Reuses static SVG / WebP assets under /images/companies/ across
 * Company Preparation and Job Alerts with zero duplicate files and zero DB queries.
 */

const BASE = "/images/companies";

/** Canonical slug → static asset path (each file stored once under public/images/companies/). */
export const COMPANY_LOGO_FILES: Record<string, string> = {
  // Reused from Company Prep (33)
  accenture: `${BASE}/accenture.svg`,
  adobe: `${BASE}/adobe.svg`,
  amazon: `${BASE}/amazon.svg`,
  apple: `${BASE}/apple.svg`,
  atlassian: `${BASE}/atlassian.svg`,
  capgemini: `${BASE}/capgemini.svg`,
  cisco: `${BASE}/cisco.svg`,
  cognizant: `${BASE}/cognizant.svg`,
  deloitte: `${BASE}/deloitte.svg`,
  flipkart: `${BASE}/flipkart.svg`,
  "goldman-sachs": `${BASE}/goldman-sachs.svg`,
  google: `${BASE}/google.svg`,
  hcltech: `${BASE}/hcltech.svg`,
  ibm: `${BASE}/ibm.svg`,
  infosys: `${BASE}/infosys.svg`,
  "jpmorgan-chase": `${BASE}/jpmorgan-chase.svg`,
  juspay: `${BASE}/juspay.svg`,
  linkedin: `${BASE}/linkedin.svg`,
  ltimindtree: `${BASE}/ltimindtree.svg`,
  meta: `${BASE}/meta.svg`,
  microsoft: `${BASE}/microsoft.svg`,
  nvidia: `${BASE}/nvidia.svg`,
  oracle: `${BASE}/oracle.svg`,
  phonepe: `${BASE}/phonepe.svg`,
  salesforce: `${BASE}/salesforce.svg`,
  samsung: `${BASE}/samsung.svg`,
  servicenow: `${BASE}/servicenow.svg`,
  tcs: `${BASE}/tcs.svg`,
  "tech-mahindra": `${BASE}/tech-mahindra.svg`,
  uber: `${BASE}/uber.svg`,
  wipro: `${BASE}/wipro.svg`,
  zoho: `${BASE}/zoho.svg`,
  zomato: `${BASE}/zomato.svg`,

  // Additional official logos used on Job Alerts (9)
  alten: `${BASE}/alten.svg`,
  bmw: `${BASE}/bmw.svg`,
  elip: `${BASE}/elip.svg`,
  ey: `${BASE}/ey.svg`,
  flextrade: `${BASE}/flextrade.webp`,
  kpit: `${BASE}/kpit.svg`,
  lenskart: `${BASE}/lenskart.webp`,
  pwc: `${BASE}/pwc.svg`,
  qualcomm: `${BASE}/qualcomm.svg`,
};

/** Normalized alias / variant → canonical slug in COMPANY_LOGO_FILES. */
const COMPANY_ALIASES: Record<string, string> = {
  // Multi-word & common naming variants
  "hcl tech": "hcltech",
  hcltechnologies: "hcltech",
  "hcl technologies": "hcltech",
  hcl: "hcltech",
  "tata consultancy services": "tcs",
  "tcs nqt": "tcs",
  "tcs digital": "tcs",
  "tcs ninja": "tcs",
  "tcs prime": "tcs",
  "lti mindtree": "ltimindtree",
  lti: "ltimindtree",
  mindtree: "ltimindtree",
  "tech mahindra": "tech-mahindra",
  techm: "tech-mahindra",
  "goldman sachs": "goldman-sachs",
  gs: "goldman-sachs",
  "jpmorgan chase": "jpmorgan-chase",
  "jp morgan chase": "jpmorgan-chase",
  "jp morgan": "jpmorgan-chase",
  jpmorgan: "jpmorgan-chase",
  jpmc: "jpmorgan-chase",
  "phone pe": "phonepe",
  "service now": "servicenow",
  "linked in": "linkedin",
  "amazon web services": "amazon",
  aws: "amazon",
  facebook: "meta",
  alphabet: "google",
  "ernst young": "ey",
  "ernst and young": "ey",
  "ey gds": "ey",
  "ey india": "ey",
  "pwc india": "pwc",
  pricewaterhousecoopers: "pwc",
  "kpit technologies": "kpit",
  "flextrade systems": "flextrade",
  "flex trade": "flextrade",
  "bmw group": "bmw",
  "bmw techworks": "bmw",
  "alten india": "alten",
  "qualcomm india": "qualcomm",
  "tryelip": "elip",
};

const CORPORATE_SUFFIXES = new Set([
  "india",
  "technologies",
  "technology",
  "tech",
  "systems",
  "solutions",
  "services",
  "corporation",
  "corp",
  "company",
  "co",
  "inc",
  "incorporated",
  "ltd",
  "limited",
  "llp",
  "llc",
  "pvt",
  "private",
  "group",
  "global",
  "international",
  "consulting",
  "digital",
  "software",
  "labs",
  "new",
]);

const KNOWN_MONOGRAMS: Record<string, string> = {
  infosys: "IN",
  tcs: "TCS",
  ibm: "IBM",
  juspay: "JP",
  accenture: "ACC",
  cognizant: "CG",
  capgemini: "CAP",
  wipro: "WP",
  hcltech: "HCL",
  ltimindtree: "LTI",
  "tech-mahindra": "TM",
  deloitte: "DEL",
  amazon: "AMZ",
  zoho: "ZH",
  ey: "EY",
  pwc: "PwC",
  bmw: "BMW",
  kpit: "KP",
};

/** Strips package/tag suffixes in parentheses like "(10 LPA)", "(NEW)", "(3.6 to 5 LPA)". */
export function cleanCompanyDisplayName(rawName: string): string {
  return rawName
    .replace(/\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeCompanyKey(rawName: string): string {
  return cleanCompanyDisplayName(rawName)
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Resolves the canonical logo slug (without path) or null if unknown. */
function resolveCompanySlug(companyName?: string | null): string | null {
  if (!companyName) return null;

  const normalized = normalizeCompanyKey(companyName);
  if (!normalized) return null;

  const compact = normalized.replace(/\s+/g, "");
  const hyphenated = normalized.replace(/\s+/g, "-");

  // 1. Direct exact matches
  if (COMPANY_LOGO_FILES[hyphenated]) return hyphenated;
  if (COMPANY_LOGO_FILES[compact]) return compact;
  if (COMPANY_ALIASES[normalized]) return COMPANY_ALIASES[normalized];
  if (COMPANY_ALIASES[compact]) return COMPANY_ALIASES[compact];

  // 2. Strip trailing corporate/region qualifiers (e.g. "PwC India" → "pwc", "Infosys Limited" → "infosys")
  const tokens = normalized.split(" ").filter(Boolean);
  while (tokens.length > 1 && CORPORATE_SUFFIXES.has(tokens[tokens.length - 1])) {
    tokens.pop();
    const candidate = tokens.join(" ");
    const candidateCompact = tokens.join("");
    const candidateHyphen = tokens.join("-");
    if (COMPANY_LOGO_FILES[candidateHyphen]) return candidateHyphen;
    if (COMPANY_LOGO_FILES[candidateCompact]) return candidateCompact;
    if (COMPANY_ALIASES[candidate]) return COMPANY_ALIASES[candidate];
    if (COMPANY_ALIASES[candidateCompact]) return COMPANY_ALIASES[candidateCompact];
  }

  // 3. First-token match for well-known single-brand prefixes (e.g. "Qualcomm Incorporated", "FlexTrade Systems")
  const first = normalized.split(" ")[0];
  if (first && COMPANY_LOGO_FILES[first]) return first;
  if (first && COMPANY_ALIASES[first]) return COMPANY_ALIASES[first];

  // 4. Multi-word alias prefix (e.g. "Goldman Sachs Engineering", "Tech Mahindra Campus")
  const words = normalized.split(" ");
  if (words.length >= 2) {
    const firstTwo = `${words[0]} ${words[1]}`;
    if (COMPANY_ALIASES[firstTwo]) return COMPANY_ALIASES[firstTwo];
  }

  return null;
}

/**
 * Returns a safe, static logo path for a company name.
 * Reuses Company Prep assets automatically and ignores unsafe data:/javascript: URLs.
 */
export function resolveCompanyLogo(
  companyName?: string | null,
  explicitLogo?: string | null
): string | null {
  if (explicitLogo) {
    const trimmed = explicitLogo.trim();
    if (trimmed.startsWith("/")) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return trimmed;
      }
    } catch {
      // ignore invalid URL and fall through to registry lookup
    }
  }

  const slug = resolveCompanySlug(companyName);
  return slug ? COMPANY_LOGO_FILES[slug] : null;
}

/** Returns a short 1–3 character fallback monogram for companies without a loaded logo. */
export function getCompanyMonogram(companyName: string, companyId?: string): string {
  const idKey = companyId?.toLowerCase() ?? "";
  if (idKey) {
    if (idKey.startsWith("tcs")) return "TCS";
    if (KNOWN_MONOGRAMS[idKey]) return KNOWN_MONOGRAMS[idKey];
  }

  const slug = resolveCompanySlug(companyName);
  if (slug && KNOWN_MONOGRAMS[slug]) return KNOWN_MONOGRAMS[slug];

  const cleaned = cleanCompanyDisplayName(companyName)
    .replace(/[-_]+/g, " ")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim();

  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}
