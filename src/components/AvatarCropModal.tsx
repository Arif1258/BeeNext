"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { X, ZoomIn, ZoomOut, RotateCcw, Upload, Loader2, AlertCircle } from "lucide-react";
import { AVATAR_OUTPUT_SIZE } from "@/lib/avatar";

interface AvatarCropModalProps {
  file: File;
  onClose: () => void;
  onUploaded: (avatarUrl: string) => void;
}

const PREVIEW_SIZE = 240;

export default function AvatarCropModal({
  file,
  onClose,
  onUploaded,
}: AvatarCropModalProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [estimatedKb, setEstimatedKb] = useState<number | null>(null);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragStartRef = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setImageUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !uploading) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, uploading]);

  // Base cover scale so the shorter edge always fills the square crop box
  const getBaseScale = useCallback(() => {
    if (!naturalSize) return 1;
    return Math.max(PREVIEW_SIZE / naturalSize.w, PREVIEW_SIZE / naturalSize.h);
  }, [naturalSize]);

  const clampOffset = useCallback(
    (x: number, y: number, targetZoom: number) => {
      if (!naturalSize) return { x: 0, y: 0 };
      const scale = getBaseScale() * targetZoom;
      const drawW = naturalSize.w * scale;
      const drawH = naturalSize.h * scale;
      const maxX = Math.max(0, (drawW - PREVIEW_SIZE) / 2);
      const maxY = Math.max(0, (drawH - PREVIEW_SIZE) / 2);
      return {
        x: Math.max(-maxX, Math.min(maxX, x)),
        y: Math.max(-maxY, Math.min(maxY, y)),
      };
    },
    [naturalSize, getBaseScale]
  );

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const el = e.currentTarget;
    if (!el.naturalWidth || !el.naturalHeight) {
      setError("Could not read image dimensions.");
      return;
    }
    setNaturalSize({ w: el.naturalWidth, h: el.naturalHeight });
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setError(null);
  };

  const handleZoomChange = (nextZoom: number) => {
    const clampedZoom = Math.max(1, Math.min(3, nextZoom));
    setZoom(clampedZoom);
    setOffset((prev) => clampOffset(prev.x, prev.y, clampedZoom));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!naturalSize || uploading) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = { px: e.clientX, py: e.clientY, ox: offset.x, oy: offset.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.px;
    const dy = e.clientY - dragStartRef.current.py;
    setOffset(clampOffset(dragStartRef.current.ox + dx, dragStartRef.current.oy + dy, zoom));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const renderCroppedBlob = useCallback(async (): Promise<Blob> => {
    const img = imgRef.current;
    if (!img || !naturalSize) {
      throw new Error("Image is still loading.");
    }

    const canvas = document.createElement("canvas");
    canvas.width = AVATAR_OUTPUT_SIZE;
    canvas.height = AVATAR_OUTPUT_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas is not supported in this browser.");
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const ratio = AVATAR_OUTPUT_SIZE / PREVIEW_SIZE;
    const drawScale = getBaseScale() * zoom * ratio;
    const drawW = naturalSize.w * drawScale;
    const drawH = naturalSize.h * drawScale;
    const centerX = AVATAR_OUTPUT_SIZE / 2 + offset.x * ratio;
    const centerY = AVATAR_OUTPUT_SIZE / 2 + offset.y * ratio;

    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, AVATAR_OUTPUT_SIZE, AVATAR_OUTPUT_SIZE);
    ctx.drawImage(img, centerX - drawW / 2, centerY - drawH / 2, drawW, drawH);

    const toBlobWithType = (type: string, quality: number) =>
      new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

    // Prefer compressed WebP, falling back to JPEG if unsupported
    let blob = await toBlobWithType("image/webp", 0.85);
    if (!blob || blob.type !== "image/webp") {
      blob = await toBlobWithType("image/jpeg", 0.86);
    }
    if (!blob) {
      throw new Error("Failed to compress cropped image.");
    }
    return blob;
  }, [naturalSize, getBaseScale, zoom, offset]);

  // Estimate compressed size softly whenever crop settles
  useEffect(() => {
    if (!naturalSize) return;
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const blob = await renderCroppedBlob();
        if (active) setEstimatedKb(Math.max(1, Math.round(blob.size / 1024)));
      } catch {
        // ignore preview estimate error
      }
    }, 180);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [naturalSize, zoom, offset, renderCroppedBlob]);

  const handleSave = async () => {
    if (uploading || !naturalSize) return;
    setUploading(true);
    setError(null);
    try {
      const blob = await renderCroppedBlob();
      const ext = blob.type === "image/webp" ? "webp" : "jpg";
      const croppedFile = new File([blob], `avatar.${ext}`, { type: blob.type });

      const formData = new FormData();
      formData.append("avatar", croppedFile);

      const res = await fetch("/api/user/avatar", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to upload profile photo.");
      }
      if (!data.avatar) {
        throw new Error("Upload succeeded but no avatar URL was returned.");
      }
      onUploaded(data.avatar);
    } catch (err: any) {
      setError(err?.message || "Could not upload profile photo.");
    } finally {
      setUploading(false);
    }
  };

  const baseScale = getBaseScale();
  const displayW = naturalSize ? naturalSize.w * baseScale * zoom : PREVIEW_SIZE;
  const displayH = naturalSize ? naturalSize.h * baseScale * zoom : PREVIEW_SIZE;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="avatar-crop-title"
      data-testid="avatar-crop-modal"
      onClick={() => {
        if (!uploading) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-2xl border border-brand-border bg-brand-card p-5 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <div>
            <h2 id="avatar-crop-title" className="text-base font-bold text-white">
              Crop Profile Photo
            </h2>
            <p className="text-[11px] font-mono text-neutral-400">
              Drag to reposition &bull; Resized to {AVATAR_OUTPUT_SIZE}&times;{AVATAR_OUTPUT_SIZE}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={uploading}
            aria-label="Close crop dialog"
            className="rounded-lg p-1 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Circular Crop Viewport */}
        <div className="flex flex-col items-center gap-3">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
            className={`relative overflow-hidden rounded-full border-2 border-brand-red/70 bg-brand-black touch-none select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={imgRef}
                src={imageUrl}
                alt="Crop preview"
                onLoad={handleImageLoad}
                onError={() => setError("Unable to load the selected image file.")}
                draggable={false}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: `${displayW}px`,
                  height: `${displayH}px`,
                  maxWidth: "none",
                  transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                  pointerEvents: "none",
                }}
              />
            )}
          </div>

          {/* Zoom Controls */}
          <div className="w-full flex items-center gap-2.5 px-1">
            <button
              type="button"
              onClick={() => handleZoomChange(zoom - 0.15)}
              disabled={zoom <= 1 || uploading}
              aria-label="Zoom out"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-brand-border bg-brand-black text-neutral-300 hover:text-white disabled:opacity-40"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
              aria-label="Zoom level"
              className="flex-1 accent-[#E52532] cursor-pointer"
            />
            <button
              type="button"
              onClick={() => handleZoomChange(zoom + 0.15)}
              disabled={zoom >= 3 || uploading}
              aria-label="Zoom in"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-brand-border bg-brand-black text-neutral-300 hover:text-white disabled:opacity-40"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setOffset({ x: 0, y: 0 });
              }}
              disabled={uploading}
              title="Reset crop"
              aria-label="Reset crop"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-brand-border bg-brand-black text-neutral-300 hover:text-white disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="text-[11px] font-mono text-neutral-500">
            Zoom: {zoom.toFixed(2)}x
            {estimatedKb !== null ? ` • Compressed output ~${estimatedKb} KB` : ""}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-brand-red/40 bg-brand-red/10 p-2.5 text-xs text-red-200"
          >
            <AlertCircle className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            disabled={uploading}
            className="px-3.5 py-2 rounded-xl border border-brand-border bg-brand-black text-xs font-mono text-neutral-300 hover:text-white transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={uploading || !naturalSize}
            data-testid="save-cropped-avatar-btn"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-colors disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Upload className="h-3.5 w-3.5" />
                <span>Save Photo</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
