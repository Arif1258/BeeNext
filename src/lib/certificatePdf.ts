/**
 * BeeNext Certificate of Achievement — Premium Vector PDF Generator
 *
 * - A4 Landscape (842 × 595 pt), single-page print-ready vector PDF
 * - Palette: Crisp White, Obsidian Black, Signature BeeNext Red, Subtle Metallic Gold
 * - Embedded fonts: Standard PDF vector fonts (Helvetica, Times Roman) + subset-embedded
 *   OFL Great Vibes cursive font for the founder-approved stylised typographic signature
 * - Vector QR code (drawn via pdf-lib rectangles) linking to official verification page
 * - All text remains selectable; handles long recipient names gracefully without clipping
 */
import fs from "node:fs";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import QRCode from "qrcode";
import {
  PDFDocument,
  PDFName,
  PDFString,
  StandardFonts,
  rgb,
  type PDFPage,
  type PDFFont,
  type RGB,
} from "pdf-lib";

export const OFFICIAL_BEENEXT_DOMAIN = "https://beenext.runs-on.dev";

export interface CertificatePdfParams {
  recipientName: string;
  certificateId: string; // e.g. "BN-CERT-123456-789"
  issuedAt: Date;
  verificationBaseUrl?: string;
}

const FONT_RELATIVE_PATHS = [
  "src/assets/fonts/GreatVibes-Regular.ttf",
  "public/fonts/GreatVibes-Regular.ttf",
];

let cachedSignatureFontBytes: Uint8Array | null = null;

function loadSignatureFontBytes(): Uint8Array | null {
  if (cachedSignatureFontBytes) return cachedSignatureFontBytes;
  for (const rel of FONT_RELATIVE_PATHS) {
    const abs = path.join(process.cwd(), rel);
    if (fs.existsSync(abs)) {
      cachedSignatureFontBytes = new Uint8Array(fs.readFileSync(abs));
      return cachedSignatureFontBytes;
    }
  }
  return null;
}

/** Resolve canonical production domain — never leak localhost or outdated *.vercel.app URLs. */
export function resolveVerificationBaseUrl(rawUrl?: string | null): string {
  const trimmed = (rawUrl || "").trim().replace(/\/+$/, "");
  if (
    !trimmed ||
    trimmed.includes("localhost") ||
    trimmed.includes("127.0.0.1") ||
    trimmed.includes("vercel.app")
  ) {
    return OFFICIAL_BEENEXT_DOMAIN;
  }
  return trimmed;
}

function drawDiamond(page: PDFPage, cx: number, cy: number, r: number, color: RGB, borderColor?: RGB, borderWidth = 0) {
  const d = `M 0 ${-r} L ${r} 0 L 0 ${r} L ${-r} 0 Z`;
  page.drawSvgPath(d, {
    x: cx,
    y: cy,
    color,
    ...(borderColor && borderWidth > 0 ? { borderColor, borderWidth } : {}),
  });
}

