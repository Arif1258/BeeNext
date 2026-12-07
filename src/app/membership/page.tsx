import React from "react";
import type { Metadata } from "next";
import { getDeterministicMembershipsCount } from "@/lib/membership";
import MembershipClient from "@/components/MembershipClient";

export const metadata: Metadata = {
  title: "BeeNext Plus Membership - Unlock Execution, Solutions & Notes",
  description:
    "Upgrade to BeeNext Plus for live code execution in Monaco editor, hidden test case submissions, complete Brute Force and Optimal solutions, and all 5 CS notes libraries.",
};

// Static/ISR shell enables instant Next.js Link prefetching in Navbar;
// live user plan status resolves cleanly from AuthContext without blocking navigation.
export const revalidate = 3600;

export default function MembershipPage() {
  const initialTotalMemberships = getDeterministicMembershipsCount();

  return <MembershipClient initialTotalMemberships={initialTotalMemberships} />;
}
