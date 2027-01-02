"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { formatDate, formatCurrency } from "@/lib/utils";
import {
  Package,
  Truck,
  MapPin,
  Calendar,
  AlertCircle,
  ArrowRight,
  Crown,
  ReceiptText,
} from "lucide-react";

export interface PrintedOrderItem {
  id: string;
  orderNumber: string;
  productTitle: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  currency: string;
  paymentStatus: string;
  orderStatus: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  addressLine1: string;
  addressLine2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  trackingNumber?: string | null;
  carrier?: string | null;
  items?: any;
  createdAt: string;
}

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

type OrderFilter = "ALL" | "MEMBERSHIPS";

type UnifiedOrder =
  | { kind: "PRINTED"; createdAt: string; data: PrintedOrderItem }
  | { kind: "MEMBERSHIP"; createdAt: string; data: MembershipOrderItem };

interface OrdersClientProps {
  initialOrders: PrintedOrderItem[];
  initialMembershipOrders?: MembershipOrderItem[];
  serverRenderedAt?: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export default function OrdersClient({
  initialOrders,
  initialMembershipOrders = [],
  serverRenderedAt,
  user,
}: OrdersClientProps) {
  const [filter, setFilter] = useState<OrderFilter>("ALL");
  const [error] = useState<string | null>(null);

  const referenceNowMs = useMemo(() => {
    const parsed = serverRenderedAt ? new Date(serverRenderedAt).getTime() : NaN;
    return Number.isFinite(parsed) ? parsed : Date.now();
  }, [serverRenderedAt]);

  const allUnifiedOrders = useMemo<UnifiedOrder[]>(() => {
    const combined: UnifiedOrder[] = [
      ...initialOrders.map((data) => ({
        kind: "PRINTED" as const,
        createdAt: data.createdAt,
        data,
      })),
      ...initialMembershipOrders.map((data) => ({
        kind: "MEMBERSHIP" as const,
        createdAt: data.createdAt,
        data,
      })),
    ];

    return combined.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [initialOrders, initialMembershipOrders]);

  const visibleOrders = useMemo(() => {
    if (filter === "MEMBERSHIPS") {
      return allUnifiedOrders.filter((item) => item.kind === "MEMBERSHIP");
    }
    return allUnifiedOrders;
  }, [allUnifiedOrders, filter]);

  const getOrderStatusBadge = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-emerald-950/60 border-emerald-800 text-emerald-400";
      case "SHIPPED":
        return "bg-purple-950/60 border-purple-800 text-purple-400";
      case "DELIVERED":
        return "bg-blue-950/60 border-blue-800 text-blue-400";
      case "PROCESSING":
      case "PENDING":
        return "bg-amber-950/60 border-amber-800 text-amber-400";
      default:
        return "bg-neutral-900 border-neutral-700 text-neutral-300";
    }
  };

  const formatOrderStatus = (status: string) => {
    switch (status) {
      case "PENDING":
        return "Pending";
      case "CONFIRMED":
        return "Confirmed";
      case "PROCESSING":
        return "Processing";
      case "SHIPPED":
        return "Shipped";
      case "DELIVERED":
        return "Delivered";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status;
    }
  };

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

  return (
    <div className="min-h-screen bg-brand-black text-white py-12 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <div className="border-b border-brand-border pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-brand-red" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                My Orders
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400">
              View your BEE<span className="text-brand-red">NEXT&gt;</span> membership purchases and printed notes orders for {user.name} ({user.email}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/membership"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-brand-red text-neutral-300 hover:text-white text-xs font-mono font-medium transition-all"
            >
              <Crown className="h-3.5 w-3.5 text-brand-red" />
              <span>Membership</span>
            </Link>
            <Link
              href="/notes"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-brand-red text-neutral-300 hover:text-white text-xs font-mono font-medium transition-all"
            >
              <span>Browse DSA Notes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Order filters">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "ALL"}
            onClick={() => setFilter("ALL")}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-mono font-semibold transition-all ${
              filter === "ALL"
                ? "border-brand-red bg-brand-red/15 text-white shadow-sm"
                : "border-brand-border bg-brand-card text-neutral-400 hover:border-neutral-600 hover:text-white"
            }`}
          >
            <span>All Orders</span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
                filter === "ALL"
                  ? "bg-brand-red/25 text-white"
                  : "bg-white/[0.06] text-neutral-400"
              }`}
            >
              {allUnifiedOrders.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === "MEMBERSHIPS"}
            onClick={() => setFilter("MEMBERSHIPS")}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-mono font-semibold transition-all ${
              filter === "MEMBERSHIPS"
                ? "border-brand-red bg-brand-red/15 text-white shadow-sm"
                : "border-brand-border bg-brand-card text-neutral-400 hover:border-neutral-600 hover:text-white"
            }`}
          >
            <Crown className="h-3.5 w-3.5" />
            <span>Memberships</span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
                filter === "MEMBERSHIPS"
                  ? "bg-brand-red/25 text-white"
                  : "bg-white/[0.06] text-neutral-400"
              }`}
            >
              {initialMembershipOrders.length}
            </span>
          </button>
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
              {filter === "MEMBERSHIPS" ? (
                <Crown className="h-8 w-8" />
              ) : (
                <Package className="h-8 w-8" />
              )}
            </div>

