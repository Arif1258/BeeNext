"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { formatDate, formatCurrency } from "@/lib/utils";
import {
  Calendar,
  AlertCircle,
  Crown,
  ReceiptText,
  ArrowRight,
} from "lucide-react";

export interface MembershipOrderItem {
  id: string;
  plan: "MONTHLY" | "YEARLY";
  amount: number;
  currency: string;
  status: string;
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  startsAt?: string | null;
  expiresAt?: string | null;
  createdAt: string;
}

type OrderFilter = "ALL" | "COMPLETED" | "PENDING" | "FAILED";

interface OrdersClientProps {
  initialMembershipOrders: MembershipOrderItem[];
  serverRenderedAt?: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export default function OrdersClient({
  initialMembershipOrders,
  serverRenderedAt,
  user,
}: OrdersClientProps) {
  const [filter, setFilter] = useState<OrderFilter>("ALL");
  const [error] = useState<string | null>(null);

  const referenceNowMs = useMemo(() => {
    const parsed = serverRenderedAt ? new Date(serverRenderedAt).getTime() : NaN;
    return Number.isFinite(parsed) ? parsed : Date.now();
  }, [serverRenderedAt]);

  const sortedOrders = useMemo(
    () =>
      [...initialMembershipOrders].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [initialMembershipOrders]
  );

  const counts = useMemo(
    () => ({
      ALL: sortedOrders.length,
      COMPLETED: sortedOrders.filter((o) => o.status === "COMPLETED").length,
      PENDING: sortedOrders.filter((o) => o.status === "PENDING").length,
      FAILED: sortedOrders.filter((o) => o.status === "FAILED").length,
    }),
    [sortedOrders]
  );

  const visibleOrders = useMemo(() => {
    if (filter === "ALL") return sortedOrders;
    return sortedOrders.filter((o) => o.status === filter);
  }, [sortedOrders, filter]);

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-emerald-950/60 border-emerald-800 text-emerald-400";
      case "FAILED":
        return "bg-red-950/60 border-red-800 text-red-400";
      case "REFUNDED":
        return "bg-blue-950/60 border-blue-800 text-blue-400";
      default:
        return "bg-amber-950/60 border-amber-800 text-amber-400";
    }
  };

  const formatPaymentStatus = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "Successful";
      case "FAILED":
        return "Failed";
      case "PENDING":
        return "Pending";
      case "REFUNDED":
        return "Refunded";
      default:
        return status;
    }
  };

  const getMembershipValidity = (order: MembershipOrderItem): "ACTIVE" | "EXPIRED" | null => {
    if (order.status !== "COMPLETED" || !order.expiresAt) return null;
    const expiryMs = new Date(order.expiresAt).getTime();
    if (Number.isNaN(expiryMs)) return null;
    return expiryMs > referenceNowMs ? "ACTIVE" : "EXPIRED";
  };

  const formatMembershipPlan = (plan: MembershipOrderItem["plan"]) =>
    plan === "YEARLY" ? "Yearly Plus" : "Monthly Plus";

  const filterOptions: Array<{ key: OrderFilter; label: string }> = [
    { key: "ALL", label: "All Payments" },
    { key: "COMPLETED", label: "Successful" },
    { key: "PENDING", label: "Pending" },
    { key: "FAILED", label: "Failed" },
  ];

  const getEmptyMessage = () => {
    switch (filter) {
      case "COMPLETED":
        return {
          title: "No successful membership payments yet.",
          desc: "Completed Monthly Plus and Yearly Plus purchases will appear here.",
        };
      case "PENDING":
        return {
          title: "No pending membership orders.",
          desc: "Unfinished payment attempts will appear here if any occur.",
        };
      case "FAILED":
        return {
          title: "No failed membership payments.",
          desc: "You have no failed membership transactions on record.",
        };
      default:
        return {
          title: "No membership purchases yet.",
          desc: "Upgrade to Monthly Plus or Yearly Plus to unlock full access. Your payment history will appear here.",
        };
    }
  };

  const emptyState = getEmptyMessage();

  return (
    <div className="min-h-screen bg-brand-black text-white py-12 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <div className="border-b border-brand-border pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-brand-red" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                My Orders
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400">
              View your BEE<span className="text-brand-red">NEXT&gt;</span> membership purchases and payment history for {user.name} ({user.email}).
            </p>
          </div>

          <Link
            href="/membership"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-brand-red text-neutral-300 hover:text-white text-xs font-mono font-medium transition-all self-start sm:self-auto"
          >
            <Crown className="h-3.5 w-3.5 text-brand-red" />
            <span>View Membership Plans</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Payment status filters">
          {filterOptions.map(({ key, label }) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(key)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-mono font-semibold transition-all ${
                  active
                    ? "border-brand-red bg-brand-red/15 text-white shadow-sm"
                    : "border-brand-border bg-brand-card text-neutral-400 hover:border-neutral-600 hover:text-white"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
                    active
                      ? "bg-brand-red/25 text-white"
                      : "bg-white/[0.06] text-neutral-400"
                  }`}
                >
                  {counts[key]}
                </span>
              </button>
            );
          })}
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-brand-redMuted border border-brand-red text-xs font-mono text-white flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-brand-red shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Empty State */}
        {visibleOrders.length === 0 ? (
          <div className="rounded-2xl border border-brand-border bg-brand-card p-12 text-center space-y-4 shadow-card max-w-xl mx-auto">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-500">
              <Crown className="h-8 w-8" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base sm:text-lg font-bold text-white">
                {emptyState.title}
              </h2>
              <p className="text-xs text-neutral-400 font-mono">
                {emptyState.desc}
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-all"
              >
                <Crown className="h-4 w-4" />
                <span>View Membership Plans</span>
              </Link>
            </div>
          </div>
        ) : (
          /* Membership Purchase History List (Latest First) */
          <div className="space-y-4">
            {visibleOrders.map((order) => {
              const validity = getMembershipValidity(order);
              const planLabel = formatMembershipPlan(order.plan);

              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-6 space-y-4 shadow-card font-mono text-xs hover:border-neutral-700 transition-colors"
                >
                  {/* Top Bar: Plan, Order ID, Status Badges */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-border/60 pb-3.5">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-brand-red/30 bg-brand-red/15 text-brand-red shrink-0">
                          <Crown className="h-3.5 w-3.5" />
                        </span>
                        <h2 className="text-sm sm:text-base font-bold text-white font-sans">
                          {planLabel} Membership
                        </h2>
                      </div>
                      <span className="text-neutral-400 text-[11px] block break-all">
                        Order ID:{" "}
                        <strong className="text-neutral-200">
                          {order.razorpayOrderId || order.id}
                        </strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap shrink-0">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${getPaymentStatusBadge(
                          order.status
                        )}`}
                      >
                        Payment: {formatPaymentStatus(order.status)}
                      </span>

                      {validity && (
                        <span
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${
                            validity === "ACTIVE"
                              ? "bg-emerald-950/60 border-emerald-800 text-emerald-400"
                              : "bg-neutral-900 border-neutral-700 text-neutral-400"
                          }`}
                        >
                          Status: {validity === "ACTIVE" ? "Active" : "Expired"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-[11px] text-neutral-300">
                    {/* Amount Paid */}
                    <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80">
                      <span className="text-neutral-500 block text-[10px] uppercase">
                        Amount Paid
                      </span>
                      <span className="text-base font-extrabold text-emerald-400 tabular-nums">
                        {formatCurrency(order.amount)}
                      </span>
                      <span className="text-neutral-500 text-[10px] block mt-0.5">
                        {planLabel}
                      </span>
                    </div>

                    {/* Purchase Date */}
                    <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80">
                      <span className="text-neutral-500 block text-[10px] uppercase">
                        Purchase Date
                      </span>
                      <span className="text-white font-bold text-xs flex items-center gap-1.5 mt-1">
                        <Calendar className="h-3.5 w-3.5 text-brand-red shrink-0" />
                        <span>{formatDate(order.createdAt)}</span>
                      </span>
                    </div>

                    {/* Membership Start Date */}
                    <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80">
                      <span className="text-neutral-500 block text-[10px] uppercase">
                        Start Date
                      </span>
                      <span className="text-white font-bold text-xs block mt-1">
                        {order.startsAt ? formatDate(order.startsAt) : "—"}
                      </span>
                    </div>

                    {/* Membership Expiry Date */}
                    <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80">
                      <span className="text-neutral-500 block text-[10px] uppercase">
                        Expiry Date
                      </span>
                      <span
                        className={`font-bold text-xs block mt-1 ${
                          validity === "EXPIRED" ? "text-neutral-400" : "text-white"
                        }`}
                      >
                        {order.expiresAt ? formatDate(order.expiresAt) : "—"}
                      </span>
                    </div>
                  </div>

                  {/* Transaction ID */}
                  <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80 flex items-start gap-2 text-neutral-300 text-[11px]">
                    <ReceiptText className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-neutral-500 block text-[10px] uppercase">
                        Transaction ID
                      </span>
                      <span className="text-neutral-200 block break-all">
                        {order.razorpayPaymentId || "Not available"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
