"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { isUserActivePlus, isUserLifetimePlus } from "@/lib/membership";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  AdminMembershipsSection,
  AdminCertificatesSection,
  AdminLearningSection,
  type AdminInsightsData,
} from "@/components/admin/AdminSections";
import {
  Shield,
  Users,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Loader2,
  Package,
  Search,
  X,
  LayoutDashboard,
  RefreshCw,
  Clock,
  Mail,
  ArrowRight,
  LogOut,
  Copy,
  Check,
  CreditCard,
  Briefcase,
  TrendingUp,
  Crown,
  BookOpen,
  RotateCcw,
  GraduationCap,
  Award,
  Menu,
  AlertTriangle,
} from "lucide-react";

const AdminJobAlertsTab = dynamic(() => import("@/components/AdminJobAlertsTab"), {
  ssr: false,
  loading: () => (
    <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-12 flex flex-col items-center justify-center gap-2">
      <Loader2 className="h-6 w-6 text-brand-red animate-spin" />
      <p className="text-xs text-brand-muted">Loading Job Alerts manager...</p>
    </div>
  ),
});

type TabKey =
  | "OVERVIEW"
  | "USERS"
  | "MEMBERSHIPS"
  | "ORDERS"
  | "JOB_ALERTS"
  | "CERTIFICATES"
  | "LEARNING";

type MembershipFilter = "ALL" | "PLUS_ACTIVE" | "NORMAL" | "PLUS_EXPIRED";

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "USER";
  membershipType?: "NORMAL" | "PLUS";
  membershipPlan?: string | null;
  membershipExpiresAt?: string | null;
  avatar?: string | null;
  createdAt: string;
  updatedAt: string;
  printedOrders?: unknown[];
  purchases?: unknown[];
  _count?: {
    printedOrders?: number;
    purchases?: number;
    progress?: number;
  };
}

interface OrderItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  membershipPlan?: string;
  productTitle: string;
  totalAmount: number;
  paymentStatus: "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";
  paymentMethod?: string;
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  isManualGrant?: boolean;
  createdAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
  } | null;
}

interface RecentMembershipOrder {
  id: string;
  plan: string;
  amount: number;
  status: string;
  createdAt: string;
  razorpayPaymentId?: string | null;
  user?: {
    id: string;
    name: string;
    email: string;
  } | null;
}

interface AdminMetrics {
  totalUsers: number;
  normalUsersCount: number;
  activePlusCount: number;
  expiredPlusCount: number;
  monthlyPlansCount: number;
  yearlyPlansCount: number;
  membershipRevenue: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
  totalRevenue: number;
  totalProblemsCount?: number;
  recentMembershipOrders?: RecentMembershipOrder[];
}

const SECTION_META: Record<TabKey, { title: string; description: string }> = {
  OVERVIEW: {
    title: "Dashboard Overview",
    description: "Real-time summary of users, revenue, activity, and items needing attention.",
  },
  USERS: {
    title: "User Management",
    description: "Search and filter all registered accounts, roles, memberships, and activity.",
  },
  MEMBERSHIPS: {
    title: "Membership Management",
    description: "Monitor active Plus, lifetime, monthly, yearly, and expired subscriptions.",
  },
  ORDERS: {
    title: "Payments & Revenue",
    description: "Inspect verified payments, pending/failed orders, and revenue breakdown.",
  },
  JOB_ALERTS: {
    title: "Job Alerts Management",
    description: "Create, edit, publish, unpublish, and delete job postings on /job-alerts.",
  },
  CERTIFICATES: {
    title: "Certificate Management",
    description: "Issued credential records, permanent recipient snapshots, and key-lock status.",
  },
  LEARNING: {
    title: "Learning Progress",
    description: "Daily Learning engagement metrics and top learners leaderboard.",
  },
};

function formatDateTime(date: string | Date): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }).format(new Date(date));
  } catch {
    return String(date);
  }
}

function getInitials(name: string): string {
  const parts = (name || "U").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0] || "U").slice(0, 2).toUpperCase();
}

function getUserMembershipMeta(u: UserItem): {
  label: string;
  sublabel: string | null;
  badgeClass: string;
  dotClass: string;
  bucket: MembershipFilter;
} {
  if (isUserLifetimePlus(u)) {
    return {
      label: u.role === "ADMIN" ? "Admin · Lifetime" : "Lifetime Plus",
      sublabel: "No expiration",
      badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
      dotClass: "bg-emerald-400",
      bucket: "PLUS_ACTIVE",
    };
  }
  if (isUserActivePlus(u)) {
    const planLabel =
      u.membershipPlan === "MONTHLY"
        ? "Plus · Monthly"
        : u.membershipPlan === "YEARLY"
          ? "Plus · Yearly"
          : "Plus";
    return {
      label: planLabel,
      sublabel: u.membershipExpiresAt ? `Until ${formatDate(u.membershipExpiresAt)}` : null,
      badgeClass: "border-brand-red/35 bg-brand-red/15 text-red-300",
      dotClass: "bg-brand-red",
      bucket: "PLUS_ACTIVE",
    };
  }
  if (u.membershipType === "PLUS" && u.membershipExpiresAt) {
    return {
      label: "Plus · Expired",
      sublabel: `Ended ${formatDate(u.membershipExpiresAt)}`,
      badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
      dotClass: "bg-amber-400",
      bucket: "PLUS_EXPIRED",
    };
  }
  return {
    label: "Normal",
    sublabel: "Free tier",
    badgeClass: "border-white/[0.1] bg-white/[0.04] text-neutral-300",
    dotClass: "bg-neutral-500",
    bucket: "NORMAL",
  };
}

