"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useAuth } from "@/context/AuthContext";
import {
  Lock,
  Sparkles,
  Briefcase,
  X,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Code2,
  MessageSquareText,
  FolderOpen,
  Calculator,
  Brain,
  BookOpenText,
  Search,
} from "lucide-react";

const ProtectedPdfViewer = dynamic(() => import("@/components/ProtectedPdfViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-96 w-full items-center justify-center bg-neutral-900 text-xs font-mono text-neutral-400">
      Loading secure PDF viewer...
    </div>
  ),
});
import {
  COMPANY_PREPARATION_SECTIONS,
  CompanyPreparationItem,
  getCompanyFirstFreeItemId,
} from "@/data/companyPreparationData";

// Authentic macOS Finder Style Subtle Dull Red Folder SVG (matching Notes)
const MacFolderIcon = ({
  isLocked = false,
  isFree = false,
}: {
  isLocked?: boolean;
  isFree?: boolean;
}) => (
  <div className="relative inline-block select-none transition-transform duration-150 group-hover:scale-105">
    <svg
      viewBox="0 0 100 82"
      className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-md"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Back tab */}
      <path
        d="M6 14C6 9.58172 9.58172 6 14 6H38C41.5 6 44.5 8 47 12L51 18H86C90.4183 18 94 21.5817 94 26V68C94 72.4183 90.4183 76 86 76H14C9.58172 76 6 72.4183 6 68V14Z"
        fill="#662626"
      />
      {/* Front body */}
      <path
        d="M6 23C6 19.6863 8.68629 17 12 17H88C91.3137 17 94 19.6863 94 23V68C94 72.4183 90.4183 76 86 76H14C9.58172 76 6 72.4183 6 68V23Z"
        fill="url(#macFolderGradDullRedCompany)"
      />
      {/* Subtle top edge highlight */}
      <path
        d="M7 23C7 20.2386 9.23858 18 12 18H88C90.7614 18 93 20.2386 93 23V24H7V23Z"
        fill="white"
        fillOpacity="0.2"
      />
      <defs>
        <linearGradient
          id="macFolderGradDullRedCompany"
          x1="50"
          y1="17"
          x2="50"
          y2="76"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#964040" />
          <stop offset="1" stopColor="#6E2626" />
        </linearGradient>
      </defs>
    </svg>
    {isFree && (
      <span
        data-testid="folder-free-badge"
        className="absolute -top-1 -right-1.5 px-1.5 py-[1px] rounded bg-[#FEF08A] border border-[#FACC15]/80 text-neutral-950 text-[8px] sm:text-[8.5px] font-mono font-extrabold uppercase tracking-wider leading-tight shadow-sm"
      >
        FREE
      </span>
    )}
    {isLocked && (
      <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900/90 border border-neutral-700 text-neutral-400">
        <Lock className="h-2.5 w-2.5 text-neutral-300" />
      </span>
    )}
  </div>
);