function drawStar(page: PDFPage, cx: number, cy: number, outerR: number, innerR: number, color: RGB) {
  let d = "";
  const pts = 5;
  const step = Math.PI / pts;
  for (let i = 0; i < pts * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = i * step - Math.PI / 2;
    const x = r * Math.cos(a);
    const y = r * Math.sin(a);
    d += `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  page.drawSvgPath(d + "Z", { x: cx, y: cy, color });
}

function createRosettePath(outerR: number, innerR: number, points = 32): string {
  let d = "";
  const step = Math.PI / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = i * step;
    const x = r * Math.cos(a);
    const y = r * Math.sin(a);
    d += `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  return d + "Z";
}

function createRibbonPath(angleDeg: number, width: number, length: number, notch = 12): string {
  const rad = (angleDeg * Math.PI) / 180;
  const sin = Math.sin(rad);
  const cos = Math.cos(rad);
  const tL = { x: -width / 2, y: 0 };
  const tR = { x: width / 2, y: 0 };
  const bL = { x: tL.x + length * sin, y: length * cos };
  const bR = { x: tR.x + length * sin, y: length * cos };
  const bM = { x: (bL.x + bR.x) / 2 - notch * sin, y: (bL.y + bR.y) / 2 - notch * cos };
  return `M ${tL.x.toFixed(2)} ${tL.y.toFixed(2)} L ${tR.x.toFixed(2)} ${tR.y.toFixed(2)} L ${bR.x.toFixed(2)} ${bR.y.toFixed(2)} L ${bM.x.toFixed(2)} ${bM.y.toFixed(2)} L ${bL.x.toFixed(2)} ${bL.y.toFixed(2)} Z`;
}

function drawTrackedText(
  page: PDFPage,
  text: string,
  cx: number,
  y: number,
  size: number,
  font: PDFFont,
  color: RGB,
  tracking = 0
) {
  if (!tracking) {
    const w = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: cx - w / 2, y, size, font, color });
    return w;
  }
  const chars = Array.from(text);
  const totalW =
    chars.reduce((acc, ch) => acc + font.widthOfTextAtSize(ch, size), 0) +
    Math.max(0, chars.length - 1) * tracking;
  let x = cx - totalW / 2;
  for (const ch of chars) {
    page.drawText(ch, { x, y, size, font, color });
    x += font.widthOfTextAtSize(ch, size) + tracking;
  }
  return totalW;
}

function addClickableLink(pdfDoc: PDFDocument, page: PDFPage, rect: [number, number, number, number], url: string) {
  const linkAnnot = pdfDoc.context.register(
    pdfDoc.context.obj({
      Type: "Annot",
      Subtype: "Link",
      Rect: rect,
      Border: [0, 0, 0],
      A: {
        Type: "Action",
        S: "URI",
        URI: PDFString.of(url),
      },
    })
  );
  const existing = page.node.lookup(PDFName.of("Annots"));
  if (existing && typeof (existing as any).push === "function") {
    (existing as any).push(linkAnnot);
  } else {
    page.node.set(PDFName.of("Annots"), pdfDoc.context.obj([linkAnnot]));
  }
}

/** Draw a crisp, infinitely sharp vector QR code on the PDF page. */
function drawVectorQrCode(
  page: PDFPage,
  url: string,
  x: number,
  y: number,
  size: number,
  fgColor: RGB,
  bgColor: RGB,
  borderColor: RGB
) {
  const qr = QRCode.create(url, { errorCorrectionLevel: "M" });
  const modules = qr.modules;
  const count = modules.size;
  const quietZone = 4;
  const totalUnits = count + quietZone * 2;
  const cell = size / totalUnits;

  // Crisp white backing with refined metallic-gold hairline frame
  page.drawRectangle({
    x,
    y,
    width: size,
    height: size,
    color: bgColor,
    borderColor,
    borderWidth: 0.9,
  });

  // Draw dark modules as sharp vector rectangles
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (modules.get(row, col)) {
        const mx = x + (col + quietZone) * cell;
        // Invert Y because PDF origin is bottom-left
        const my = y + size - (row + quietZone + 1) * cell;
        page.drawRectangle({
          x: mx,
          y: my,
          width: cell + 0.06, // tiny overlap avoids hairline gaps in PDF viewers
          height: cell + 0.06,
          color: fgColor,
        });
      }
    }
  }
}