function getPaymentStatusMeta(status: OrderItem["paymentStatus"]) {
  switch (status) {
    case "COMPLETED":
      return {
        label: "Paid",
        className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        dot: "bg-emerald-400",
      };
    case "FAILED":
      return {
        label: "Failed",
        className: "border-red-500/30 bg-red-500/10 text-red-300",
        dot: "bg-red-400",
      };
    case "REFUNDED":
      return {
        label: "Refunded",
        className: "border-purple-500/30 bg-purple-500/10 text-purple-300",
        dot: "bg-purple-400",
      };
    default:
      return {
        label: "Pending",
        className: "border-amber-500/30 bg-amber-500/10 text-amber-300",
        dot: "bg-amber-400",
      };
  }
}

function safePercent(part: number, total: number): number {
  if (!total || total <= 0) return 0;
  return Math.min(100, Math.round((part / total) * 100));
}

function UserAvatar({ name, avatar }: { name: string; avatar?: string | null }) {
  const [imgFailed, setImgFailed] = useState(false);
  if (avatar && !imgFailed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatar}
        alt={name}
        onError={() => setImgFailed(true)}
        className="h-9 w-9 rounded-full object-cover border border-white/[0.1] shrink-0 bg-brand-black"
      />
    );
  }
  return (
    <div className="h-9 w-9 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center font-semibold text-white text-xs shrink-0">
      {getInitials(name)}
    </div>
  );
}

