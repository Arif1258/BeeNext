import { AVATAR_MAX_BYTES, AVATAR_MAX_DIMENSION, AvatarMimeType } from "@/lib/avatar";

export interface ValidatedImageInfo {
  mimeType: AvatarMimeType;
  ext: "jpg" | "png" | "webp";
  width: number;
  height: number;
}

function parsePngDimensions(buf: Buffer): { width: number; height: number } | null {
  // PNG header (8) + length (4) + "IHDR" (4) + width (4) + height (4)
  if (buf.length < 24) return null;
  if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height };
}

function parseJpegDimensions(buf: Buffer): { width: number; height: number } | null {
  let offset = 2; // skip FF D8
  while (offset + 4 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1];
    offset += 2;
    // Standalone markers without length
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      continue;
    }
    if (marker === 0xda) {
      // Start of scan — dimensions should have appeared before SOS
      break;
    }
    if (offset + 2 > buf.length) break;
    const segmentLength = buf.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buf.length) break;

    // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof && offset + 7 <= buf.length) {
      const height = buf.readUInt16BE(offset + 3);
      const width = buf.readUInt16BE(offset + 5);
      return { width, height };
    }
    offset += segmentLength;
  }
  return null;
}

function parseWebpDimensions(buf: Buffer): { width: number; height: number } | null {
  // RIFF (4) + size (4) + WEBP (4) + chunkFourCC (4) + chunkSize (4)
  if (buf.length < 30) return null;
  const chunkType = buf.toString("ascii", 12, 16);

  if (chunkType === "VP8X") {
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height };
  }

  if (chunkType === "VP8L" && buf.length >= 25) {
    // 1-byte signature 0x2f at offset 20, then 14-bit width-1, 14-bit height-1
    if (buf[20] !== 0x2f) return null;
    const b0 = buf[21];
    const b1 = buf[22];
    const b2 = buf[23];
    const b3 = buf[24];
    const width = 1 + (((b1 & 0x3f) << 8) | b0);
    const height = 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
    return { width, height };
  }

  if (chunkType === "VP8 " && buf.length >= 30) {
    // Check frame tag start code 0x9d 0x01 0x2a at offset 23
    if (buf[23] !== 0x9d || buf[24] !== 0x01 || buf[25] !== 0x2a) return null;
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }

  return null;
}

/**
 * Strictly validates an uploaded image buffer by checking binary magic bytes,
 * container structure, file size, and pixel dimensions (defends against spoofed
 * MIME types, SVG/HTML uploads, corrupt files, and decompression bombs).
 */
export function validateUploadedImageBuffer(
  buf: Buffer
): { ok: true; data: ValidatedImageInfo } | { ok: false; error: string; status: number } {
  if (!buf || buf.length === 0) {
    return { ok: false, error: "Image file is empty.", status: 400 };
  }
  if (buf.length > AVATAR_MAX_BYTES) {
    return { ok: false, error: "Image exceeds the 5 MB maximum upload size.", status: 413 };
  }

  let mimeType: AvatarMimeType | null = null;
  let ext: "jpg" | "png" | "webp" | null = null;
  let dims: { width: number; height: number } | null = null;

  // JPEG magic: FF D8 FF
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    mimeType = "image/jpeg";
    ext = "jpg";
    dims = parseJpegDimensions(buf);
  }
  // PNG magic: 89 50 4E 47 0D 0A 1A 0A
  else if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    mimeType = "image/png";
    ext = "png";
    dims = parsePngDimensions(buf);
  }
  // WebP magic: "RIFF" .... "WEBP"
  else if (
    buf.length >= 12 &&
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    mimeType = "image/webp";
    ext = "webp";
    dims = parseWebpDimensions(buf);
  }

  if (!mimeType || !ext) {
    return {
      ok: false,
      error: "Invalid image format. Only JPG, JPEG, PNG, and WebP images are supported.",
      status: 400,
    };
  }

  if (!dims || dims.width <= 0 || dims.height <= 0) {
    return {
      ok: false,
      error: "The uploaded file appears to be corrupted or unreadable as an image.",
      status: 400,
    };
  }

  if (dims.width > AVATAR_MAX_DIMENSION || dims.height > AVATAR_MAX_DIMENSION) {
    return {
      ok: false,
      error: `Image dimensions cannot exceed ${AVATAR_MAX_DIMENSION}×${AVATAR_MAX_DIMENSION} pixels.`,
      status: 400,
    };
  }

  return {
    ok: true,
    data: { mimeType, ext, width: dims.width, height: dims.height },
  };
}