/** Luxury corner ornament combining obsidian L-frame, crimson miter accent, and gold filigree. */
function drawCornerOrnament(
  page: PDFPage,
  x: number,
  y: number,
  sx: number,
  sy: number,
  cBlack: RGB,
  cRed: RGB,
  cGold: RGB,
  cGoldSoft: RGB
) {
  // Diagonal chamfered ribbon accent at outer corner
  const diagOuter = `M 0 0 L ${(sx * 34).toFixed(1)} 0 L ${(sx * 28).toFixed(1)} ${(sy * 6).toFixed(1)} L ${(sx * 6).toFixed(1)} ${(sy * 6).toFixed(1)} L ${(sx * 6).toFixed(1)} ${(sy * 28).toFixed(1)} L 0 ${(sy * 34).toFixed(1)} Z`;
  // Note: pdf-lib SVG path has +Y downward, so flip sy!
  const fsy = -sy;
  const cornerPath = `M 0 0 L ${(sx * 46).toFixed(1)} 0 L ${(sx * 38).toFixed(1)} ${(fsy * 6.5).toFixed(1)} L ${(sx * 6.5).toFixed(1)} ${(fsy * 6.5).toFixed(1)} L ${(sx * 6.5).toFixed(1)} ${(fsy * 38).toFixed(1)} L 0 ${(fsy * 46).toFixed(1)} Z`;
  void diagOuter;
  page.drawSvgPath(cornerPath, { x, y, color: cBlack });

  // Red diagonal corner wedge
  const redWedge = `M ${(sx * 10.5).toFixed(1)} ${(fsy * 10.5).toFixed(1)} L ${(sx * 24).toFixed(1)} ${(fsy * 10.5).toFixed(1)} L ${(sx * 10.5).toFixed(1)} ${(fsy * 24).toFixed(1)} Z`;
  page.drawSvgPath(redWedge, { x, y, color: cRed });

  // Gold L-flourish framing the red wedge
  page.drawLine({
    start: { x: x + sx * 10.5, y: y + sy * 29 },
    end: { x: x + sx * 56, y: y + sy * 10.5 },
    thickness: 0.7,
    color: cGoldSoft,
    opacity: 0,
  });
  page.drawLine({
    start: { x: x + sx * 10.5, y: y + sy * 28 },
    end: { x: x + sx * 28, y: y + sy * 10.5 },
    thickness: 1.0,
    color: cGold,
  });
  page.drawLine({
    start: { x: x + sx * 32, y: y + sy * 10.5 },
    end: { x: x + sx * 62, y: y + sy * 10.5 },
    thickness: 1.1,
    color: cGold,
  });
  page.drawLine({
    start: { x: x + sx * 10.5, y: y + sy * 32 },
    end: { x: x + sx * 10.5, y: y + sy * 62 },
    thickness: 1.1,
    color: cGold,
  });

  // Small crisp anchor diamonds on the ends of the gold arms
  drawDiamond(page, x + sx * 65, y + sy * 10.5, 2.3, cRed);
  // Remove tiny square node overlap inside corner ornament
  drawDiamond(page, x + sx * 10.5, y + sy * 65, 2.3, cRed);
}

