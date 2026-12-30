import React from "react";
import type { Metadata } from "next";
import JobAlertsClient, { PublicJob } from "@/components/JobAlertsClient";
import { getCachedPublicJobListings } from "@/lib/jobStorage";

export const metadata: Metadata = {
  title: "Job Alerts & Tech Careers | BEENEXT>",
  description:
    "Explore curated software engineering jobs, internships, and off-campus recruitment drives. Apply directly through official verified company portals.",
};

export const revalidate = 300;

export default async function JobAlertsPage() {
  let initialJobs: PublicJob[] | undefined = undefined;
  try {
    const listings = await getCachedPublicJobListings();
    // Strictly sanitize to omit raw applyUrl on public SSR props
    initialJobs = listings.map((job) => ({
      id: job.id,
      companyName: job.companyName,
      companyLogo: job.companyLogo,
      role: job.role,
      jobType: job.jobType,
      batches: job.batches,
      qualifications: job.qualifications,
      experience: job.experience,
      location: job.location,
      description: job.description,
      deadline: job.deadline,
      createdAt: job.createdAt,
    }));
  } catch {
    // Fall back gracefully to client fetch if DB is momentarily unavailable during build
  }

  return <JobAlertsClient initialJobs={initialJobs} />;
}
