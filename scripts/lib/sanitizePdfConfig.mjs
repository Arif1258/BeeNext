/**
 * Shared BeeNext PDF Config Sanitizer
 * Automatically strips unnecessary third-party source references, URLs,
 * and attribution boxes from future & regenerated Company Prep PDFs
 * while preserving 100% of educational content, questions, code, and layout.
 */

const SOURCE_SECTION_TITLE_RE =
  /^(verified\s+|original\s+|public\s+)?(source\s+(attribution|reference|links?|url|record|verification)s?|sources|references)(\s*&\s*verification)?$/i;

const MIXED_SOURCE_SUFFIX_RE =
  /\s*(?:&|and|\|)\s*(?:verified\s+|original\s+|public\s+)?source\s+(?:attribution|reference|links?|url|record|verification)s?/gi;

const SOURCE_CALLOUT_TITLE_RE =
  /(source\s+(attribution|reference|links?|url|verification|overlap\s+note)|verified\s+(primary\s+)?source|original\s+source|reference\s+links?)/i;

const SOURCE_TABLE_ROW_KEY_RE =
  /^(source(\s+(url|link|links|platform|status|notes|record|name|type|attribution|reference|site|domain))?|primary\s+source|reference(\s+url|\s+link)?|original\s+url|article\s+url|fetched\s+status|verification\s+status|http\s+status|direct\s+fetch)$/i;

const THIRD_PARTY_URL_RE =
  /\b(?:https?:\/\/|www\.)(?:[a-z0-9-]+\.)*(?:takeuforward\.org|geeksforgeeks\.org|leetcode\.com|glassdoor\.com|jointaro\.com|reddit\.com|ambitionbox\.com|prachub\.com|ouallinone\.com|interviewbit\.com|medium\.com|youtu\.be|youtube\.com|github\.com|prepinsta\.com|naukri\.com|linkedin\.com)[^\s)\]}"',;]*/gi;

const THIRD_PARTY_NAME_CLAUSE_RE =
  /\s*\((?:[^)]*(?:takeuforward|take\s*u\s*forward|geeksforgeeks|\bgfg\b|striver|community\s+archive|directly\s+fetched|http\s+\d+|indexed\s+excerpt|source\s*:)[^)]*)\)/gi;

const CLEAN_NOTICE_FALLBACK =
  "Original summary structured in BeeNext's preparation format for interview revision. Strictly educational content.";

