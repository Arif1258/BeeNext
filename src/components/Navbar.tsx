"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { isUserActivePlus } from "@/lib/membership";
import NavbarStreak from "@/components/NavbarStreak";
import UserAvatar from "@/components/UserAvatar";
import ShareProfileModal from "@/components/ShareProfileModal";
import {
  BookOpen,
  FileText,
  Building2,
  Briefcase,
  Lightbulb,
  Sparkles,
  Info,
  User,
  UserPlus,
  LogOut,
  LogIn,
  Menu,
  X,
  Shield,
  Award,
  ChevronDown,
  ShoppingBag,
  CreditCard,
} from "lucide-react";

export default function Navbar() {
  const { user, loading: authLoading, logout, refreshUser } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isPlusActive = Boolean(
    user &&
      !authLoading &&
      (user.role === "ADMIN" ||
        ((user.isActivePlus === undefined || user.isActivePlus) &&
          isUserActivePlus(user)))
  );

  // Automatically refresh auth state if a finite Plus membership expires during an active session
  useEffect(() => {
    if (!user?.membershipExpiresAt || user.role === "ADMIN") return;
    const msRemaining = new Date(user.membershipExpiresAt).getTime() - Date.now();
    if (msRemaining > 0 && msRemaining < 86_400_000) {
      const timer = setTimeout(() => {
        refreshUser();
      }, msRemaining + 500);
      return () => clearTimeout(timer);
    }
  }, [user?.membershipExpiresAt, user?.role, refreshUser]);

  // Close dropdown on click outside or Escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProfileDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close dropdown and mobile menu on pathname change
  useEffect(() => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    setPendingHref(null);
  }, [pathname]);

  useEffect(() => {
    if (!pendingHref) return;
    const timeout = setTimeout(() => setPendingHref(null), 4000);
    return () => clearTimeout(timeout);
  }, [pendingHref]);

  const isActive = (path: string) => {
    if (path === "/topics") {
      return (
        pathname === "/topics" ||
        pathname?.startsWith("/topics/") ||
        pathname?.startsWith("/problem/")
      );
    }
    if (path === "/notes") {
      return pathname === "/notes" || pathname?.startsWith("/notes/");
    }
    if (path === "/company-preparation") {
      return (
        pathname === "/company-preparation" ||
        pathname?.startsWith("/company-preparation/")
      );
    }
    if (path === "/orders") {
      return pathname === "/orders" || pathname === "/my-orders";
    }
    if (path === "/job-alerts") {
      return pathname === "/job-alerts" || pathname?.startsWith("/job-alerts/");
    }
    if (path === "/learn") {
      return pathname === "/learn" || pathname?.startsWith("/learn/");
    }
    if (path === "/about") {
      return pathname === "/about";
    }
    if (path === "/profile") {
      return pathname === "/profile";
    }
    return pathname === path;
  };

  const handleLogout = async () => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    await logout();
  };

  const navItems = [
    { href: "/topics", label: "DSA Topics", icon: BookOpen },
    { href: "/learn", label: "Learn", icon: Lightbulb },
    { href: "/notes", label: "Notes", icon: FileText },
    { href: "/company-preparation", label: "Company Prep", icon: Building2 },
    { href: "/job-alerts", label: "Job Alerts", icon: Briefcase },
    { href: "/membership", label: "Membership", icon: Sparkles },
    { href: "/about", label: "About", icon: Info },
  ];

  return (
    <>
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-brand-black/80 backdrop-blur-xl supports-[backdrop-filter]:bg-brand-black/75">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex h-14 sm:h-16 w-full max-w-[1440px] items-center justify-between gap-3">
        {/* Left: Brand Logo + Primary Navigation */}
        <div className="flex items-center gap-4 xl:gap-7 min-w-0">
          <Link
            href="/topics"
            prefetch={true}
            onClick={() => {
              if (pathname !== "/topics") setPendingHref("/topics");
            }}
            className="flex items-center gap-2.5 group shrink-0 focus:outline-none"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red text-white font-mono text-xs font-bold shadow-brand transition-transform duration-150 group-hover:scale-105">
              B&gt;
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-lg font-extrabold tracking-tight text-white leading-none">
                BEE<span className="text-brand-red">NEXT&gt;</span>
              </span>
              <span className="text-[9.5px] uppercase tracking-[0.16em] text-neutral-400 font-mono leading-none mt-1">
                DSA Sheet
              </span>
            </div>
          </Link>

          {/* Desktop Primary Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="Primary">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              const isNavigating = pendingHref === href && !active;
              return (
                <Link
                  key={href}
                  href={href}
                  prefetch={true}
                  onClick={() => {
                    if (pathname !== href) setPendingHref(href);
                  }}
                  className={`group flex items-center gap-1.5 px-2 xl:px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all duration-150 whitespace-nowrap ${
                    active
                      ? "bg-white/[0.09] text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      : isNavigating
                        ? "bg-white/[0.07] text-white"
                        : "text-neutral-400 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 transition-colors duration-150 ${
                      active
                        ? "text-brand-red"
                        : isNavigating
                          ? "text-brand-red animate-pulse"
                          : "text-neutral-500 group-hover:text-neutral-300"
                    }`}
                  />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Streak, Profile Dropdown, Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <NavbarStreak />

          {/* Profile Avatar + Dropdown Menu */}
          <div ref={dropdownRef} className="relative flex items-center">
            <button
              type="button"
              onClick={() => setProfileDropdownOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 h-8 sm:h-9 rounded-full border transition-all duration-150 focus:outline-none ${
                user ? "pl-1 pr-2" : "w-8 sm:w-9 justify-center"
              } ${
                profileDropdownOpen || isActive("/profile")
                  ? "bg-neutral-800 border-brand-red/60 text-white ring-2 ring-brand-red/20"
                  : "bg-neutral-900/90 border-white/[0.1] hover:border-white/[0.22] text-neutral-300 hover:text-white"
              }`}
              title={user ? `Account (${user.name})` : "Account / Login"}
              aria-label="Profile and Account Menu"
              aria-expanded={profileDropdownOpen}
            >
              {user ? (
                <>
                  <UserAvatar
                    name={user.name}
                    avatar={user.avatar}
                    className={`h-6 w-6 sm:h-7 sm:w-7 ${
                      isPlusActive
                        ? "bg-brand-red/20 text-brand-red border border-brand-red/35"
                        : "bg-neutral-800 text-white border border-white/[0.08]"
                    }`}
                    textClassName="text-[11px] font-mono font-bold tracking-tight"
                  />
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-neutral-400 transition-transform duration-150 ${
                      profileDropdownOpen ? "rotate-180 text-white" : ""
                    }`}
                  />
                </>
              ) : (
                <User className="h-4 w-4" />
              )}
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-white/[0.1] bg-brand-card/95 backdrop-blur-xl p-1.5 shadow-2xl z-50 text-xs">
                {user ? (
                  <>
                    {/* User Summary Header */}
                    <div className="px-2.5 py-2 mb-1 border-b border-white/[0.07]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-white font-semibold truncate text-[13px]">
                          {user.name}
                        </span>
                        <span
                          className={`shrink-0 px-1.5 py-0.5 rounded text-[9.5px] font-mono font-semibold tracking-wide ${
                            isPlusActive
                              ? "bg-brand-red/15 text-brand-red border border-brand-red/30"
                              : "bg-white/[0.06] text-neutral-400 border border-white/[0.08]"
                          }`}
                        >
                          {isPlusActive ? "Plus" : "Normal"}
                        </span>
                      </div>
                      <span className="text-neutral-400 font-mono text-[11px] block truncate mt-0.5">
                        {user.email}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <Link
                        href="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors duration-150 ${
                          isActive("/profile")
                            ? "bg-white/[0.09] text-white font-medium"
                            : "text-neutral-300 hover:text-white hover:bg-white/[0.05]"
                        }`}
                      >
                        <User className="h-3.5 w-3.5 text-brand-red shrink-0" />
                        <span>My Profile</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          setShareModalOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/[0.05] transition-colors duration-150 text-left"
                      >
                        <CreditCard className="h-3.5 w-3.5 text-brand-red shrink-0" />
                        <span>Developer Card</span>
                      </button>

                      <Link
                        href="/certificate"
                        onClick={() => setProfileDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors duration-150 ${
                          isActive("/certificate")
                            ? "bg-white/[0.09] text-white font-medium"
                            : "text-neutral-300 hover:text-white hover:bg-white/[0.05]"
                        }`}
                      >
                        <Award className="h-3.5 w-3.5 text-brand-red shrink-0" />
                        <span>Certificate</span>
                      </Link>

                      {user.role === "ADMIN" && (
                        <Link
                          href="/admin"
                          onClick={() => setProfileDropdownOpen(false)}
                          className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors duration-150 ${
                            isActive("/admin")
                              ? "bg-brand-red/15 text-brand-red font-medium"
                              : "text-brand-red hover:bg-brand-red/10"
                          }`}
                        >
                          <Shield className="h-3.5 w-3.5 shrink-0" />
                          <span>Admin Dashboard</span>
                        </Link>
                      )}

                      <Link
                        href="/orders"
                        onClick={() => setProfileDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors duration-150 ${
                          isActive("/orders")
                            ? "bg-white/[0.09] text-white font-medium"
                            : "text-neutral-300 hover:text-white hover:bg-white/[0.05]"
                        }`}
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-brand-red shrink-0" />
                        <span>My Orders</span>
                      </Link>
                    </div>

                    <div className="mt-1 pt-1 border-t border-white/[0.07]">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-neutral-300 hover:text-brand-red hover:bg-brand-red/10 transition-colors duration-150 text-left"
                      >
                        <LogOut className="h-3.5 w-3.5 shrink-0" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="space-y-0.5">
                    <div className="px-2.5 py-1.5 mb-1 border-b border-white/[0.07]">
                      <span className="text-[11px] font-mono text-neutral-400">
                        Account Access
                      </span>
                    </div>
                    <Link
                      href="/login"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-white font-medium hover:bg-white/[0.06] transition-colors duration-150"
                    >
                      <LogIn className="h-3.5 w-3.5 text-brand-red shrink-0" />
                      <span>Login</span>
                    </Link>

                    <Link
                      href="/register"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-150"
                    >
                      <UserPlus className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
                      <span>Create Account</span>
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile & Tablet Menu Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-neutral-900/80 text-neutral-300 hover:text-white hover:border-white/[0.2] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden border-t border-white/[0.08] bg-brand-black/95 backdrop-blur-xl px-4 py-3 space-y-1"
          aria-label="Mobile Navigation"
        >
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            const isNavigating = pendingHref === href && !active;
            return (
              <Link
                key={href}
                href={href}
                prefetch={true}
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (pathname !== href) setPendingHref(href);
                }}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "bg-white/[0.09] text-white font-semibold"
                    : isNavigating
                      ? "bg-white/[0.07] text-white"
                      : "text-neutral-400 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active
                      ? "text-brand-red"
                      : isNavigating
                        ? "text-brand-red animate-pulse"
                        : "text-neutral-500"
                  }`}
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </header>

    <ShareProfileModal
      open={shareModalOpen}
      onClose={() => setShareModalOpen(false)}
    />
    </>
  );
}