function InsightsFallback({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-10 text-center space-y-3">
      <AlertCircle className="h-7 w-7 text-brand-subtle mx-auto" />
      <p className="text-sm font-semibold text-white">Analytics data unavailable</p>
      <p className="text-xs text-brand-muted">
        Could not load this section&apos;s real-time metrics right now.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2 text-xs font-semibold text-white"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        <span>Retry</span>
      </button>
    </div>
  );
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, logout, loading: authLoading } = useAuth();

  const [activeTab, setActiveTab] = useState<TabKey>("OVERVIEW");
  const [hasVisitedJobs, setHasVisitedJobs] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Real DB data states
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [usersList, setUsersList] = useState<UserItem[]>([]);
  const [ordersList, setOrdersList] = useState<OrderItem[]>([]);
  const [insights, setInsights] = useState<AdminInsightsData | null>(null);

  // Alerts / Copy state
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Users filters
  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState<"ALL" | "ADMIN" | "USER">("ALL");
  const [userMembershipFilter, setUserMembershipFilter] = useState<MembershipFilter>("ALL");

  // Orders filters
  const [orderSearch, setOrderSearch] = useState("");
  const [orderPaymentFilter, setOrderPaymentFilter] = useState<string>("ALL");
  const [orderPlanFilter, setOrderPlanFilter] = useState<string>("ALL");

  const loadDashboardData = useCallback(async () => {
    try {
      const [metricsRes, usersRes, ordRes, insightsRes] = await Promise.all([
        fetch("/api/admin/metrics"),
        fetch("/api/admin/users"),
        fetch("/api/admin/printed-orders"),
        fetch("/api/admin/insights"),
      ]);

      const failed: string[] = [];

      if (metricsRes.ok) {
        setMetrics(await metricsRes.json());
      } else {
        failed.push("metrics");
      }

      if (usersRes.ok) {
        const u = await usersRes.json();
        setUsersList(u.users || []);
      } else {
        failed.push("users");
      }

      if (ordRes.ok) {
        const o = await ordRes.json();
        setOrdersList(o.orders || []);
      } else {
        failed.push("orders");
      }

      if (insightsRes.ok) {
        setInsights(await insightsRes.json());
      } else {
        failed.push("insights");
      }

      if (failed.length > 0) {
        setActionError(`Could not load: ${failed.join(", ")}. Please refresh and try again.`);
      } else {
        setActionError(null);
      }
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Failed to load admin data:", err);
      setActionError("Failed to fetch dashboard data. Please check your connection and try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const userId = user?.id;
  const userRole = user?.role;

  useEffect(() => {
    if (authLoading) return;
    if (!userId || userRole !== "ADMIN") {
      router.push("/login");
      return;
    }
    loadDashboardData();
  }, [authLoading, userId, userRole, router, loadDashboardData]);

  const handleSelectTab = (tab: TabKey) => {
    if (tab === "JOB_ALERTS") setHasVisitedJobs(true);
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setActionError(null);
    setActionSuccess(null);
    await loadDashboardData();
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      router.push("/login");
    } catch (err) {
      console.error("Logout error:", err);
      router.push("/login");
    } finally {
      setLoggingOut(false);
    }
  };

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  // Filtered users
  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return usersList.filter((u) => {
      const matchesSearch =
        !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchesRole = userRoleFilter === "ALL" || u.role === userRoleFilter;
      const matchesMembership =
        userMembershipFilter === "ALL" ||
        getUserMembershipMeta(u).bucket === userMembershipFilter;
      return matchesSearch && matchesRole && matchesMembership;
    });
  }, [usersList, userSearch, userRoleFilter, userMembershipFilter]);

  const hasActiveUserFilters =
    Boolean(userSearch.trim()) ||
    userRoleFilter !== "ALL" ||
    userMembershipFilter !== "ALL";

  // Filtered orders
  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return ordersList.filter((o) => {
      const matchesSearch =
        !q ||
        o.orderNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q) ||
        (o.razorpayPaymentId && o.razorpayPaymentId.toLowerCase().includes(q)) ||
        o.productTitle.toLowerCase().includes(q);

      const matchesPayment =
        orderPaymentFilter === "ALL" || o.paymentStatus === orderPaymentFilter;
      const matchesPlan =
        orderPlanFilter === "ALL" ||
        (orderPlanFilter === "YEARLY" && o.membershipPlan === "YEARLY") ||
        (orderPlanFilter === "MONTHLY" && o.membershipPlan === "MONTHLY");

      return matchesSearch && matchesPayment && matchesPlan;
    });
  }, [ordersList, orderSearch, orderPaymentFilter, orderPlanFilter]);

  const hasActiveOrderFilters =
    Boolean(orderSearch.trim()) ||
    orderPaymentFilter !== "ALL" ||
    orderPlanFilter !== "ALL";

  const orderSummary = useMemo(() => {
    let paid = 0;
    let pending = 0;
    let failed = 0;
    let refunded = 0;
    let paidAmount = 0;
    for (const o of filteredOrders) {
      if (o.paymentStatus === "COMPLETED") {
        paid++;
        paidAmount += o.totalAmount || 0;
      } else if (o.paymentStatus === "FAILED") {
        failed++;
      } else if (o.paymentStatus === "REFUNDED") {
        refunded++;
      } else {
        pending++;
      }
    }
    return { paid, pending, failed, refunded, paidAmount };
  }, [filteredOrders]);

  // Derived real metrics
  const totalUsers = metrics?.totalUsers ?? usersList.length;
  const activePlusCount = metrics?.activePlusCount ?? 0;
  const normalUsersCount = metrics?.normalUsersCount ?? 0;
  const expiredPlusCount = metrics?.expiredPlusCount ?? 0;
  const monthlyPlansCount = metrics?.monthlyPlansCount ?? 0;
  const yearlyPlansCount = metrics?.yearlyPlansCount ?? 0;
  const totalRevenue = metrics?.totalRevenue ?? 0;
  const membershipRevenue = metrics?.membershipRevenue ?? 0;
  const monthlyRevenue = metrics?.monthlyRevenue ?? 0;
  const yearlyRevenue = metrics?.yearlyRevenue ?? 0;
  const conversionRate = totalUsers > 0 ? ((activePlusCount / totalUsers) * 100).toFixed(1) : "0.0";
  const otherRevenue = Math.max(0, totalRevenue - membershipRevenue);

  const activePlusPct = safePercent(activePlusCount, totalUsers);
  const normalPct = safePercent(normalUsersCount, totalUsers);
  const expiredPct = safePercent(expiredPlusCount, totalUsers);
  const revDenom = monthlyRevenue + yearlyRevenue;
  const monthlyRevPct = safePercent(monthlyRevenue, revDenom);
  const yearlyRevPct = safePercent(yearlyRevenue, revDenom);

  // Attention items (strictly real counts)
  const pendingOrdersCount = ordersList.filter((o) => o.paymentStatus === "PENDING").length;
  const failedOrdersCount = ordersList.filter((o) => o.paymentStatus === "FAILED").length;
  const draftJobsCount = insights?.jobs.draftCount ?? 0;
  const unclaimedCertsCount = insights?.certificates.eligibleUnclaimedCount ?? 0;

  const navItems: Array<{
    key: TabKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number | null;
  }> = [
    { key: "OVERVIEW", label: "Overview", icon: LayoutDashboard },
    { key: "USERS", label: "Users", icon: Users, badge: usersList.length },
    { key: "MEMBERSHIPS", label: "Memberships", icon: Crown, badge: activePlusCount },
    { key: "ORDERS", label: "Payments & Revenue", icon: ShoppingBag, badge: ordersList.length },
    {
      key: "JOB_ALERTS",
      label: "Job Alerts",
      icon: Briefcase,
      badge: insights ? insights.jobs.totalCount : null,
    },
    {
      key: "CERTIFICATES",
      label: "Certificates",
      icon: Award,
      badge: insights ? insights.certificates.totalIssued : null,
    },
    { key: "LEARNING", label: "Learning", icon: GraduationCap },
  ];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between gap-2 px-4 py-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red/15 border border-brand-red/30 shrink-0">
            <Shield className="h-5 w-5 text-brand-red" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold tracking-tight text-white truncate">BEENEXT<span className="text-brand-red">&gt;</span> Admin</p>
            <p className="text-[10.5px] text-emerald-400 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live Panel
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-neutral-400 hover:bg-white/[0.06] hover:text-white"
          aria-label="Close navigation menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Sidebar Navigation (Exact 7 Sections) */}
      <nav aria-label="Admin sidebar navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleSelectTab(item.key)}
              className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-medium transition ${
                isActive
                  ? "bg-brand-red/15 text-white border border-brand-red/30"
                  : "text-neutral-400 border border-transparent hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-brand-red" : "text-neutral-500"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.badge === "number" && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums leading-none ${
                    isActive ? "bg-brand-red text-white" : "bg-white/[0.06] text-neutral-400"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Signed-in Admin Footer */}
      <div className="border-t border-white/[0.06] p-3 space-y-2">
        <div className="rounded-xl border border-white/[0.06] bg-brand-black/60 px-3 py-2">
          <p className="text-xs font-medium text-white truncate">{user?.name || "Admin"}</p>
          <p className="text-[11px] text-brand-subtle truncate">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 hover:bg-red-500/20 px-3 py-2 text-xs font-semibold text-red-300 transition disabled:opacity-60"
        >
          {loggingOut ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <LogOut className="h-3.5 w-3.5" />
          )}
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center p-6 text-center gap-3">
        <Loader2 className="h-7 w-7 text-brand-red animate-spin" />
        <p className="text-sm text-brand-muted">Loading BEENEXT<span className="text-brand-red">&gt;</span> Admin Panel...</p>
      </div>
    );
  }

  const currentMeta = SECTION_META[activeTab];

  return (
    <div className="min-h-screen bg-brand-black text-white flex">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-white/[0.08] bg-[#121212] sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile / Tablet Slide-over Sidebar */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[82vw] h-full border-r border-white/[0.08] bg-[#121212] shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Utility Bar */}
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-brand-black/95 backdrop-blur-md">
          <div className="px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="lg:hidden rounded-xl border border-white/[0.1] bg-brand-card p-2 text-neutral-300 hover:text-white shrink-0"
                aria-label="Open admin menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-white truncate">
                  {currentMeta.title}
                </h1>
                <p className="text-[11.5px] sm:text-xs text-brand-muted truncate">
                  {currentMeta.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {lastUpdated && (
                <span className="hidden xl:inline text-[11px] text-brand-subtle pr-1">
                  Synced{" "}
                  {lastUpdated.toLocaleTimeString("en-IN", {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </span>
              )}
              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-brand-card hover:bg-brand-cardHover hover:border-white/[0.2] px-3 py-1.5 text-xs font-medium text-neutral-200 transition disabled:opacity-60"
                title="Refresh real-time data"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-neutral-400 ${refreshing ? "animate-spin" : ""}`}
                />
                <span className="hidden sm:inline">{refreshing ? "Syncing..." : "Refresh"}</span>
              </button>

              <Link
                href="/topics"
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-brand-card hover:bg-brand-cardHover hover:border-white/[0.2] px-3 py-1.5 text-xs font-medium text-neutral-200 transition"
              >
                <span className="hidden sm:inline">View Site</span>
                <ExternalLink className="h-3.5 w-3.5 text-neutral-400" />
              </Link>
            </div>
          </div>
        </header>

        {/* Main Scroll Area */}
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Global Toasts */}
          {actionSuccess && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{actionSuccess}</span>
              </div>
              <button
                type="button"
                onClick={() => setActionSuccess(null)}
                className="text-emerald-300/70 hover:text-emerald-200"
                aria-label="Dismiss success alert"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {actionError && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <span>{actionError}</span>
              </div>
              <button
                type="button"
                onClick={() => setActionError(null)}
                className="text-red-300/70 hover:text-red-200"
                aria-label="Dismiss error alert"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* ============================================================== */}
          {/* OVERVIEW                                                       */}
          {/* ============================================================== */}
          {activeTab === "OVERVIEW" && (
            <div className="space-y-6">
              {/* Attention Strip (renders only real pending items) */}
              {(pendingOrdersCount > 0 ||
                failedOrdersCount > 0 ||
                draftJobsCount > 0 ||
                unclaimedCertsCount > 0) && (
                <section
                  aria-label="Items needing attention"
                  className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    Attention
                  </span>
                  {pendingOrdersCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setOrderPaymentFilter("PENDING");
                        handleSelectTab("ORDERS");
                      }}
                      className="text-neutral-200 hover:text-white underline underline-offset-2"
                    >
                      {pendingOrdersCount} pending order{pendingOrdersCount === 1 ? "" : "s"}
                    </button>
                  )}
                  {failedOrdersCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setOrderPaymentFilter("FAILED");
                        handleSelectTab("ORDERS");
                      }}
                      className="text-red-300 hover:text-red-200 underline underline-offset-2"
                    >
                      {failedOrdersCount} failed payment{failedOrdersCount === 1 ? "" : "s"}
                    </button>
                  )}
                  {draftJobsCount > 0 && (
                    <button
                      type="button"
                      onClick={() => handleSelectTab("JOB_ALERTS")}
                      className="text-neutral-200 hover:text-white underline underline-offset-2"
                    >
                      {draftJobsCount} draft job alert{draftJobsCount === 1 ? "" : "s"}
                    </button>
                  )}
                  {unclaimedCertsCount > 0 && (
                    <button
                      type="button"
                      onClick={() => handleSelectTab("CERTIFICATES")}
                      className="text-neutral-200 hover:text-white underline underline-offset-2"
                    >
                      {unclaimedCertsCount} eligible unclaimed certificate
                      {unclaimedCertsCount === 1 ? "" : "s"}
                    </button>
                  )}
                </section>
              )}

              {/* Primary KPI Row */}
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-emerald-500/25 bg-brand-card p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-neutral-300">
                      Total Verified Revenue
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-emerald-400">
                      <CreditCard className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {formatCurrency(totalRevenue)}
                    </p>
                    <p className="text-[11px] text-brand-muted mt-0.5">
                      Verified paid orders only
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-neutral-300">Total Users</span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] border border-white/[0.1] text-neutral-300">
                      <Users className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {totalUsers}
                    </p>
                    <p className="text-[11px] text-brand-muted mt-0.5 tabular-nums">
                      {normalUsersCount} free &bull; {expiredPlusCount} expired plus
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-brand-red/30 bg-brand-card p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-neutral-300">
                      Active Plus Members
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red/15 border border-brand-red/30 text-brand-red">
                      <Crown className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {activePlusCount}
                    </p>
                    <p className="text-[11px] text-brand-muted mt-0.5 tabular-nums">
                      {monthlyPlansCount} monthly &bull; {yearlyPlansCount} yearly
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-neutral-300">Active Plus Rate</span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 border border-sky-500/25 text-sky-400">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {conversionRate}%
                    </p>
                    <p className="text-[11px] text-brand-muted mt-0.5 tabular-nums">
                      {activePlusCount} of {totalUsers} active Plus
                    </p>
                  </div>
                </div>
              </section>

              {/* Platform Snapshot Row (uses Overview summary stats; links only to retained sections or live pages) */}
              {insights && (
                <section className="grid grid-cols-2 xl:grid-cols-4 gap-3.5">
                  <Link
                    href="/topics"
                    target="_blank"
                    className="text-left rounded-2xl border border-white/[0.08] bg-brand-card/80 hover:border-white/[0.2] hover:bg-brand-card p-4 transition group block"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] font-medium text-brand-muted">
                        DSA / SQL Problems
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-neutral-500 group-hover:text-brand-red transition" />
                    </div>
                    <p className="text-xl font-bold text-white tabular-nums mt-1.5">
                      {insights.dsa.totalProblems} / {insights.sql.totalProblems}
                    </p>
                    <p className="text-[11px] text-brand-subtle mt-0.5">
                      {insights.dsa.codeSubmissionsTotal + insights.sql.submissionsTotal} submissions
                    </p>
                  </Link>

                  {[
                    {
                      label: "Active Learners",
                      value: insights.learning.learnersWithScore,
                      sub: `${insights.dailyChallenge.todayCompletions} completed daily today`,
                      icon: GraduationCap,
                      tab: "LEARNING" as TabKey,
                    },
                    {
                      label: "Certificates Issued",
                      value: insights.certificates.totalIssued,
                      sub: `${insights.certificates.withUserKeyCount} key-locked`,
                      icon: Award,
                      tab: "CERTIFICATES" as TabKey,
                    },
                    {
                      label: "Job Alerts Live",
                      value: insights.jobs.publishedCount,
                      sub: `${insights.jobs.draftCount} draft(s)`,
                      icon: Briefcase,
                      tab: "JOB_ALERTS" as TabKey,
                    },
                  ].map((tile) => {
                    const Icon = tile.icon;
                    return (
                      <button
                        key={tile.label}
                        type="button"
                        onClick={() => handleSelectTab(tile.tab)}
                        className="text-left rounded-2xl border border-white/[0.08] bg-brand-card/80 hover:border-white/[0.2] hover:bg-brand-card p-4 transition group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-medium text-brand-muted">
                            {tile.label}
                          </span>
                          <Icon className="h-4 w-4 text-neutral-500 group-hover:text-brand-red transition" />
                        </div>
                        <p className="text-xl font-bold text-white tabular-nums mt-1.5">
                          {tile.value}
                        </p>
                        <p className="text-[11px] text-brand-subtle mt-0.5">{tile.sub}</p>
                      </button>
                    );
                  })}
                </section>
              )}

              {/* Visual Breakdown Row */}
              <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-semibold text-white">Membership Distribution</h2>
                      <p className="text-xs text-brand-muted">Registered accounts by tier</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectTab("MEMBERSHIPS")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand-red hover:text-brand-redLight"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden flex">
                    {activePlusPct > 0 && (
                      <div className="h-full bg-brand-red" style={{ width: `${activePlusPct}%` }} />
                    )}
                    {expiredPct > 0 && (
                      <div className="h-full bg-amber-400/80" style={{ width: `${expiredPct}%` }} />
                    )}
                    {normalPct > 0 && (
                      <div className="h-full bg-neutral-600" style={{ width: `${normalPct}%` }} />
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { label: "Active Plus", value: activePlusCount, sub: `${activePlusPct}%`, dot: "bg-brand-red" },
                      { label: "Normal (Free)", value: normalUsersCount, sub: `${normalPct}%`, dot: "bg-neutral-500" },
                      { label: "Expired Plus", value: expiredPlusCount, sub: `${expiredPct}%`, dot: "bg-amber-400" },
                      { label: "Monthly Plans", value: monthlyPlansCount, sub: "Active", dot: "bg-sky-400" },
                      { label: "Yearly Plans", value: yearlyPlansCount, sub: "Active", dot: "bg-emerald-400" },
                      {
                        label: "Active Streaks",
                        value: insights ? insights.dailyChallenge.activeStreakUsers : "—",
                        sub: "Daily Challenge",
                        dot: "bg-purple-400",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-white/[0.06] bg-brand-black/50 p-3 space-y-1"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                          <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                          <span className="truncate">{item.label}</span>
                        </div>
                        <p className="text-lg font-bold text-white tabular-nums">{item.value}</p>
                        <p className="text-[10.5px] text-brand-subtle">{item.sub}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-semibold text-white">Revenue Breakdown</h2>
                      <p className="text-xs text-brand-muted">
                        Verified paid membership revenue split
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectTab("ORDERS")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand-red hover:text-brand-redLight"
                    >
                      <span>Orders</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden flex">
                    {monthlyRevPct > 0 && (
                      <div className="h-full bg-sky-400" style={{ width: `${monthlyRevPct}%` }} />
                    )}
                    {yearlyRevPct > 0 && (
                      <div className="h-full bg-emerald-400" style={{ width: `${yearlyRevPct}%` }} />
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/[0.06] bg-brand-black/50 p-3.5 space-y-1">
                      <span className="text-[11px] text-neutral-400 block">Membership Revenue</span>
                      <p className="text-xl font-bold text-white tabular-nums">
                        {formatCurrency(membershipRevenue)}
                      </p>
                      <p className="text-[10.5px] text-brand-subtle">Verified Plus orders</p>
                    </div>
                    <div className="rounded-xl border border-white/[0.06] bg-brand-black/50 p-3.5 space-y-1">
                      <span className="text-[11px] text-neutral-400 block">Other Revenue</span>
                      <p className="text-xl font-bold text-white tabular-nums">
                        {formatCurrency(otherRevenue)}
                      </p>
                      <p className="text-[10.5px] text-brand-subtle">Printed &amp; digital</p>
                    </div>
                    <div className="rounded-xl border border-sky-500/20 bg-sky-500/[0.04] p-3.5 space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-sky-300">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-sky-400" />
                          Monthly Revenue
                        </span>
                        <span className="font-semibold tabular-nums">{monthlyRevPct}%</span>
                      </div>
                      <p className="text-xl font-bold text-white tabular-nums">
                        {formatCurrency(monthlyRevenue)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-3.5 space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-emerald-300">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          Yearly Revenue
                        </span>
                        <span className="font-semibold tabular-nums">{yearlyRevPct}%</span>
                      </div>
                      <p className="text-xl font-bold text-white tabular-nums">
                        {formatCurrency(yearlyRevenue)}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Recent Activity Row */}
              <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                    <h2 className="text-sm font-semibold text-white">Recent Orders</h2>
                    <button
                      type="button"
                      onClick={() => handleSelectTab("ORDERS")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand-red hover:text-brand-redLight"
                    >
                      <span>All ({ordersList.length})</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {ordersList.length === 0 ? (
                    <div className="py-10 text-center text-xs text-brand-muted">
                      <Package className="h-8 w-8 text-neutral-700 mx-auto mb-2" />
                      No orders placed yet.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {ordersList.slice(0, 5).map((ord) => {
                        const st = getPaymentStatusMeta(ord.paymentStatus);
                        return (
                          <div
                            key={ord.id}
                            className="rounded-xl border border-white/[0.06] bg-brand-black/50 p-3 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono text-xs font-semibold text-white">
                                  {ord.orderNumber}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${st.className}`}
                                >
                                  <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                  {st.label}
                                </span>
                              </div>
                              <p className="text-xs text-neutral-300 truncate">
                                {ord.customerName} &bull; {ord.customerEmail}
                              </p>
                            </div>
                            <span className="font-semibold text-sm text-emerald-400 tabular-nums shrink-0">
                              {formatCurrency(ord.totalAmount)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                    <h2 className="text-sm font-semibold text-white">Recently Joined Users</h2>
                    <button
                      type="button"
                      onClick={() => handleSelectTab("USERS")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand-red hover:text-brand-redLight"
                    >
                      <span>All ({usersList.length})</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {usersList.slice(0, 6).map((u) => {
                      const membership = getUserMembershipMeta(u);
                      return (
                        <div
                          key={u.id}
                          className="rounded-xl border border-white/[0.06] bg-brand-black/50 p-3 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <UserAvatar name={u.name} avatar={u.avatar} />
                            <div className="min-w-0">
                              <p className="text-xs sm:text-[13px] font-semibold text-white truncate">
                                {u.name}
                              </p>
                              <p className="text-[11px] text-brand-muted truncate">{u.email}</p>
                            </div>
                          </div>
                          <div className="text-right shrink-0 space-y-0.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${membership.badgeClass}`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${membership.dotClass}`} />
                              {membership.label}
                            </span>
                            <p className="text-[10.5px] text-brand-subtle">
                              {formatDate(u.createdAt)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ============================================================== */}
          {/* USERS                                                          */}
          {/* ============================================================== */}
          {activeTab === "USERS" && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-subtle" />
                  <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full rounded-xl border border-white/[0.1] bg-brand-black pl-9 pr-9 py-2 text-xs sm:text-[13px] text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red transition"
                  />
                  {userSearch && (
                    <button
                      type="button"
                      onClick={() => setUserSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                      aria-label="Clear user search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    aria-label="Filter by role"
                    value={userRoleFilter}
                    onChange={(e) => setUserRoleFilter(e.target.value as "ALL" | "ADMIN" | "USER")}
                    className="rounded-xl border border-white/[0.1] bg-brand-black px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red"
                  >
                    <option value="ALL">All Roles</option>
                    <option value="USER">Customers</option>
                    <option value="ADMIN">Admins</option>
                  </select>

                  <select
                    aria-label="Filter by membership"
                    value={userMembershipFilter}
                    onChange={(e) => setUserMembershipFilter(e.target.value as MembershipFilter)}
                    className="rounded-xl border border-white/[0.1] bg-brand-black px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red"
                  >
                    <option value="ALL">All Memberships</option>
                    <option value="PLUS_ACTIVE">Active Plus</option>
                    <option value="NORMAL">Normal (Free)</option>
                    <option value="PLUS_EXPIRED">Expired Plus</option>
                  </select>

                  {hasActiveUserFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setUserSearch("");
                        setUserRoleFilter("ALL");
                        setUserMembershipFilter("ALL");
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] px-3 py-2 text-xs font-medium text-neutral-300 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset</span>
                    </button>
                  )}

                  <span className="text-xs text-brand-muted tabular-nums pl-1">
                    {filteredUsers.length} of {usersList.length}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-brand-card overflow-hidden">
                {filteredUsers.length === 0 ? (
                  <div className="py-14 px-6 text-center space-y-2">
                    <Users className="h-9 w-9 text-neutral-700 mx-auto" />
                    <p className="text-sm font-semibold text-white">No users found</p>
                    <p className="text-xs text-brand-muted">
                      Try adjusting your search query or filters.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-brand-black/60 border-b border-white/[0.06] text-[11px] font-medium uppercase tracking-wider text-brand-muted">
                        <tr>
                          <th className="py-3.5 px-5">User</th>
                          <th className="py-3.5 px-4">Role</th>
                          <th className="py-3.5 px-4">Membership</th>
                          <th className="py-3.5 px-4 text-right">Progress Rows</th>
                          <th className="py-3.5 px-4 text-right">Orders</th>
                          <th className="py-3.5 px-4">Registered</th>
                          <th className="py-3.5 px-5">Last Activity</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.05]">
                        {filteredUsers.map((u) => {
                          const membership = getUserMembershipMeta(u);
                          const totalOrders =
                            (u._count?.printedOrders || 0) + (u._count?.purchases || 0);
                          const progressCount = u._count?.progress || 0;
                          return (
                            <tr key={u.id} className="hover:bg-white/[0.025] transition">
                              <td className="py-3.5 px-5">
                                <div className="flex items-center gap-3 min-w-[200px]">
                                  <UserAvatar name={u.name} avatar={u.avatar} />
                                  <div className="min-w-0">
                                    <span className="font-semibold text-white block truncate max-w-[220px]">
                                      {u.name}
                                    </span>
                                    <span className="text-[11px] text-brand-muted block truncate max-w-[220px]">
                                      {u.email}
                                    </span>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 whitespace-nowrap">
                                <span
                                  className={`inline-flex rounded-md border px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide ${
                                    u.role === "ADMIN"
                                      ? "border-brand-red/35 bg-brand-red/15 text-red-300"
                                      : "border-white/[0.1] bg-white/[0.04] text-neutral-300"
                                  }`}
                                >
                                  {u.role === "ADMIN" ? "Admin" : "Customer"}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 whitespace-nowrap">
                                <div className="space-y-0.5">
                                  <span
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${membership.badgeClass}`}
                                  >
                                    <span
                                      className={`h-1.5 w-1.5 rounded-full ${membership.dotClass}`}
                                    />
                                    {membership.label}
                                  </span>
                                  {membership.sublabel && (
                                    <p className="text-[10.5px] text-brand-subtle pl-1">
                                      {membership.sublabel}
                                    </p>
                                  )}
                                </div>
                              </td>
                              <td className="py-3.5 px-4 text-right whitespace-nowrap tabular-nums">
                                {progressCount > 0 ? (
                                  <span className="inline-flex items-center gap-1 font-medium text-neutral-200">
                                    <BookOpen className="h-3.5 w-3.5 text-brand-subtle" />
                                    {progressCount}
                                  </span>
                                ) : (
                                  <span className="text-brand-subtle">0</span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-right whitespace-nowrap tabular-nums font-semibold">
                                {totalOrders > 0 ? (
                                  <span className="text-emerald-400">{totalOrders}</span>
                                ) : (
                                  <span className="text-brand-subtle font-normal">0</span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 whitespace-nowrap text-brand-muted">
                                {formatDate(u.createdAt)}
                              </td>
                              <td className="py-3.5 px-5 whitespace-nowrap text-brand-muted">
                                {u.updatedAt ? formatDate(u.updatedAt) : "—"}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* MEMBERSHIPS                                                    */}
          {/* ============================================================== */}
          {activeTab === "MEMBERSHIPS" && <AdminMembershipsSection users={usersList} />}

          {/* ============================================================== */}
          {/* PAYMENTS & REVENUE                                             */}
          {/* ============================================================== */}
          {activeTab === "ORDERS" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-white/[0.08] bg-brand-card px-4 py-3">
                  <span className="text-[11px] text-brand-muted block">Matching Orders</span>
                  <span className="text-lg font-bold text-white tabular-nums mt-0.5 block">
                    {filteredOrders.length}
                  </span>
                </div>
                <div className="rounded-xl border border-emerald-500/25 bg-brand-card px-4 py-3">
                  <span className="text-[11px] text-emerald-300 block">Paid Revenue</span>
                  <span className="text-lg font-bold text-white tabular-nums mt-0.5 block">
                    {formatCurrency(orderSummary.paidAmount)}
                  </span>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-brand-card px-4 py-3">
                  <span className="text-[11px] text-brand-muted block">Paid / Pending</span>
                  <span className="text-lg font-bold text-white tabular-nums mt-0.5 block">
                    <span className="text-emerald-400">{orderSummary.paid}</span>
                    <span className="text-brand-subtle mx-1">/</span>
                    <span className="text-amber-400">{orderSummary.pending}</span>
                  </span>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-brand-card px-4 py-3">
                  <span className="text-[11px] text-brand-muted block">Failed / Refunded</span>
                  <span className="text-lg font-bold text-white tabular-nums mt-0.5 block">
                    <span className="text-red-400">{orderSummary.failed}</span>
                    <span className="text-brand-subtle mx-1">/</span>
                    <span className="text-purple-400">{orderSummary.refunded}</span>
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-subtle" />
                  <input
                    type="text"
                    placeholder="Search by customer, email, order #, or payment ID..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    className="w-full rounded-xl border border-white/[0.1] bg-brand-black pl-9 pr-9 py-2 text-xs sm:text-[13px] text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red transition"
                  />
                  {orderSearch && (
                    <button
                      type="button"
                      onClick={() => setOrderSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                      aria-label="Clear order search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    aria-label="Filter by membership plan"
                    value={orderPlanFilter}
                    onChange={(e) => setOrderPlanFilter(e.target.value)}
                    className="rounded-xl border border-white/[0.1] bg-brand-black px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red"
                  >
                    <option value="ALL">All Plans</option>
                    <option value="YEARLY">Yearly Plan</option>
                    <option value="MONTHLY">Monthly Plan</option>
                  </select>

                  <select
                    aria-label="Filter by payment status"
                    value={orderPaymentFilter}
                    onChange={(e) => setOrderPaymentFilter(e.target.value)}
                    className="rounded-xl border border-white/[0.1] bg-brand-black px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="COMPLETED">Paid / Completed</option>
                    <option value="PENDING">Pending</option>
                    <option value="FAILED">Failed</option>
                    <option value="REFUNDED">Refunded</option>
                  </select>

                  {hasActiveOrderFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setOrderSearch("");
                        setOrderPlanFilter("ALL");
                        setOrderPaymentFilter("ALL");
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] px-3 py-2 text-xs font-medium text-neutral-300 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-14 text-center space-y-2">
                  <CreditCard className="h-9 w-9 text-neutral-700 mx-auto" />
                  <p className="text-sm font-semibold text-white">
                    {ordersList.length === 0
                      ? "No membership orders yet"
                      : "No orders match your filters"}
                  </p>
                  <p className="text-xs text-brand-muted">
                    {ordersList.length === 0
                      ? "Membership and payment records will appear here automatically."
                      : "Try clearing or adjusting your search criteria."}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredOrders.map((ord) => {
                    const isCopied = copiedId === ord.id;
                    const st = getPaymentStatusMeta(ord.paymentStatus);

                    return (
                      <article
                        key={ord.id}
                        className="rounded-2xl border border-white/[0.08] bg-brand-card overflow-hidden hover:border-white/[0.14] transition"
                      >
                        <div className="px-4 sm:px-5 py-3 border-b border-white/[0.06] bg-brand-black/40 flex flex-wrap items-center justify-between gap-2.5">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="font-mono text-xs sm:text-[13px] font-bold text-white bg-white/[0.05] border border-white/[0.1] rounded-lg px-2.5 py-1">
                              {ord.orderNumber}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs text-brand-muted">
                              <Clock className="h-3.5 w-3.5 text-brand-subtle" />
                              {formatDateTime(ord.createdAt)}
                            </span>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${st.className}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                            {st.label}
                          </span>
                        </div>

                        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
                          <div className="space-y-1 min-w-0">
                            <span className="text-[10.5px] font-medium uppercase tracking-wider text-brand-subtle block">
                              Subscriber
                            </span>
                            <p className="text-sm font-semibold text-white truncate">
                              {ord.customerName}
                            </p>
                            <a
                              href={`mailto:${ord.customerEmail}`}
                              className="inline-flex items-center gap-1.5 text-xs text-brand-muted hover:text-white max-w-full"
                            >
                              <Mail className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
                              <span className="truncate">{ord.customerEmail}</span>
                            </a>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10.5px] font-medium uppercase tracking-wider text-brand-subtle block">
                              Plan
                            </span>
                            <p className="text-sm font-semibold text-white">
                              {ord.membershipPlan === "YEARLY"
                                ? "Yearly Membership"
                                : ord.membershipPlan === "MONTHLY"
                                  ? "Monthly Membership"
                                  : ord.productTitle}
                            </p>
                            <span className="inline-flex rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[10.5px] font-medium text-neutral-300">
                              {ord.membershipPlan === "YEARLY" ? "365-Day Access" : "30-Day Access"}
                            </span>
                          </div>

                          <div className="space-y-0.5">
                            <span className="text-[10.5px] font-medium uppercase tracking-wider text-brand-subtle block">
                              Amount
                            </span>
                            <p className="text-xl font-bold text-emerald-400 tabular-nums">
                              {formatCurrency(ord.totalAmount)}
                            </p>
                            <p className="text-[11px] text-brand-subtle">INR (₹)</p>
                          </div>

                          <div className="space-y-1 min-w-0">
                            <span className="text-[10.5px] font-medium uppercase tracking-wider text-brand-subtle block">
                              Payment Reference
                            </span>
                            {ord.razorpayPaymentId ? (
                              <div className="flex items-center gap-1.5">
                                <code className="text-[11.5px] font-mono text-neutral-200 bg-brand-black border border-white/[0.08] rounded-lg px-2 py-1 truncate max-w-[190px]">
                                  {ord.razorpayPaymentId}
                                </code>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(ord.id, ord.razorpayPaymentId || "")}
                                  className="p-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.1] text-neutral-400 hover:text-white shrink-0"
                                  title="Copy Payment ID"
                                  aria-label="Copy Payment ID"
                                >
                                  {isCopied ? (
                                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                                  ) : (
                                    <Copy className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              </div>
                            ) : ord.isManualGrant ? (
                              <span className="inline-flex items-center gap-1.5 rounded-md border border-brand-red/30 bg-brand-red/10 px-2.5 py-1 text-xs font-semibold text-red-300">
                                <Shield className="h-3 w-3" />
                                Admin Granted
                              </span>
                            ) : (
                              <span className="text-xs text-neutral-500 italic">Not available</span>
                            )}
                            <p className="text-[11px] text-brand-subtle">
                              Method:{" "}
                              {ord.isManualGrant ? "Direct Grant" : ord.paymentMethod || "Razorpay"}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Verified Recent Transactions Quick Table */}
              {metrics?.recentMembershipOrders && metrics.recentMembershipOrders.length > 0 && (
                <section className="rounded-2xl border border-white/[0.08] bg-brand-card overflow-hidden">
                  <div className="px-5 py-4 border-b border-white/[0.06]">
                    <h2 className="text-sm font-semibold text-white">
                      Recent Verified Membership Transactions
                    </h2>
                    <p className="text-xs text-brand-muted">Latest completed paid subscriptions</p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-brand-black/50 border-b border-white/[0.06] text-[11px] font-medium uppercase tracking-wider text-brand-muted">
                        <tr>
                          <th className="py-3 px-5">Subscriber</th>
                          <th className="py-3 px-4">Plan</th>
                          <th className="py-3 px-4">Date</th>
                          <th className="py-3 px-5 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.05]">
                        {metrics.recentMembershipOrders.map((ord) => (
                          <tr key={ord.id} className="hover:bg-white/[0.02] transition">
                            <td className="py-3 px-5">
                              <span className="font-medium text-white block">
                                {ord.user?.name || "Customer"}
                              </span>
                              <span className="text-[11px] text-brand-muted">
                                {ord.user?.email || "—"}
                              </span>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span className="inline-flex rounded-md border border-brand-red/30 bg-brand-red/10 px-2 py-0.5 text-[10.5px] font-semibold uppercase text-red-300">
                                {ord.plan}
                              </span>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap text-brand-muted">
                              {formatDate(ord.createdAt)}
                            </td>
                            <td className="py-3 px-5 text-right font-semibold text-emerald-400 tabular-nums">
                              {formatCurrency(ord.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
          )}

          {/* ============================================================== */}
          {/* INSIGHTS-POWERED SECTIONS                                      */}
          {/* ============================================================== */}
          {hasVisitedJobs && (
            <div className={activeTab === "JOB_ALERTS" ? "block" : "hidden"}>
              <AdminJobAlertsTab />
            </div>
          )}

          {activeTab === "CERTIFICATES" &&
            (insights ? (
              <AdminCertificatesSection insights={insights} />
            ) : (
              <InsightsFallback onRetry={handleRefresh} />
            ))}

          {activeTab === "LEARNING" &&
            (insights ? (
              <AdminLearningSection insights={insights} />
            ) : (
              <InsightsFallback onRetry={handleRefresh} />
            ))}
        </main>
      </div>
    </div>
  );
}
