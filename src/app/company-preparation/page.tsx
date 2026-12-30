import React from "react";
import type { Metadata } from "next";
import CompanyPreparationClient from "@/components/CompanyPreparationClient";

export const metadata: Metadata = {
  title: "Company Wise Preparation | BEENEXT>",
  description:
    "Curated company-wise interview preparation, coding assessments, and interview experiences for Infosys, TCS NQT, IBM, and Juspay.",
};

export default function CompanyPreparationPage() {
  return <CompanyPreparationClient />;
}