// Uniform square company logo box with high-res official logo and monogram fallback
function CompanyLogoBadge({
  companyId,
  companyName,
  logo,
  size = "md",
}: {
  companyId: string;
  companyName: string;
  logo?: string;
  size?: "sm" | "md";
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const isSmall = size === "sm";
  const boxClasses = isSmall
    ? "h-7 w-7 rounded-lg p-1"
    : "h-11 w-11 rounded-xl p-1.5";
  const fallbackBoxClasses = isSmall
    ? "h-7 w-7 rounded-lg text-[10px]"
    : "h-11 w-11 rounded-xl text-sm";

  const monogram =
    companyId === "infosys"
      ? "IN"
      : companyId.startsWith("tcs")
        ? "TCS"
        : companyId === "ibm"
          ? "IBM"
          : companyId === "juspay"
            ? "JP"
            : companyId === "accenture"
            ? "ACC"
            : companyId === "cognizant"
              ? "CG"
              : companyId === "capgemini"
                ? "CAP"
                : companyId === "wipro"
                  ? "WP"
                  : companyId === "hcltech"
                    ? "HCL"
                    : companyId === "ltimindtree"
                      ? "LTI"
                      : companyId === "tech-mahindra"
                        ? "TM"
                        : companyId === "deloitte"
                          ? "DEL"
                          : companyId === "amazon"
                            ? "AMZ"
                            : companyId === "zoho"
                              ? "ZH"
                              : companyName
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((w) => w[0]?.toUpperCase() || "")
                .join("");

  if (logo && !imgFailed) {
    return (
      <div
        className={`flex ${boxClasses} items-center justify-center border border-white/15 bg-white shrink-0 overflow-hidden`}
      >
        <img
          src={logo}
          alt={`${companyName} logo`}
          className="h-full w-full object-contain"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex ${fallbackBoxClasses} items-center justify-center border border-white/[0.1] bg-neutral-950 font-mono font-extrabold tracking-tight text-white shrink-0`}
      aria-hidden="true"
    >
      <span>{monogram}</span>
      <span
        className={`absolute ${isSmall ? "top-1 right-1 h-1 w-1" : "top-1.5 right-1.5 h-1.5 w-1.5"} rounded-full bg-brand-red`}
      />
    </div>
  );
}

// Categorize each company's preparation items cleanly while preserving exact ordering
function groupCompanyItems(items: CompanyPreparationItem[]) {
  const hasExplicitGroups = items.some((item) => Boolean(item.group));

  if (hasExplicitGroups) {
    const groups: Array<{
      key: string;
      label: string;
      icon: React.ReactNode;
      items: CompanyPreparationItem[];
    }> = [];
    const byLabel = new Map<string, CompanyPreparationItem[]>();

    for (const item of items) {
      const label = item.group || "Preparation Materials";
      if (!byLabel.has(label)) byLabel.set(label, []);
      byLabel.get(label)!.push(item);
    }

    for (const [label, grpItems] of Array.from(byLabel.entries())) {
      const lower = label.toLowerCase();
      const icon = lower.includes("quantitative") ? (
        <Calculator className="h-3.5 w-3.5 text-brand-red shrink-0" />
      ) : lower.includes("logical") ? (
        <Brain className="h-3.5 w-3.5 text-brand-red shrink-0" />
      ) : lower.includes("verbal") ? (
        <BookOpenText className="h-3.5 w-3.5 text-brand-red shrink-0" />
      ) : lower.includes("interview") ? (
        <MessageSquareText className="h-3.5 w-3.5 text-brand-red shrink-0" />
      ) : (
        <FolderOpen className="h-3.5 w-3.5 text-brand-red shrink-0" />
      );
      groups.push({
        key: lower.replace(/[^a-z0-9]+/g, "-"),
        label,
        icon,
        items: grpItems,
      });
    }
    return groups;
  }

  const assessments = items.filter((item) =>
    item.id.toLowerCase().includes("assessment") || item.title.toLowerCase().includes("assessment")
  );
  const interviews = items.filter(
    (item) =>
      !assessments.includes(item) &&
      (item.id.toLowerCase().includes("interview") || item.title.toLowerCase().includes("interview"))
  );
  const materials = items.filter(
    (item) => !assessments.includes(item) && !interviews.includes(item)
  );

  const groups: Array<{
    key: string;
    label: string;
    icon: React.ReactNode;
    items: CompanyPreparationItem[];
  }> = [];

  if (assessments.length > 0) {
    groups.push({
      key: "assessments",
      label: "Coding Assessments",
      icon: <Code2 className="h-3.5 w-3.5 text-brand-red shrink-0" />,
      items: assessments,
    });
  }
  if (interviews.length > 0) {
    groups.push({
      key: "interviews",
      label: "Interview Experiences",
      icon: <MessageSquareText className="h-3.5 w-3.5 text-brand-red shrink-0" />,
      items: interviews,
    });
  }
  if (materials.length > 0) {
    groups.push({
      key: "materials",
      label: "Preparation Materials",
      icon: <FolderOpen className="h-3.5 w-3.5 text-brand-red shrink-0" />,
      items: materials,
    });
  }

  return groups;
}

export default function CompanyPreparationClient() {
  const { user, isPlusMember } = useAuth();
  const [selectedItem, setSelectedItem] = useState<CompanyPreparationItem | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const viewerContainerRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Dynamic alphabetical sorting (A-Z) so new companies always appear in order
  const sortedCompanies = useMemo(
    () =>
      [...COMPANY_PREPARATION_SECTIONS].sort((a, b) =>
        a.companyName.localeCompare(b.companyName, "en", { sensitivity: "base" })
      ),
    []
  );

  // Preserve explicitly free items and automatically make the first PDF of every company free
  const freeItemIds = useMemo(() => {
    const ids = new Set<string>();
    for (const section of COMPANY_PREPARATION_SECTIONS) {
      const firstFreeId = getCompanyFirstFreeItemId(section);
      if (firstFreeId) ids.add(firstFreeId);
      for (const item of section.items) {
        if (item.isFree) ids.add(item.id);
      }
    }
    return ids;
  }, []);

  const filteredCompanies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sortedCompanies;
    return sortedCompanies.filter((sec) => sec.companyName.toLowerCase().includes(q));
  }, [sortedCompanies, searchQuery]);

  useEffect(() => {
    if (!searchOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
        searchInputRef.current?.blur();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen]);

  const handleSelectCompany = (companyId: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    const target = document.getElementById(`company-${companyId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!isFullscreen && !document.fullscreenElement) {
      if (viewerContainerRef.current?.requestFullscreen) {
        viewerContainerRef.current.requestFullscreen().catch(() => {
          setIsFullscreen(true);
        });
      } else {
        setIsFullscreen(true);
      }
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => { });
      }
      setIsFullscreen(false);
    }
  };

  const handleCloseViewer = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => { });
    }
    setIsFullscreen(false);
    setSelectedItem(null);
  };

  const isItemFree = (item: CompanyPreparationItem | null) =>
    Boolean(item && freeItemIds.has(item.id));

  const canOpenItem = (item: CompanyPreparationItem | null) =>
    Boolean(item && (isItemFree(item) || isPlusMember));

  const handleOpenFolder = (item: CompanyPreparationItem) => {
    if (!canOpenItem(item)) {
      setSelectedItem(item);
      setShowUpgradeModal(true);
      return;
    }
    setSelectedItem(item);
  };

  const renderMacFolder = (item: CompanyPreparationItem) => {
    const itemIsFree = isItemFree(item);
    return (
      <button
        type="button"
        key={item.id}
        onClick={() => handleOpenFolder(item)}
        className="group flex flex-col items-center justify-start p-2.5 rounded-xl border border-transparent hover:border-white/[0.08] hover:bg-white/[0.04] cursor-pointer transition-all duration-150 select-none text-center focus:outline-none focus-visible:border-brand-red/60"
        title={item.title}
      >
        <MacFolderIcon isLocked={!isPlusMember && !itemIsFree} isFree={itemIsFree} />
        <span className="mt-2 text-[11px] sm:text-xs font-medium text-neutral-300 group-hover:text-white leading-tight line-clamp-3 max-w-[125px] text-center transition-colors">
          {item.title}
        </span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-brand-black text-white py-6 sm:py-8 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-6 sm:space-y-7">
        {/* Top Security & Copyright Warning Banner */}


        {/* Back to Notes Navigation Link + Search Dropdown */}
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/notes"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-neutral-400 hover:text-white transition-colors group shrink-0"
          >
            <ArrowLeft className="h-4 w-4 text-brand-red group-hover:-translate-x-1 transition-transform" />
            <span>Back to Notes</span>
          </Link>

          <div ref={searchContainerRef} className="relative flex items-center justify-end shrink-0">
            <div
              className={`flex h-9 w-52 sm:w-72 md:w-80 items-center gap-2 rounded-lg border px-3 transition-colors ${
                searchOpen
                  ? "border-brand-red/60 bg-neutral-900"
                  : "border-white/[0.12] bg-neutral-950 hover:border-white/[0.22]"
              }`}
            >
              <Search className="h-4 w-4 text-neutral-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (!searchOpen) setSearchOpen(true);
                }}
                placeholder="Search companies..."
                role="combobox"
                aria-label="Search companies"
                aria-expanded={searchOpen}
                aria-controls="company-search-listbox"
                aria-haspopup="listbox"
                className="w-full bg-transparent text-xs sm:text-sm font-mono text-white placeholder:text-neutral-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  title="Clear search"
                  className="text-neutral-400 hover:text-white transition-colors shrink-0"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {searchOpen && (
              <div
                role="dialog"
                aria-label="Search and jump to company"
                className="absolute right-0 top-full mt-2 z-40 w-full min-w-[260px] max-w-[calc(100vw-2rem)] rounded-xl border border-white/[0.12] bg-neutral-950/95 backdrop-blur-md shadow-2xl overflow-hidden"
              >
                {/* Scrollable Alphabetical Company List */}
                <div
                  id="company-search-listbox"
                  role="listbox"
                  aria-label="Companies"
                  className="max-h-72 overflow-y-auto py-1.5 divide-y divide-white/[0.04]"
                >
                  {filteredCompanies.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs font-mono text-neutral-400">
                      No companies found
                    </div>
                  ) : (
                    filteredCompanies.map((sec) => (
                      <button
                        type="button"
                        key={sec.id}
                        role="option"
                        aria-selected={false}
                        onClick={() => handleSelectCompany(sec.id)}
                        className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-white/[0.06] focus:bg-white/[0.06] focus:outline-none transition-colors group"
                      >
                        <CompanyLogoBadge
                          companyId={sec.id}
                          companyName={sec.companyName}
                          logo={sec.logo}
                          size="sm"
                        />
                        <span className="text-xs sm:text-sm font-medium text-neutral-200 group-hover:text-white truncate">
                          {sec.companyName}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Header Hero */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Company Wise <span className="text-brand-red">Preparation</span>
            </h1>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Prepare with real coding assessments, interview experiences, and placement materials organized by company. Plus members get access to all modules.
            </p>
          </div>

          {!isPlusMember && (
            <Link
              href="/membership"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs sm:text-sm font-mono font-bold shadow-brand transition-all self-start sm:self-auto shrink-0"
            >
              <Sparkles className="h-4 w-4" />
              <span>Upgrade to Plus</span>
            </Link>
          )}
        </div>

        {/* SCALABLE COMPANY CARDS */}
        <div className="space-y-6">
          {sortedCompanies.map((section) => {
            const groups = groupCompanyItems(section.items);
            return (
              <section
                id={`company-${section.id}`}
                key={section.id}
                className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-brand-card/70 overflow-hidden"
              >
                  {/* Company Card Header */}
                  <div className="flex items-center gap-3.5 px-5 sm:px-6 py-4 sm:py-5 border-b border-white/[0.07] bg-neutral-950/60">
                    <CompanyLogoBadge
                      companyId={section.id}
                      companyName={section.companyName}
                      logo={section.logo}
                    />
                    <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight truncate">
                      {section.companyName}
                    </h2>
                  </div>

                  {/* Organized Category Subsections */}
                  <div className="p-5 sm:p-6 divide-y divide-white/[0.06] space-y-6">
                    {groups.map((grp, idx) => (
                      <div key={grp.key} className={idx > 0 ? "pt-6 space-y-3.5" : "space-y-3.5"}>
                        <div className="flex items-center gap-2">
                          {grp.icon}
                          <h3 className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-neutral-200">
                            {grp.label}
                          </h3>
                        </div>

                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-9 gap-x-2 sm:gap-x-3 gap-y-4">
                          {grp.items.map(renderMacFolder)}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
            );
          })}
        </div>
      </div>

      {/* Protected Modal / Embedded Viewer for Plus Members & Free Notes */}
      {selectedItem && canOpenItem(selectedItem) && (
        <div
          ref={viewerContainerRef}
          className={
            selectedItem.pdfFile || isFullscreen
              ? "fixed inset-0 z-50 bg-neutral-950 flex flex-col w-screen h-[100dvh] max-w-none overflow-hidden"
              : "fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
          }
        >
          {selectedItem.pdfFile ? (
            <ProtectedPdfViewer
              file={selectedItem.pdfFile}
              title={selectedItem.title}
              userEmail={user?.email || (isItemFree(selectedItem) ? "Free Access" : "Licensed Member")}
              isFullscreen={isFullscreen}
              onToggleFullscreen={toggleFullscreen}
              onClose={handleCloseViewer}
            />
          ) : (
            <div className="bg-neutral-950 border border-brand-border rounded-2xl w-full max-w-4xl h-auto min-h-[420px] max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative animate-fadeIn">
              <div className="flex items-center justify-between border-b border-brand-border px-3 sm:px-4 py-2 bg-neutral-900/95 shrink-0">
                <div className="flex items-center gap-2 truncate mr-2">
                  <Briefcase className="h-4 w-4 text-brand-red shrink-0" />
                  <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseViewer}
                  className="p-1 rounded-lg border border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500 transition-colors"
                  title="Close Viewer"
                  aria-label="Close Viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 relative bg-neutral-900 w-full h-full overflow-hidden flex flex-col justify-center">
                <div className="flex flex-col items-center justify-center text-center px-4 py-12 sm:py-16 select-none">
                  <div className="h-16 w-16 rounded-2xl bg-neutral-800/70 border border-neutral-700/60 flex items-center justify-center text-neutral-400 mb-4 shadow-inner">
                    <Briefcase className="h-8 w-8 text-brand-red" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-red bg-brand-red/10 border border-brand-red/25 px-3 py-1 rounded-full mb-3">
                    Coming Soon
                  </span>

                  <h4 className="text-lg sm:text-xl font-bold text-white mb-2">
                    {selectedItem.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed mb-6">
                    This company preparation module is currently being finalized and will be available for Plus members soon.
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 bg-neutral-950 border border-neutral-800 px-3.5 py-1.5 rounded-full shadow-sm">
                    <Sparkles className="h-3.5 w-3.5 text-brand-red" />
                    <span>Included in your Plus Membership</span>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Upgrade Prompt Modal in Center of Screen for Normal Users */}
      {showUpgradeModal && selectedItem && !canOpenItem(selectedItem) && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => {
            setShowUpgradeModal(false);
            setSelectedItem(null);
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-brand-card border border-brand-border rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl relative text-left"
          >
            <button
              type="button"
              onClick={() => {
                setShowUpgradeModal(false);
                setSelectedItem(null);
              }}
              className="absolute top-4 right-4 rounded-lg p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 pr-8">
              <div className="h-10 w-10 rounded-xl bg-brand-red/15 border border-brand-red/30 flex items-center justify-center text-brand-red shrink-0">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Plus Membership Required
                </h3>
                <p className="text-xs text-brand-red font-mono font-medium">
                  {selectedItem.title}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Access to company-specific preparation guides, interview question patterns, and placement tracks is available exclusively to <strong className="text-white">BEENEXT<span className="text-brand-red">&gt;</span> Plus</strong> members.
            </p>

            <div className="space-y-2 rounded-xl bg-neutral-900 border border-neutral-800 p-3.5 text-xs text-neutral-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0" />
                <span>Infosys SP/DSE Technical Tracks</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0" />
                <span>Company-wise Coding &amp; Interview Guides</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0" />
                <span>All 20 DSA Topics, CS Fundamentals &amp; Language Notes</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowUpgradeModal(false);
                  setSelectedItem(null);
                }}
                className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs font-mono font-medium transition-colors text-center"
              >
                Close
              </button>
              <Link
                href="/membership"
                onClick={() => {
                  setShowUpgradeModal(false);
                  setSelectedItem(null);
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold transition-all shadow-brand flex items-center justify-center gap-1.5 text-center"
              >
                <span>Upgrade to Plus</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
