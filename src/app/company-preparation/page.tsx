import React from "react";
import type { Metadata } from "next";
import CompanyPreparationClient from "@/components/CompanyPreparationClient";

export const metadata: Metadata = {
  title: "Company Preparation | BeeNext",
  description:
    "Curated company-specific interview preparation, technical tracks, and question patterns for Infosys SP and DSE roles.",
};

export default function CompanyPreparationPage() {
  return <CompanyPreparationClient />;
}