function cleanInlineText(str) {
  if (typeof str !== "string") return str;
  let s = str;
  // Remove inline third-party URLs
  s = s.replace(THIRD_PARTY_URL_RE, "");
  // Remove parenthetical third-party source tags
  s = s.replace(THIRD_PARTY_NAME_CLAUSE_RE, "");
  // Remove stray "URL: " or "Source: " tails left behind
  s = s.replace(/\s*(?:Source\s+URL|Source\s+Link|URL|Reference)\s*:\s*(?=[.,;)\]]|$)/gi, "");
  // Replace "GeeksforGeeks" / "TakeUForward" / "Striver's" / "TUF" attributions if inside editorial phrasing
  s = s.replace(/\b(?:verified\s+verbatim\s+from|verbatim\s+from|sourced\s+from|adapted\s+from|compiled\s+from|verified\s+full(?:-text)?|full\s+article\s+verified\s+(?:directly\s+)?from|reported\s+topics?\s*&\s*discussion\s+prompts\s+from)\s+(?:the\s+)?(?:geeksforgeeks|gfg|takeuforward(?:\.org)?|take\s*u\s*forward|striver(?:'s)?|tuf|reddit|medium|glassdoor|jointaro|taro)\b[.,;:]?/gi, "");
  // Clean remaining standalone attribution phrases
  s = s.replace(/\s*\band\s+transparent\s+source\s+attribution\b/gi, "");
  s = s.replace(/\bVerified\s+full\s+(?:GeeksforGeeks|takeUforward)\s+(?:report|article)\b/gi, "Interview Report");
  s = s.replace(/\b(?:GeeksforGeeks|takeUforward)\s+(?:report|article)\b/gi, "interview report");
  s = s.replace(/\bfrom\s+takeUforward\b/gi, "");
  s = s.replace(/\s*\((?:GeeksforGeeks|takeUforward|TakeUForward)\)/gi, "");
  s = s.replace(/\bGFG\s+VERIFIED\b/gi, "REPORTED");
  s = s.replace(/\bVerified\s+GFG\s+Connect\b/gi, "Interview");
  s = s.replace(/\bVerified\s+GFG\b/gi, "Reported");
  s = s.replace(/\bGFG\s+(?:post|article)\b/gi, "candidate report");
  // Clean "on takeuforward.org" / "on GeeksforGeeks" / "on Medium" / "via PracHub #..."
  s = s.replace(/\s+(?:on|from|via)\s+(?:the\s+)?(?:takeuforward(?:\.org)?|take\s*u\s*forward|geeksforgeeks(?:\.org)?|\bgfg\b|medium(?:\.com)?|prachub(?:\s*#\d+)?|interview\s*query(?:\s*\/\s*prachub\s*#\d+)?|jointaro(?:\.com)?|glassdoor(?:\.com)?|reddit(?:\s*\(?r\/[a-z0-9_]+\)?)?)/gi, "");
  // Remove trailing punctuation artifacts
  s = s.replace(/\s{2,}/g, " ").replace(/\s+([.,;:])/g, "$1").replace(/([.,;:])\s*\1+/g, "$1").trim();
  return s;
}

function cleanNoticeText(text) {
  if (typeof text !== "string") return CLEAN_NOTICE_FALLBACK;
  const sentences = text.split(/(?<=[.!?])\s+/);
  const kept = [];
  for (const raw of sentences) {
    const s = raw.trim();
    if (!s) continue;
    // Drop sentences that are purely source verification / HTTP / attribution notices
    if (
      /(takeuforward|take\s*u\s*forward|geeksforgeeks|\bgfg\b|striver|source\s+attribution|verified\s+verbatim|http\s+\d{3}|direct\s+fetch|indexed\s+excerpt|medium\s+report|community\s+archive|prachub|glassdoor|jointaro|r\/[a-z0-9_]+|external\s+video\s+links?)/i.test(
        s
      )
    ) {
      // If it also states "Strictly QUESTIONS ONLY", preserve that!
      if (/strictly\s+questions\s+only/i.test(s)) kept.push("Strictly QUESTIONS ONLY.");
      continue;
    }
    kept.push(cleanInlineText(s));
  }
  const out = kept.join(" ").trim();
  return out || CLEAN_NOTICE_FALLBACK;
}

function isSourceTable(block) {
  const headers = (block.headers || []).join(" ");
  if (/verified\s+source\s+record|source\s+record|source\s+links?|reference\s+links?/i.test(headers)) {
    return true;
  }
  const rows = block.rows || [];
  if (rows.length > 0) {
    const srcRows = rows.filter((r) => SOURCE_TABLE_ROW_KEY_RE.test(String(r?.[0] || "").trim()) || THIRD_PARTY_URL_RE.test(String(r?.[1] || "")));
    if (srcRows.length === rows.length) return true;
  }
  return false;
}

function sanitizeBlock(block) {
  if (!block || typeof block !== "object") return null;

  if (block.type === "callout") {
    const t = `${block.title || ""} ${block.text || ""}`;
    if (SOURCE_CALLOUT_TITLE_RE.test(t) || THIRD_PARTY_URL_RE.test(t) || /\b(takeuforward|geeksforgeeks|take\s*u\s*forward|striver|original\s+public\s+candidate\s+report|source\s+attribution|source\s+overlap)\b/i.test(t)) {
      return null;
    }
    return { ...block, title: cleanInlineText(block.title), text: cleanInlineText(block.text) };
  }

  if (block.type === "subheading") {
    if (SOURCE_CALLOUT_TITLE_RE.test(block.text || "") || /\b(source\s+links?|primary\s+source|verified\s+source|attribution)\b/i.test(block.text || "")) {
      return null;
    }
    return { ...block, text: cleanInlineText(block.text) };
  }

  if (block.type === "table") {
    if (isSourceTable(block)) return null;
    const rows = (block.rows || [])
      .filter((r) => {
        const k = String(r?.[0] || "").trim();
        if (SOURCE_TABLE_ROW_KEY_RE.test(k)) return false;
        return true;
      })
      .map((r) => r.map((cell) => cleanInlineText(String(cell ?? ""))));
    if (rows.length === 0) return null;
    return { ...block, headers: (block.headers || []).map((h) => cleanInlineText(String(h ?? ""))), rows };
  }

  if (block.type === "questions" && Array.isArray(block.items)) {
    const items = block.items
      .filter((it) => {
        const blob = `${it?.subLabel || ""} ${it?.text || ""}`;
        // Keep real interview questions; only drop pure source-URL/attribution items
        if (SOURCE_TABLE_ROW_KEY_RE.test(String(it?.subLabel || "").trim()) && THIRD_PARTY_URL_RE.test(blob)) return false;
        if (/^(source|ref|url)$/i.test(String(it?.num || "").trim()) && THIRD_PARTY_URL_RE.test(blob)) return false;
        return true;
      })
      .map((it) => ({
        ...it,
        ...(it.badge !== undefined ? { badge: cleanInlineText(it.badge) } : {}),
        subLabel: cleanInlineText(it.subLabel),
        text: cleanInlineText(it.text),
      }));
    if (items.length === 0) return null;
    return { ...block, items };
  }

  if (block.type === "bullets" && Array.isArray(block.items)) {
    const items = block.items
      .filter((line) => {
        const s = typeof line === "string" ? line : String(line?.text || "");
        if (THIRD_PARTY_URL_RE.test(s) && /\b(source|ref|blog|article|archive|report|discuss|post)\b/i.test(s)) return false;
        if (/^(source|reference|original\s+url|link)\s*:/i.test(s.trim())) return false;
        return true;
      })
      .map((line) => (typeof line === "string" ? cleanInlineText(line) : { ...line, text: cleanInlineText(line.text) }));
    if (items.length === 0) return null;
    return { ...block, items };
  }

  if (block.type === "paragraph" || block.type === "text" || block.type === "note") {
    const cleaned = cleanInlineText(block.text || "");
    if (!cleaned) return null;
    if (THIRD_PARTY_URL_RE.test(block.text || "") && cleaned.length < 25) return null;
    return { ...block, text: cleaned };
  }

  // Leave code, diagrams, checklists, badges, etc. completely untouched!
  return block;
}

export function sanitizePdfConfig(rawCfg) {
  if (!rawCfg || typeof rawCfg !== "object") return rawCfg;
  const cfg = { ...rawCfg };

  if (typeof cfg.reportTypeBadge === "string") {
    cfg.reportTypeBadge = cfg.reportTypeBadge
      .replace(/FULL\s+GFG\s+ARTICLE\s+VERIFIED/gi, "INTERVIEW REPORT")
      .replace(/VERIFIED\s+GFG\s+REPLACEMENT/gi, "INTERVIEW REPORT")
      .replace(/VERIFIED\s+GFG\s+REPORT/gi, "INTERVIEW REPORT")
      .replace(/FULL\s+TAKEUFORWARD\s+REPORT/gi, "INTERVIEW REPORT")
      .replace(/GFG\s+REPORT/gi, "INTERVIEW REPORT")
      .replace(/TUF\s+REPORT/gi, "INTERVIEW REPORT");
  }

  if (typeof cfg.noticeTitle === "string" && /SOURCE\s+VERIFICATION|ATTRIBUTION/i.test(cfg.noticeTitle)) {
    cfg.noticeTitle = "FORMAT & CONTENT NOTICE";
  }

  if (typeof cfg.noticeText === "string") {
    cfg.noticeText = cleanNoticeText(cfg.noticeText);
  }

  if (typeof cfg.subtitle === "string") {
    cfg.subtitle = cleanInlineText(cfg.subtitle);
  }

  const removedIds = new Set();
  const keptSections = [];

  for (const sec of cfg.sections || []) {
    const id = String(sec.id || "");
    const title = String(sec.title || "").trim();
    const isPureSrcSection = SOURCE_SECTION_TITLE_RE.test(title) || (/[-_]src$/i.test(id) && /source|ref/i.test(title) && !/checklist|practice|coding|behavioral|culture|follow/i.test(title));
    if (isPureSrcSection) {
      removedIds.add(id);
      continue;
    }

    let blocks = (sec.blocks || []).map(sanitizeBlock).filter(Boolean);
    // Clean trailing empty subheadings (e.g. "Verified Primary Source" left without its table)
    blocks = blocks.filter((b, i) => !(b.type === "subheading" && i === blocks.length - 1));
    if (blocks.length === 0) {
      removedIds.add(id);
      continue;
    }

    const newTitle = title.replace(MIXED_SOURCE_SUFFIX_RE, "").replace(/\s*[\|&]\s*$/, "").trim() || title;
    const newSubtitle = typeof sec.subtitle === "string" ? cleanInlineText(sec.subtitle) : sec.subtitle;
    const newBadge = typeof sec.badge === "string" ? cleanInlineText(sec.badge) : sec.badge;
    keptSections.push({
      ...sec,
      num: String(keptSections.length + 1),
      title: newTitle,
      subtitle: newSubtitle,
      ...(newBadge !== undefined ? { badge: newBadge } : {}),
      blocks,
    });
  }

  cfg.sections = keptSections;

  if (Array.isArray(cfg.tocEntries)) {
    const keptToc = [];
    for (const entry of cfg.tocEntries) {
      if (removedIds.has(entry.id)) continue;
      const lbl = String(entry.label || "").trim();
      if (SOURCE_SECTION_TITLE_RE.test(lbl)) continue;
      const newLabel = lbl.replace(MIXED_SOURCE_SUFFIX_RE, "").replace(/\s*[\|&]\s*$/, "").trim() || lbl;
      const newMeta = typeof entry.meta === "string" ? entry.meta.replace(/\s*\+\s*Ref\b/gi, "").trim() : entry.meta;
      keptToc.push({
        ...entry,
        num: String(keptToc.length + 1).padStart(2, "0"),
        label: newLabel,
        meta: newMeta === "Ref" ? "Info" : newMeta,
      });
    }
    cfg.tocEntries = keptToc;
  }

  // Ensure footerBottom stays clean BeeNext branding
  if (typeof cfg.footerBottom === "string") {
    cfg.footerBottom = cfg.footerBottom.replace(/Verified Public Sources Only/gi, "Interview Preparation Track");
  }

  return cfg;
}