export async function generateBeeNextCertificatePdf(
  params: CertificatePdfParams
): Promise<Uint8Array> {
  const { recipientName, certificateId, issuedAt, verificationBaseUrl } = params;

  const pdfDoc = await PDFDocument.create();
  pdfDoc.registerFontkit(fontkit);

  const cleanName = (recipientName || "Software Engineer").replace(/\s+/g, " ").trim();
  const baseUrl = resolveVerificationBaseUrl(verificationBaseUrl);
  const cleanCertId = certificateId.trim().replace(/^#+/, "").toUpperCase();
  const verificationUrl = `${baseUrl}/verify/${encodeURIComponent(cleanCertId)}`;

  pdfDoc.setTitle(`BeeNext Certificate of Achievement - ${cleanName}`);
  pdfDoc.setAuthor("BEENEXT");
  pdfDoc.setSubject(`Certificate ID #${certificateId}`);
  pdfDoc.setKeywords(["BEENEXT", "Certificate of Achievement", "Infinity DSA Sheet", certificateId]);
  pdfDoc.setCreator("BEENEXT Certification Engine");

  // A4 Landscape (842 × 595 pt)
  const page = pdfDoc.addPage([842, 595]);
  const { width, height } = page.getSize();
  const cx = width / 2;

  // Embedded crisp vector fonts
  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const timesRoman = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const timesBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const timesItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  // Subset-embed Great Vibes OFL cursive font for the founder-approved typographic signature
  let signatureFont: PDFFont = timesItalic;
  const sigBytes = loadSignatureFontBytes();
  if (sigBytes) {
    signatureFont = await pdfDoc.embedFont(sigBytes, { subset: true });
  }

  // Luxury Brand Palette: Pure White, Obsidian Black, Signature Red, Subtle Metallic Gold
  const cWhite = rgb(1, 1, 1);
  const cIvory = rgb(0.992, 0.988, 0.978);
  const cBlack = rgb(0.067, 0.071, 0.086); // #111216
  const cInkBlue = rgb(0.063, 0.125, 0.227); // #10203A refined signature ink
  const cSlate = rgb(0.2, 0.215, 0.255);
  const cMuted = rgb(0.41, 0.43, 0.475);
  const cRed = rgb(0.89, 0.141, 0.173); // #E3242B
  const cRedDark = rgb(0.65, 0.086, 0.11); // #A6161C
  const cGold = rgb(0.722, 0.576, 0.227); // #B8933A
  const cGoldDark = rgb(0.56, 0.435, 0.145);
  const cGoldSoft = rgb(0.851, 0.753, 0.471); // #D9C078
  const cGoldPale = rgb(0.94, 0.91, 0.82);

  // 1. Crisp White Canvas + Whisper-Light Ivory Inner Field
  page.drawRectangle({ x: 0, y: 0, width, height, color: cWhite });
  page.drawRectangle({ x: 38, y: 38, width: width - 76, height: height - 76, color: cIvory });

  // 2. Subtle Guilloché-Inspired Security Watermark (soft enough never to compete with citation)
  const wmY = 306;
  page.drawCircle({ x: cx, y: wmY, size: 174, borderColor: rgb(0.958, 0.95, 0.928), borderWidth: 0.85, opacity: 0.65 });
  page.drawCircle({ x: cx, y: wmY, size: 160, borderColor: rgb(0.966, 0.958, 0.94), borderWidth: 0.6, opacity: 0.6 });
  page.drawCircle({ x: cx, y: wmY, size: 146, borderColor: rgb(0.96, 0.952, 0.932), borderWidth: 0.9, opacity: 0.6 });
  // Delicate radial compass ticks on outer watermark ring
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI * 2) / 36;
    const r0 = i % 3 === 0 ? 150 : 154;
    const r1 = 160;
    page.drawLine({
      start: { x: cx + r0 * Math.cos(a), y: wmY + r0 * Math.sin(a) },
      end: { x: cx + r1 * Math.cos(a), y: wmY + r1 * Math.sin(a) },
      thickness: i % 3 === 0 ? 0.7 : 0.4,
      color: rgb(0.955, 0.946, 0.924),
      opacity: 0.55,
    });
  }
  drawTrackedText(page, "BEENEXT", cx, wmY - 18, 60, helveticaBold, rgb(0.958, 0.953, 0.942), 8);
  drawTrackedText(page, "HERO TO INFINITY", cx, wmY - 35, 9.5, helveticaBold, rgb(0.962, 0.956, 0.942), 4.0);

  // 3. Distinctive Decorative Border & Refined Corner Motifs
  // Clean inset metallic-gold continuous border (interrupted at corners by obsidian filigree)
  const fx = 24;
  const fy = 24;
  const fw = width - 48;
  const fh = height - 48;

  // Top & Bottom fine obsidian edge accents (between corner brackets)
  page.drawLine({ start: { x: fx + 68, y: fy + 2.5 }, end: { x: cx - 108, y: fy + 2.5 }, thickness: 1.5, color: cBlack });
  page.drawLine({ start: { x: cx + 108, y: fy + 2.5 }, end: { x: fx + fw - 68, y: fy + 2.5 }, thickness: 1.5, color: cBlack });
  page.drawLine({ start: { x: fx + 68, y: fy + fh - 2.5 }, end: { x: cx - 72, y: fy + fh - 2.5 }, thickness: 1.5, color: cBlack });
  page.drawLine({ start: { x: cx + 72, y: fy + fh - 2.5 }, end: { x: fx + fw - 68, y: fy + fh - 2.5 }, thickness: 1.5, color: cBlack });

  // Left & Right fine obsidian edge accents
  page.drawLine({ start: { x: fx + 2.5, y: fy + 68 }, end: { x: fx + 2.5, y: fy + fh - 68 }, thickness: 1.5, color: cBlack });
  page.drawLine({ start: { x: fx + fw - 2.5, y: fy + 68 }, end: { x: fx + fw - 2.5, y: fy + fh - 68 }, thickness: 1.5, color: cBlack });

  // Secondary champagne-gold inner border frame
  page.drawLine({ start: { x: fx + 10.5, y: fy + 68 }, end: { x: fx + 10.5, y: fy + fh - 68 }, thickness: 0.75, color: cGoldSoft });
  page.drawLine({ start: { x: fx + fw - 10.5, y: fy + 68 }, end: { x: fx + fw - 10.5, y: fy + fh - 68 }, thickness: 0.75, color: cGoldSoft });
  page.drawLine({ start: { x: fx + 68, y: fy + 10.5 }, end: { x: cx - 108, y: fy + 10.5 }, thickness: 0.75, color: cGoldSoft });
  page.drawLine({ start: { x: cx + 108, y: fy + 10.5 }, end: { x: fx + fw - 68, y: fy + 10.5 }, thickness: 0.75, color: cGoldSoft });
  page.drawLine({ start: { x: fx + 68, y: fy + fh - 10.5 }, end: { x: cx - 72, y: fy + fh - 10.5 }, thickness: 0.75, color: cGoldSoft });
  page.drawLine({ start: { x: cx + 72, y: fy + fh - 10.5 }, end: { x: fx + fw - 68, y: fy + fh - 10.5 }, thickness: 0.75, color: cGoldSoft });

  // Top & Bottom center ornamental gap medallions
  drawDiamond(page, cx - 64, fy + fh - 6.5, 2.2, cGold);
  drawDiamond(page, cx + 64, fy + fh - 6.5, 2.2, cGold);
  drawTrackedText(page, "OFFICIAL CREDENTIAL", cx, fy + fh - 9, 6.2, helveticaBold, cGoldDark, 1.8);

  drawDiamond(page, cx - 100, fy + 6.5, 2.2, cGold);
  drawDiamond(page, cx + 100, fy + 6.5, 2.2, cGold);
  drawTrackedText(page, "BEENEXT  \u2022  HERO TO INFINITY", cx, fy + 4, 6.0, helveticaBold, cMuted, 1.8);

  // Subtle side mid-point ruby accents
  drawDiamond(page, fx + 6.5, height / 2, 3.0, cRed);
  drawDiamond(page, fx + fw - 6.5, height / 2, 3.0, cRed);

  // Four refined corner brackets
  drawCornerOrnament(page, fx, fy, 1, 1, cBlack, cRed, cGold, cGoldSoft);
  drawCornerOrnament(page, fx + fw, fy, -1, 1, cBlack, cRed, cGold, cGoldSoft);
  drawCornerOrnament(page, fx, fy + fh, 1, -1, cBlack, cRed, cGold, cGoldSoft);
  drawCornerOrnament(page, fx + fw, fy + fh, -1, -1, cBlack, cRed, cGold, cGoldSoft);

  // 4. BeeNext Logo Header + "Hero to Infinity" Tagline
  const headerY = 507;
  const badgeSize = 26;
  const beeStr = "BEE";
  const nextStr = "NEXT";
  const wordSize = 23.5;
  const wBee = helveticaBold.widthOfTextAtSize(beeStr, wordSize);
  const wNext = helveticaBold.widthOfTextAtSize(nextStr, wordSize);
  const logoGap = 8;
  const fullHeaderW = badgeSize + logoGap + wBee + wNext;
  const headerX = cx - fullHeaderW / 2;

  // Corner node subtle fix — omit redundant offset square overlapping diagonal wedge
  // Rounded red brand square with crisp white `B>` vector mark
  page.drawRectangle({
    x: headerX,
    y: headerY - 4,
    width: badgeSize,
    height: badgeSize,
    color: cRed,
    borderColor: cGoldSoft,
    borderWidth: 0.75,
  });
  const markStr = "B>";
  const markW = helveticaBold.widthOfTextAtSize(markStr, 13.0);
  page.drawText(markStr, {
    x: headerX + (badgeSize - markW) / 2,
    y: headerY + 4.0,
    size: 13.0,
    font: helveticaBold,
    color: cWhite,
  });

  // Wordmark
  page.drawText(beeStr, {
    x: headerX + badgeSize + logoGap,
    y: headerY + 1,
    size: wordSize,
    font: helveticaBold,
    color: cBlack,
  });
  page.drawText(nextStr, {
    x: headerX + badgeSize + logoGap + wBee,
    y: headerY + 1,
    size: wordSize,
    font: helveticaBold,
    color: cRed,
  });

  // Tagline flanked by refined metallic-gold rules
  const tagY = headerY - 17;
  const tagW = drawTrackedText(page, "HERO TO INFINITY", cx, tagY, 7.6, helveticaBold, cGoldDark, 3.0);
  page.drawLine({
    start: { x: cx - tagW / 2 - 42, y: tagY + 2.6 },
    end: { x: cx - tagW / 2 - 10, y: tagY + 2.6 },
    thickness: 0.7,
    color: cGoldSoft,
  });
  page.drawLine({
    start: { x: cx + tagW / 2 + 10, y: tagY + 2.6 },
    end: { x: cx + tagW / 2 + 42, y: tagY + 2.6 },
    thickness: 0.7,
    color: cGoldSoft,
  });

  // 5. Main Heading: "Certificate of Achievement"
  const kickerY = 456;
  drawTrackedText(page, "HONORARY DIGITAL CREDENTIAL", cx, kickerY, 7.6, helveticaBold, cMuted, 2.2);

  const titleText = "Certificate of Achievement";
  const titleSize = 37;
  const titleW = timesBold.widthOfTextAtSize(titleText, titleSize);
  const titleY = 414;
  page.drawText(titleText, {
    x: cx - titleW / 2,
    y: titleY,
    size: titleSize,
    font: timesBold,
    color: cBlack,
  });

  // Refined flanking gold + ruby accent lines beneath heading
  const hRuleHalf = 195;
  page.drawLine({ start: { x: cx - hRuleHalf, y: titleY - 10 }, end: { x: cx - 10, y: titleY - 10 }, thickness: 0.9, color: cGold });
  page.drawLine({ start: { x: cx + 10, y: titleY - 10 }, end: { x: cx + hRuleHalf, y: titleY - 10 }, thickness: 0.9, color: cGold });
  drawDiamond(page, cx, titleY - 10, 3.5, cRed);
  drawDiamond(page, cx - hRuleHalf - 5, titleY - 10, 2.0, cGold);
  drawDiamond(page, cx + hRuleHalf + 5, titleY - 10, 2.0, cGold);

  // 6. Presentation Lead-In & Recipient Name (Main Visual Focus)
  drawTrackedText(page, "THIS IS PROUDLY PRESENTED TO", cx, 376, 8.8, helveticaBold, cMuted, 2.0);

  let nameSize = 46;
  const maxNameW = 630;
  let nameW = timesBold.widthOfTextAtSize(cleanName, nameSize);
  if (nameW > maxNameW) {
    nameSize = Math.max(22, (maxNameW / nameW) * nameSize);
    nameW = timesBold.widthOfTextAtSize(cleanName, nameSize);
  }
  const nameY = 324;
  page.drawText(cleanName, {
    x: cx - nameW / 2,
    y: nameY,
    size: nameSize,
    font: timesBold,
    color: cBlack,
  });

  // Double flourish rule beneath recipient name
  const underHalf = Math.min(Math.max(nameW * 0.62, 165), 315);
  page.drawLine({
    start: { x: cx - underHalf, y: nameY - 12 },
    end: { x: cx + underHalf, y: nameY - 12 },
    thickness: 1.2,
    color: cBlack,
  });
  page.drawLine({
    start: { x: cx - underHalf * 0.72, y: nameY - 15.5 },
    end: { x: cx + underHalf * 0.72, y: nameY - 15.5 },
    thickness: 0.7,
    color: cGold,
  });

  // 7. Achievement Citation
  const line1 =
    "For successfully completing at least 85% of the BeeNext Infinity DSA Sheet, demonstrating";
  const line2 =
    "strong command of Data Structures & Algorithms and dedication to problem-solving excellence.";
  const citeSize = 12.6;
  const l1W = timesRoman.widthOfTextAtSize(line1, citeSize);
  const l2W = timesRoman.widthOfTextAtSize(line2, citeSize);

  page.drawText(line1, { x: cx - l1W / 2, y: 279, size: citeSize, font: timesRoman, color: cSlate });
  page.drawText(line2, { x: cx - l2W / 2, y: 260, size: citeSize, font: timesRoman, color: cSlate });

  // Subtle milestone ribbon pill
  const pillW = 290;
  const pillH = 20;
  const pillY = 224;
  page.drawRectangle({
    x: cx - pillW / 2,
    y: pillY,
    width: pillW,
    height: pillH,
    color: cGoldPale,
    borderColor: cGoldSoft,
    borderWidth: 0.75,
  });
  drawTrackedText(
    page,
    "85%+ INFINITY DSA SHEET  \u2022  VERIFIED ACHIEVEMENT",
    cx,
    pillY + 7.2,
    6.9,
    helveticaBold,
    cBlack,
    1.1
  );

  // 8. Footer — 3 Balanced Prestige Zones (Verification + QR | Achievement Seal | Founder Signature)
  const footerBaseY = 66;

  // --- LEFT ZONE: Scannable Vector QR Code + Verification Details ---
  const qrSize = 68;
  const qrX = 64;
  const qrY = footerBaseY + 12;
  drawVectorQrCode(page, verificationUrl, qrX, qrY, qrSize, cBlack, cWhite, cGold);
  addClickableLink(pdfDoc, page, [qrX, qrY, qrX + qrSize, qrY + qrSize], verificationUrl);

  const metaX = qrX + qrSize + 13;
  const issueDateStr = issuedAt.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  page.drawText("CERTIFICATE ID", {
    x: metaX,
    y: qrY + 57,
    size: 6.4,
    font: helveticaBold,
    color: cMuted,
  });
  page.drawText(`#${certificateId}`, {
    x: metaX,
    y: qrY + 45.5,
    size: 9.0,
    font: helveticaBold,
    color: cRed,
  });

  page.drawText("DATE OF ISSUE", {
    x: metaX,
    y: qrY + 31,
    size: 6.4,
    font: helveticaBold,
    color: cMuted,
  });
  page.drawText(issueDateStr, {
    x: metaX,
    y: qrY + 19.5,
    size: 8.8,
    font: helveticaBold,
    color: cBlack,
  });

  page.drawText("SCAN TO VERIFY", {
    x: metaX,
    y: qrY + 6.5,
    size: 6.1,
    font: helveticaBold,
    color: cGoldDark,
  });
  const displayDomain = verificationUrl.replace(/^https?:\/\//, "");
  const domSize = displayDomain.length > 36 ? 5.8 : 6.4;
  const domW = helvetica.widthOfTextAtSize(displayDomain, domSize);
  page.drawText(displayDomain, {
    x: metaX,
    y: qrY - 2.5,
    size: domSize,
    font: helvetica,
    color: cSlate,
  });
  addClickableLink(pdfDoc, page, [metaX, qrY - 5, metaX + domW, qrY + 8], verificationUrl);

  // --- CENTER ZONE: Premium BeeNext Branded Achievement Seal ---
  const sealX = cx;
  const sealY = 128;

  // Twin tapered crimson ribbons with metallic-gold edge trim
  page.drawSvgPath(createRibbonPath(-20, 18, 56, 12), { x: sealX - 10, y: sealY + 6, color: cRedDark });
  page.drawSvgPath(createRibbonPath(20, 18, 56, 12), { x: sealX + 10, y: sealY + 6, color: cRed });
  // Gold center accent stripes along ribbons
  page.drawSvgPath(createRibbonPath(-20, 3.2, 50, 4), { x: sealX - 10, y: sealY + 6, color: cGoldSoft });
  page.drawSvgPath(createRibbonPath(20, 3.2, 50, 4), { x: sealX + 10, y: sealY + 6, color: cGoldSoft });

  // Outer scalloped metallic-gold rosette
  page.drawSvgPath(createRosettePath(46, 39.5, 32), { x: sealX, y: sealY, color: cGold });
  // Middle obsidian separation ring
  page.drawCircle({ x: sealX, y: sealY, size: 36, color: cBlack, borderColor: cGoldSoft, borderWidth: 0.9 });
  // Inner crimson medallion
  page.drawCircle({ x: sealX, y: sealY, size: 32, color: cRedDark, borderColor: cGoldSoft, borderWidth: 0.8 });
  // Delicate dotted embossed ring
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI * 2) / 24;
    page.drawCircle({
      x: sealX + 27.5 * Math.cos(a),
      y: sealY + 27.5 * Math.sin(a),
      size: 0.65,
      color: cGoldSoft,
    });
  }

  // Seal interior crest
  drawStar(page, sealX, sealY + 14.5, 6.2, 2.7, cGoldSoft);
  drawTrackedText(page, "BEENEXT", sealX, sealY + 2.5, 7.6, helveticaBold, cWhite, 1.0);
  page.drawLine({
    start: { x: sealX - 16, y: sealY - 1.5 },
    end: { x: sealX + 16, y: sealY - 1.5 },
    thickness: 0.55,
    color: cGoldSoft,
  });
  drawTrackedText(page, "EXCELLENCE", sealX, sealY - 9.5, 4.9, helveticaBold, cGoldPale, 0.9);
  drawStar(page, sealX - 8, sealY - 17, 2.5, 1.1, cGoldSoft);
  drawStar(page, sealX, sealY - 17, 3.2, 1.4, cWhite);
  drawStar(page, sealX + 8, sealY - 17, 2.5, 1.1, cGoldSoft);

  // --- RIGHT ZONE: Founder Stylised Typographic Signature ---
  const sigRightX = width - 64;
  const sigLineW = 198;
  const sigStartX = sigRightX - sigLineW;
  const sigCenterX = sigStartX + sigLineW / 2;
  const sigLineY = 114;

  // Flowing handwritten-style typographic signature (founder-approved)
  const sigText = "Sk Arif Ahmed";
  const sigFontSize = sigBytes ? 31 : 21;
  const sigTextW = signatureFont.widthOfTextAtSize(sigText, sigFontSize);
  page.drawText(sigText, {
    x: sigCenterX - sigTextW / 2,
    y: sigLineY + 11,
    size: sigFontSize,
    font: signatureFont,
    color: cInkBlue,
  });

  // Signature baseline with gold end caps
  page.drawLine({
    start: { x: sigStartX, y: sigLineY },
    end: { x: sigRightX, y: sigLineY },
    thickness: 0.95,
    color: cBlack,
  });
  drawDiamond(page, sigStartX, sigLineY, 1.8, cGold);
  drawDiamond(page, sigRightX, sigLineY, 1.8, cGold);

  // Signatory block centered beneath signature line
  const f1 = "Sk Arif Ahmed";
  const f1W = helveticaBold.widthOfTextAtSize(f1, 10.2);
  page.drawText(f1, {
    x: sigCenterX - f1W / 2,
    y: sigLineY - 14.5,
    size: 10.2,
    font: helveticaBold,
    color: cBlack,
  });

  const f2 = "Founder, BEENEXT";
  const f2W = helveticaBold.widthOfTextAtSize(f2, 8.1);
  page.drawText(f2, {
    x: sigCenterX - f2W / 2,
    y: sigLineY - 26,
    size: 8.1,
    font: helveticaBold,
    color: cRed,
  });

  const f3 = "Authorised Signatory";
  const f3W = helvetica.widthOfTextAtSize(f3, 7.3);
  page.drawText(f3, {
    x: sigCenterX - f3W / 2,
    y: sigLineY - 36.5,
    size: 7.3,
    font: helvetica,
    color: cMuted,
  });

  return pdfDoc.save();
}
