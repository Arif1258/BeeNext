"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Loader2,
  AlertCircle,
  Lock,
  BookOpen,
  ShieldCheck,
  Maximize2,
  Minimize2,
  X,
  Laptop,
} from "lucide-react";

const MOBILE_PDF_NOTICE_SESSION_KEY = "beenext_mobile_pdf_notice_shown";
const MOBILE_PDF_NOTICE_DURATION_MS = 5000;

type FitMode = "page" | "width" | "custom";

interface ProtectedPdfViewerProps {
  file: string;
  title: string;
  userEmail?: string;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onClose?: () => void;
}

const ZOOM_STEP = 0.05;
const MIN_SCALE = 0.25;
const MAX_SCALE = 3.0;

export default function ProtectedPdfViewer({
  file,
  title,
  userEmail,
  isFullscreen = false,
  onToggleFullscreen,
  onClose,
}: ProtectedPdfViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageInput, setPageInput] = useState<string>("1");
  const [scale, setScale] = useState<number>(1.0);
  const [fitMode, setFitMode] = useState<FitMode>("page");
  const [loading, setLoading] = useState<boolean>(true);
  const [rendering, setRendering] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showMobileNotice, setShowMobileNotice] = useState<boolean>(false);
  const mobileNoticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<any>(null);
  const renderTaskRef = useRef<any>(null);
  const basePageSizeRef = useRef<{ width: number; height: number }>({
    width: 1280,
    height: 720,
  });

  // Compute scale that maximizes viewport utilization without overflow
  const computeFitScale = useCallback(
    (mode: "page" | "width", pageW: number, pageH: number): number | null => {
      const el = containerRef.current;
      if (!el || pageW <= 0 || pageH <= 0) return null;

      const availW = el.clientWidth - 16;
      const availH = el.clientHeight - 16;
      if (availW <= 0 || availH <= 0) return null;

      const raw =
        mode === "width"
          ? availW / pageW
          : Math.min(availW / pageW, availH / pageH);

      const clamped = Math.max(MIN_SCALE, Math.min(raw, MAX_SCALE));
      return Math.round(clamped * 1000) / 1000;
    },
    []
  );

  // 1. Prevent Browser Printing / Save Shortcuts & Enable Arrow Page Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === "p" || e.key === "s" || e.key === "u")) {
        e.preventDefault();
        return;
      }

      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === "input" || activeTag === "textarea") return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        setCurrentPage((prev) => {
          const next = numPages > 0 ? Math.min(prev + 1, numPages) : prev;
          if (next !== prev) setPageInput(String(next));
          return next;
        });
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        setCurrentPage((prev) => {
          const next = Math.max(prev - 1, 1);
          if (next !== prev) setPageInput(String(next));
          return next;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [numPages]);

  // 1b. Show a compact, non-blocking recommendation once per browser session on mobile devices
  useEffect(() => {
    if (loading || errorMessage) return;

    const isMobileViewport =
      window.matchMedia("(max-width: 767px)").matches ||
      (window.matchMedia("(pointer: coarse)").matches &&
        Math.min(window.innerWidth, window.innerHeight) < 768);

    if (!isMobileViewport) return;

    try {
      if (window.sessionStorage.getItem(MOBILE_PDF_NOTICE_SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(MOBILE_PDF_NOTICE_SESSION_KEY, "1");
    } catch {
      // ignore storage errors in restricted browsing modes
    }

    setShowMobileNotice(true);
    mobileNoticeTimerRef.current = setTimeout(() => {
      setShowMobileNotice(false);
    }, MOBILE_PDF_NOTICE_DURATION_MS);

    return () => {
      if (mobileNoticeTimerRef.current) {
        clearTimeout(mobileNoticeTimerRef.current);
        mobileNoticeTimerRef.current = null;
      }
    };
  }, [loading, errorMessage]);

  const dismissMobileNotice = () => {
    if (mobileNoticeTimerRef.current) {
      clearTimeout(mobileNoticeTimerRef.current);
      mobileNoticeTimerRef.current = null;
    }
    setShowMobileNotice(false);
  };

  // 2. Fetch PDF Binary & Initialize PDF.js Document
  useEffect(() => {
    let isCancelled = false;

    async function loadPdf() {
      try {
        setLoading(true);
        setErrorMessage(null);
        setCurrentPage(1);
        setPageInput("1");
        setFitMode("page");

        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";

        const streamUrl = `/api/notes/stream?file=${encodeURIComponent(file)}`;
        const res = await fetch(streamUrl, {
          credentials: "include",
          headers: { Accept: "application/pdf" },
        });

        if (!res.ok) {
          if (res.status === 401) {
            throw new Error("Please log in to your BEENEXT> account to access premium notes.");
          }
          if (res.status === 403) {
            throw new Error("Active BEENEXT> Plus membership is required to access this note guide.");
          }
          if (res.status === 404) {
            throw new Error("This note guide is currently being prepared and will be available soon.");
          }
          throw new Error("Failed to load note document. Please try again later.");
        }

        const arrayBuffer = await res.arrayBuffer();
        if (isCancelled) return;

        const loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(arrayBuffer),
          cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/",
          cMapPacked: true,
        });

        const pdfDoc = await loadingTask.promise;
        if (isCancelled) return;

        // Pre-compute optimal default whole-page fit before first paint
        const firstPage = await pdfDoc.getPage(1);
        if (isCancelled) return;
        const firstViewport = firstPage.getViewport({ scale: 1.0 });
        basePageSizeRef.current = {
          width: firstViewport.width,
          height: firstViewport.height,
        };
        const initialFit = computeFitScale(
          "page",
          firstViewport.width,
          firstViewport.height
        );
        if (initialFit !== null) {
          setScale(initialFit);
        }

        pdfDocRef.current = pdfDoc;
        setNumPages(pdfDoc.numPages);
        setLoading(false);
      } catch (err: any) {
        if (!isCancelled) {
          console.error("PDF loading error:", err);
          setErrorMessage(err.message || "Unable to load PDF document.");
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      isCancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore cancel error
        }
      }
      if (pdfDocRef.current) {
        try {
          pdfDocRef.current.destroy();
        } catch {
          // ignore destroy error
        }
      }
    };
  }, [file, computeFitScale]);

  // 3. Re-fit cleanly when viewport resizes or fullscreen toggles (while in auto-fit mode)
  useEffect(() => {
    const el = containerRef.current;
    if (!el || fitMode === "custom") return;

    const updateFit = () => {
      const { width, height } = basePageSizeRef.current;
      const next = computeFitScale(fitMode, width, height);
      if (next !== null) {
        setScale((prev) => (Math.abs(prev - next) > 0.004 ? next : prev));
      }
    };

    updateFit();
    const observer = new ResizeObserver(updateFit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [fitMode, isFullscreen, loading, computeFitScale]);

  // 4. Render Current Page on HTML5 Canvas (One page at a time)
  const renderCurrentPage = useCallback(async () => {
    if (!pdfDocRef.current || !canvasRef.current || currentPage < 1) return;

    try {
      setRendering(true);

      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore cancel error
        }
      }

      const page = await pdfDocRef.current.getPage(currentPage);
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const unscaledViewport = page.getViewport({ scale: 1.0 });
      basePageSizeRef.current = {
        width: unscaledViewport.width,
        height: unscaledViewport.height,
      };

      // If page aspect ratio differs from previous page while in auto-fit mode, adjust scale first
      let effectiveScale = scale;
      if (fitMode !== "custom") {
        const fitted = computeFitScale(
          fitMode,
          unscaledViewport.width,
          unscaledViewport.height
        );
        if (fitted !== null && Math.abs(fitted - scale) > 0.008) {
          effectiveScale = fitted;
          setScale(fitted);
        }
      }

      const pixelRatio = window.devicePixelRatio || 1;
      const viewport = page.getViewport({ scale: effectiveScale * pixelRatio });

      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.style.width = `${Math.floor(viewport.width / pixelRatio)}px`;
      canvas.style.height = `${Math.floor(viewport.height / pixelRatio)}px`;

      const renderTask = page.render({
        canvasContext: ctx,
        viewport,
      });
      renderTaskRef.current = renderTask;

      await renderTask.promise;
      setRendering(false);
    } catch (err: any) {
      if (err?.name !== "RenderingCancelledException") {
        console.error("Page render error:", err);
      }
      setRendering(false);
    }
  }, [currentPage, scale, fitMode, computeFitScale]);

  useEffect(() => {
    if (!loading && pdfDocRef.current) {
      renderCurrentPage();
    }
  }, [loading, currentPage, scale, renderCurrentPage]);

  // 5. Navigation Handlers
  const handlePrevPage = () => {
    if (currentPage > 1) {
      const prev = currentPage - 1;
      setCurrentPage(prev);
      setPageInput(String(prev));
    }
  };

  const handleNextPage = () => {
    if (currentPage < numPages) {
      const next = currentPage + 1;
      setCurrentPage(next);
      setPageInput(String(next));
    }
  };

  const commitPageInput = () => {
    const pageNum = parseInt(pageInput, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= numPages) {
      setCurrentPage(pageNum);
    } else {
      setPageInput(String(currentPage));
    }
  };

  // 6. Zoom (strict 5% increments) & Fit Handlers
  const handleZoomIn = () => {
    setFitMode("custom");
    setScale((prev) =>
      Math.min(Math.round((prev + ZOOM_STEP) * 100) / 100, MAX_SCALE)
    );
  };

  const handleZoomOut = () => {
    setFitMode("custom");
    setScale((prev) =>
      Math.max(Math.round((prev - ZOOM_STEP) * 100) / 100, MIN_SCALE)
    );
  };

  const handleFitWidth = () => {
    setFitMode("width");
    const next = computeFitScale(
      "width",
      basePageSizeRef.current.width,
      basePageSizeRef.current.height
    );
    if (next !== null) setScale(next);
  };

  const handleFitPage = () => {
    setFitMode("page");
    const next = computeFitScale(
      "page",
      basePageSizeRef.current.width,
      basePageSizeRef.current.height
    );
    if (next !== null) setScale(next);
  };

  return (
    <div
      className="flex flex-col w-full h-full bg-neutral-950 text-white select-none relative"
      onContextMenu={(e) => e.preventDefault()}
      style={{ userSelect: "none", WebkitUserSelect: "none" }}
    >
      <style>{`
        @media print {
          body {
            display: none !important;
          }
        }
      `}</style>

      {/* Unified Compact Single Toolbar (~40-44px on desktop, responsive wrapping on mobile) */}
      <div className="min-h-[42px] lg:h-[42px] px-2 sm:px-3 py-1 lg:py-0 bg-neutral-900 border-b border-neutral-800 flex flex-wrap lg:flex-nowrap items-center justify-between gap-1.5 sm:gap-2 text-xs shrink-0 z-20">
        {/* Left: PDF Title + Protected Content Indicator */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 lg:flex-1">
          <BookOpen className="h-3.5 w-3.5 text-brand-red shrink-0" />
          <h3
            className="text-xs sm:text-[13px] font-semibold text-white truncate max-w-[140px] sm:max-w-[210px] lg:max-w-[240px]"
            title={title}
          >
            {title}
          </h3>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-neutral-300 bg-neutral-800/90 border border-neutral-700/70 px-1.5 py-0.5 rounded shrink-0">
            <ShieldCheck className="h-2.5 w-2.5 text-brand-red" />
            <span>Protected</span>
          </span>
          {rendering && (
            <Loader2
              className="h-3 w-3 animate-spin text-brand-red shrink-0"
              aria-label="Rendering page"
            />
          )}
        </div>

        {/* Center: Page Navigation + 5% Zoom Controls + Fit Width / Fit Page */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0 order-3 lg:order-2 w-full lg:w-auto justify-center pt-1 pb-0.5 lg:py-0 border-t border-neutral-800/80 lg:border-t-0">
          <button
            type="button"
            onClick={handlePrevPage}
            disabled={currentPage <= 1 || loading}
            className="p-1 rounded-md border border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            title="Previous Page (Left Arrow)"
            aria-label="Previous Page"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-1 font-mono text-neutral-300 text-[10px] sm:text-[11px] whitespace-nowrap shrink-0">
            <input
              type="text"
              inputMode="numeric"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitPageInput();
              }}
              onBlur={commitPageInput}
              disabled={loading || numPages === 0}
              className="w-7 sm:w-9 text-center py-0.5 rounded bg-neutral-950 border border-neutral-700 text-white font-mono text-[10px] sm:text-[11px] focus:outline-none focus:border-brand-red disabled:opacity-50"
              title="Enter page number and press Enter"
              aria-label="Current Page Number"
            />
            <span className="text-neutral-400 tabular-nums whitespace-nowrap">/ {numPages || "–"}</span>
          </div>

          <button
            type="button"
            onClick={handleNextPage}
            disabled={currentPage >= numPages || loading}
            className="p-1 rounded-md border border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            title="Next Page (Right Arrow)"
            aria-label="Next Page"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <div className="h-3.5 w-px bg-neutral-700/80 mx-0.5 sm:mx-1 shrink-0" />

          <button
            type="button"
            onClick={handleZoomOut}
            disabled={scale <= MIN_SCALE || loading}
            className="p-1 rounded-md border border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            title="Zoom Out (-5%)"
            aria-label="Zoom Out"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>

          <span className="font-mono text-[10px] sm:text-[11px] text-neutral-200 w-8 sm:w-9 text-center tabular-nums whitespace-nowrap shrink-0">
            {Math.round(scale * 100)}%
          </span>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={scale >= MAX_SCALE || loading}
            className="p-1 rounded-md border border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            title="Zoom In (+5%)"
            aria-label="Zoom In"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>

          <div className="h-3.5 w-px bg-neutral-700/80 mx-0.5 sm:mx-1 shrink-0" />

          <button
            type="button"
            onClick={handleFitWidth}
            disabled={loading}
            className={`px-1.5 sm:px-2 py-0.5 rounded-md border text-[10px] sm:text-[11px] font-mono whitespace-nowrap shrink-0 transition-colors ${
              fitMode === "width"
                ? "border-brand-red/60 bg-brand-red/15 text-white"
                : "border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500"
            }`}
            title="Fit Page to Screen Width"
          >
            Fit Width
          </button>

          <button
            type="button"
            onClick={handleFitPage}
            disabled={loading}
            className={`px-1.5 sm:px-2 py-0.5 rounded-md border text-[10px] sm:text-[11px] font-mono whitespace-nowrap shrink-0 transition-colors ${
              fitMode === "page"
                ? "border-brand-red/60 bg-brand-red/15 text-white"
                : "border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500"
            }`}
            title="Fit Whole Page on Screen"
          >
            Fit Page
          </button>
        </div>

        {/* Right: Licensed User + View Only + Fullscreen + Close */}
        <div className="flex items-center justify-end gap-1.5 shrink-0 order-2 lg:order-3 lg:flex-1">
          {userEmail && (
            <span
              className="hidden xl:inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full max-w-[175px]"
              title={`Licensed to ${userEmail}`}
            >
              <ShieldCheck className="h-3 w-3 shrink-0" />
              <span className="truncate">{userEmail}</span>
            </span>
          )}

          <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-mono text-neutral-300 bg-neutral-800/80 px-1.5 py-0.5 rounded border border-neutral-700/60 shrink-0">
            <Lock className="h-2.5 w-2.5 text-brand-red shrink-0" />
            <span>View Only</span>
          </span>

          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="p-1 rounded-md border border-neutral-700 bg-neutral-800 text-neutral-200 hover:text-white hover:border-neutral-500 transition-colors"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              aria-label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5 text-brand-red" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-md border border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500 transition-colors"
              title="Close Viewer"
              aria-label="Close Viewer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Full-Screen Viewport Canvas Area */}
      <div
        ref={containerRef}
        className="flex-1 relative overflow-auto bg-neutral-900 flex p-1.5 sm:p-2"
      >
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-950/90 z-30">
            <Loader2 className="h-9 w-9 text-brand-red animate-spin mb-3" />
            <h4 className="text-sm font-bold text-white tracking-wide">
              Loading Protected Note Document
            </h4>
            <p className="text-xs text-neutral-400 font-mono mt-1">
              Decrypting &amp; preparing pages for {userEmail || "member"}...
            </p>
          </div>
        )}

        {errorMessage && !loading && (
          <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-center m-auto shadow-xl">
            <div className="h-12 w-12 rounded-xl bg-red-500/10 border border-red-500/20 text-brand-red flex items-center justify-center mx-auto mb-3">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h4 className="text-base font-bold text-white mb-1.5">Note Unavailable</h4>
            <p className="text-xs text-neutral-400 leading-relaxed mb-4">{errorMessage}</p>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-mono font-medium text-white transition-colors"
              >
                Close Viewer
              </button>
            )}
          </div>
        )}

        {!errorMessage && (
          <div
            className={`relative m-auto transition-opacity duration-150 shadow-2xl rounded-sm overflow-hidden bg-white ${
              loading ? "opacity-0" : "opacity-100"
            }`}
            style={{
              boxShadow: "0 10px 40px -10px rgba(0, 0, 0, 0.7)",
            }}
          >
            <canvas ref={canvasRef} className="block pointer-events-none" />

            {/* Subtle Diagonal Repeated Watermark Grid Overlay */}
            <div
              className="absolute inset-0 pointer-events-none select-none z-10 overflow-hidden flex items-center justify-center"
              style={{
                userSelect: "none",
                WebkitUserSelect: "none",
              }}
            >
              <div
                className="grid grid-cols-2 sm:grid-cols-3 gap-16 sm:gap-24 opacity-[0.09] transform -rotate-[28deg] select-none pointer-events-none scale-125"
                style={{ userSelect: "none" }}
              >
                {Array.from({ length: 15 }).map((_, i) => (
                  <div key={i} className="text-center font-mono leading-tight whitespace-nowrap">
                    <div className="text-[10px] sm:text-[11px] font-bold text-neutral-900 truncate max-w-[200px]">
                      {userEmail || "Licensed Member"}
                    </div>
                    <div className="text-[8px] sm:text-[9px] font-semibold text-neutral-700 uppercase tracking-widest">
                      BEENEXT&gt;
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Non-blocking Mobile Reading Experience Notice (once per session, auto-dismisses after 5s) */}
      {showMobileNotice && (
        <div
          role="status"
          aria-live="polite"
          data-testid="mobile-pdf-notice"
          className="absolute bottom-3 left-3 right-3 z-40 mx-auto max-w-sm rounded-xl border border-neutral-700/90 bg-neutral-900/95 backdrop-blur-md px-3 py-2.5 shadow-2xl flex items-start gap-2.5 animate-fadeIn"
        >
          <div className="h-7 w-7 rounded-lg bg-brand-red/15 border border-brand-red/30 flex items-center justify-center shrink-0 mt-0.5">
            <Laptop className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
          </div>
          <p className="text-[11px] leading-snug text-neutral-200 flex-1 pr-1">
            For a better reading experience, we recommend viewing this PDF on a laptop or desktop.
          </p>
          <button
            type="button"
            onClick={dismissMobileNotice}
            aria-label="Dismiss notification"
            title="Dismiss"
            className="p-0.5 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