            <div className="space-y-1.5">
              <h2 className="text-base sm:text-lg font-bold text-white">
                {filter === "MEMBERSHIPS"
                  ? "No membership purchases yet."
                  : "You haven't placed any orders yet."}
              </h2>
              <p className="text-xs text-neutral-400 font-mono">
                {filter === "MEMBERSHIPS"
                  ? "Upgrade to Monthly Plus or Yearly Plus to unlock full access."
                  : "Your membership purchases and physical printed notes orders will appear here."}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
              {filter === "MEMBERSHIPS" ? (
                <Link
                  href="/membership"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-all"
                >
                  <Crown className="h-4 w-4" />
                  <span>View Membership Plans</span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/membership"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-all"
                  >
                    <Crown className="h-4 w-4" />
                    <span>View Membership Plans</span>
                  </Link>
                  <Link
                    href="/notes"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-brand-red text-neutral-200 hover:text-white text-xs font-mono font-bold transition-all"
                  >
                    <Package className="h-4 w-4" />
                    <span>Browse DSA Notes</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        ) : (
          /* Unified Order History List (Latest First) */
          <div className="space-y-4">
            {visibleOrders.map((entry) => {
              if (entry.kind === "MEMBERSHIP") {
                const order = entry.data;
                const validity = getMembershipValidity(order);
                const planLabel = formatMembershipPlan(order.plan);

                return (
                  <div
                    key={`membership-${order.id}`}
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
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-red/10 border border-brand-red/25 text-brand-redLight uppercase">
                            Membership
                          </span>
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
              }

              const order = entry.data;
              return (
                <div
                  key={`printed-${order.id}`}
                  className="rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-6 space-y-4 shadow-card font-mono text-xs hover:border-neutral-700 transition-colors"
                >
                  {/* Order Top Bar: Title, Order ID, Status Badges */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-border/60 pb-3.5">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm sm:text-base font-bold text-white font-sans">
                          {order.productTitle}
                        </h2>
                        {order.quantity > 1 && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-900 border border-neutral-700 text-neutral-300">
                            Qty: {order.quantity}
                          </span>
                        )}
                      </div>
                      <span className="text-neutral-400 text-[11px] block">
                        Order ID: <strong className="text-neutral-200">{order.orderNumber}</strong>
                      </span>
                      {Array.isArray(order.items) && order.items.length > 0 && (
                        <div className="pt-1.5 space-y-1">
                          {order.items.map((it: any, i: number) => (
                            <div key={i} className="text-[11px] text-neutral-300 flex items-center gap-1.5">
                              <span className="text-brand-red">&bull;</span>
                              <span className="text-white font-medium">{it.title}</span>
                              {it.language && (
                                <span className="text-[10px] text-brand-red bg-brand-red/10 px-1 rounded border border-brand-red/20 font-bold">
                                  {it.language}
                                </span>
                              )}
                              <span className="text-neutral-400">&times; {it.quantity || 1}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Payment Status Badge */}
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${getPaymentStatusBadge(
                          order.paymentStatus
                        )}`}
                      >
                        Payment: {formatPaymentStatus(order.paymentStatus)}
                      </span>

                      {/* Delivery / Order Status Badge */}
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${getOrderStatusBadge(
                          order.orderStatus
                        )}`}
                      >
                        Delivery: {formatOrderStatus(order.orderStatus)}
                      </span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-[11px] text-neutral-300">
                    {/* Price Paid */}
                    <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80">
                      <span className="text-neutral-500 block text-[10px] uppercase">Price Paid</span>
                      <span className="text-base font-extrabold text-emerald-400">
                        {formatCurrency(order.totalAmount)}
                      </span>
                      <span className="text-neutral-500 text-[10px] block mt-0.5">Free Doorstep Shipping</span>
                    </div>

                    {/* Order Date */}
                    <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80">
                      <span className="text-neutral-500 block text-[10px] uppercase">Order Date</span>
                      <span className="text-white font-bold text-xs flex items-center gap-1.5 mt-1">
                        <Calendar className="h-3.5 w-3.5 text-brand-red" />
                        <span>{formatDate(order.createdAt)}</span>
                      </span>
                    </div>

                    {/* Customer Contact */}
                    <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80 sm:col-span-2 md:col-span-1">
                      <span className="text-neutral-500 block text-[10px] uppercase">Recipient</span>
                      <span className="text-white font-bold block truncate mt-1">
                        {order.customerName}
                      </span>
                      <span className="text-neutral-400 text-[10px] block truncate">
                        {order.customerPhone}
                      </span>
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div className="p-3 rounded-xl bg-brand-black border border-brand-border/80 flex items-start gap-2 text-neutral-300 text-[11px]">
                    <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <span className="text-neutral-500 block text-[10px] uppercase">Delivery Address</span>
                      <span className="text-neutral-200 block font-sans text-xs leading-relaxed">
                        {order.addressLine1}
                        {order.addressLine2 ? `, ${order.addressLine2}` : ""}, {order.city},{" "}
                        {order.state} - {order.postalCode}, {order.country}
                      </span>
                    </div>
                  </div>

                  {/* Tracking Information if available */}
                  {order.trackingNumber && (
                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-2 text-neutral-200 text-xs">
                      <Truck className="h-4 w-4 text-brand-red shrink-0" />
                      <span>
                        Courier: <strong className="text-white">{order.carrier || "Standard Courier"}</strong> • Tracking No: <strong className="text-white">{order.trackingNumber}</strong>
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
