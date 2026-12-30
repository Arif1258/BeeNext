"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Briefcase,
  Plus,
  Search,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  MapPin,
  GraduationCap,
  AlertCircle,
  CheckCircle2,
  X,
  Loader2,
  RefreshCw,
  Copy,
  Check,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";

export type AdminJobStatus = "ALL" | "ACTIVE" | "DRAFT";

export interface AdminJobItem {
  id: string;
  companyName: string;
  role: string;
  batches: string;
  location: string;
  applyUrl: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

interface FormState {
  companyName: string;
  role: string;
  location: string;
  batches: string;
  applyUrl: string;
  isPublished: boolean;
}

const INITIAL_FORM: FormState = {
  companyName: "",
  role: "",
  location: "",
  batches: "",
  applyUrl: "",
  isPublished: true,
};

export default function AdminJobAlertsTab() {
  const [jobs, setJobs] = useState<AdminJobItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<AdminJobStatus>("ALL");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<AdminJobItem | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [formSaving, setFormSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Delete modal
  const [deletingJob, setDeletingJob] = useState<AdminJobItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Row action states
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchAdminJobs = async () => {
    try {
      const res = await fetch("/api/admin/jobs");
      if (!res.ok) {
        throw new Error("Failed to load admin jobs");
      }
      const data = await res.json();
      setJobs(data.jobs || []);
    } catch (err) {
      console.error("Admin fetch jobs failed:", err);
      setError("Failed to fetch job postings from server.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAdminJobs();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    setError(null);
    setSuccess(null);
    await fetchAdminJobs();
  };

  const handleOpenCreateModal = () => {
    setEditingJob(null);
    setForm(INITIAL_FORM);
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (job: AdminJobItem) => {
    setEditingJob(job);
    setForm({
      companyName: job.companyName || "",
      role: job.role || "",
      location: job.location || "",
      batches: job.batches || "",
      applyUrl: job.applyUrl || "",
      isPublished: job.isPublished,
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSaving(true);
    setFormError(null);

    if (!form.companyName.trim()) {
      setFormError("Company name is required.");
      setFormSaving(false);
      return;
    }
    if (!form.role.trim()) {
      setFormError("Job position is required.");
      setFormSaving(false);
      return;
    }
    if (!form.location.trim()) {
      setFormError("Job location is required.");
      setFormSaving(false);
      return;
    }
    if (!form.batches.trim()) {
      setFormError("Eligible batches are required (e.g. 2024, 2025, 2026).");
      setFormSaving(false);
      return;
    }
    if (!form.applyUrl.trim() || !/^https?:\/\/.+/i.test(form.applyUrl.trim())) {
      setFormError("Valid application URL starting with http:// or https:// is required.");
      setFormSaving(false);
      return;
    }

    try {
      const endpoint = editingJob ? `/api/admin/jobs/${editingJob.id}` : "/api/admin/jobs";
      const method = editingJob ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save job posting.");
      }

      setSuccess(
        editingJob
          ? `Updated job posting for "${form.companyName}".`
          : `Created new job posting for "${form.companyName}".`
      );
      setIsModalOpen(false);
      setEditingJob(null);
      await fetchAdminJobs();
    } catch (err: unknown) {
      console.error("Save job error:", err);
      setFormError(err instanceof Error ? err.message : "Failed to save job posting.");
    } finally {
      setFormSaving(false);
    }
  };

  const handleTogglePublish = async (job: AdminJobItem) => {
    setTogglingId(job.id);
    try {
      const res = await fetch(`/api/admin/jobs/${job.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !job.isPublished }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to toggle status");
      }
      setSuccess(
        `Job is now ${!job.isPublished ? "published (Active)" : "unpublished (Draft)"}.`
      );
      await fetchAdminJobs();
    } catch (err: unknown) {
      console.error("Toggle publish error:", err);
      setError(err instanceof Error ? err.message : "Could not toggle publish state.");
    } finally {
      setTogglingId(null);
    }
  };

  const handleDeleteJob = async () => {
    if (!deletingJob) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/jobs/${deletingJob.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete job posting");
      }
      setSuccess(`Deleted job posting: ${deletingJob.role} at ${deletingJob.companyName}.`);
      setDeletingJob(null);
      await fetchAdminJobs();
    } catch (err: unknown) {
      console.error("Delete job error:", err);
      setError(err instanceof Error ? err.message : "Failed to delete job posting.");
    } finally {
      setIsDeleting(false);
    }
  };

  const activeCount = useMemo(() => jobs.filter((j) => j.isPublished).length, [jobs]);
  const draftCount = jobs.length - activeCount;

  const filteredJobs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return jobs.filter((job) => {
      if (statusFilter === "ACTIVE" && !job.isPublished) return false;
      if (statusFilter === "DRAFT" && job.isPublished) return false;
      if (!q) return true;
      return (
        job.role.toLowerCase().includes(q) ||
        job.companyName.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.batches.toLowerCase().includes(q)
      );
    });
  }, [jobs, statusFilter, searchQuery]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-brand-red" />
              <span>Job Alerts Management</span>
            </h2>
            <span className="rounded-md border border-brand-red/30 bg-brand-red/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-red-300">
              Admin Only
            </span>
          </div>
          <p className="text-xs text-brand-muted">
            Post, edit, publish, and remove hiring opportunities shown on{" "}
            <span className="font-mono text-neutral-300">/job-alerts</span>.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-brand-black hover:border-white/[0.2] px-3 py-2 text-xs font-medium text-neutral-200 transition disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-neutral-400 ${refreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2 text-xs font-semibold text-white transition shadow-brand"
          >
            <Plus className="h-4 w-4" />
            <span>Post New Job</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {success && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{success}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="text-emerald-300/70 hover:text-emerald-200"
            aria-label="Dismiss success alert"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => setError(null)}
            className="text-red-300/70 hover:text-red-200"
            aria-label="Dismiss error alert"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search & Status Filter Toolbar */}
      <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-subtle" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by company, position, location, or batch..."
            className="w-full rounded-xl border border-white/[0.1] bg-brand-black pl-9 pr-9 py-2 text-xs sm:text-[13px] text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
              aria-label="Clear job search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
          {(
            [
              { key: "ALL", label: "All", count: jobs.length },
              { key: "ACTIVE", label: "Active", count: activeCount },
              { key: "DRAFT", label: "Drafts", count: draftCount },
            ] as const
          ).map((tab) => {
            const isSelected = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition ${
                  isSelected
                    ? "border-brand-red bg-brand-red/15 text-white"
                    : "border-white/[0.08] bg-brand-black text-brand-muted hover:text-white hover:border-white/[0.18]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums leading-none ${
                    isSelected ? "bg-brand-red text-white" : "bg-white/[0.06] text-neutral-400"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Postings List */}
      {loading ? (
        <div className="rounded-2xl border border-white/[0.08] bg-brand-card py-14 flex flex-col items-center justify-center gap-2">
          <Loader2 className="h-6 w-6 text-brand-red animate-spin" />
          <p className="text-xs text-brand-muted">Loading job postings...</p>
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-brand-card py-14 px-6 text-center space-y-3">
          <Briefcase className="h-9 w-9 text-neutral-700 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-white">No Job Postings Found</h3>
            <p className="text-xs text-brand-muted max-w-sm mx-auto">
              {jobs.length === 0
                ? "You haven't posted any job alerts yet. Add your first opportunity to get started."
                : "No job postings match your current search and status filter."}
            </p>
          </div>
          {jobs.length === 0 && (
            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2 text-xs font-semibold text-white transition"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create First Job</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredJobs.map((job) => {
            const isDraft = !job.isPublished;
            const isToggling = togglingId === job.id;

            return (
              <article
                key={job.id}
                className="rounded-2xl border border-white/[0.08] bg-brand-card p-4 sm:p-5 hover:border-white/[0.15] transition flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    {isDraft ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-0.5 text-[10.5px] font-semibold text-neutral-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" />
                        Draft
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Active
                      </span>
                    )}
                    <span className="text-xs font-semibold text-brand-red">
                      {job.companyName}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight truncate">
                    {job.role}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-neutral-300 flex-wrap">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-brand-subtle shrink-0" />
                      <span>{job.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5 text-brand-subtle shrink-0" />
                      <span>Batch: {job.batches}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 pt-0.5 text-xs">
                    <a
                      href={job.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-brand-black px-2.5 py-1 font-mono text-[11px] text-neutral-300 hover:text-white hover:border-white/[0.16] transition truncate max-w-xs sm:max-w-md"
                    >
                      <span className="truncate">{job.applyUrl}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-neutral-500" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(job.applyUrl);
                        setCopiedId(job.id);
                        setTimeout(() => setCopiedId((prev) => (prev === job.id ? null : prev)), 2000);
                      }}
                      className="p-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.1] text-neutral-400 hover:text-white transition"
                      title="Copy application link"
                      aria-label="Copy application link"
                    >
                      {copiedId === job.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-white/[0.06] flex-wrap">
                  <button
                    type="button"
                    onClick={() => handleTogglePublish(job)}
                    disabled={isToggling}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition disabled:opacity-60 ${
                      job.isPublished
                        ? "border-white/[0.1] bg-brand-black text-neutral-300 hover:border-amber-500/40 hover:text-amber-300"
                        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                    }`}
                    title={job.isPublished ? "Hide from public site" : "Publish to public site"}
                  >
                    {isToggling ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : job.isPublished ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                    <span>{job.isPublished ? "Unpublish" : "Publish"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(job)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-brand-black hover:border-white/[0.2] px-3 py-1.5 text-xs font-medium text-white transition"
                    title="Edit job details"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-neutral-400" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeletingJob(job)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 text-xs font-medium text-red-300 transition"
                    title="Delete job posting"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-2xl border border-white/[0.1] bg-brand-card p-5 sm:p-6 shadow-2xl my-6 space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-white/[0.06] pb-3.5">
              <div className="space-y-0.5">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-brand-red" />
                  <span>{editingJob ? "Edit Job Posting" : "Post New Job Alert"}</span>
                </h3>
                <p className="text-xs text-brand-muted">
                  {editingJob ? (
                    <span className="font-mono text-[11px]">ID: {editingJob.id}</span>
                  ) : (
                    "Provide position details and the official application link."
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.06] transition"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSaveJob} className="space-y-4 text-xs sm:text-[13px]">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300 block">
                  Company Name <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  placeholder="e.g. Google, Microsoft, Atlassian"
                  className="w-full rounded-xl border border-white/[0.1] bg-brand-black px-3.5 py-2.5 text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300 block">
                  Job Position <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="e.g. Software Development Engineer - I"
                  className="w-full rounded-xl border border-white/[0.1] bg-brand-black px-3.5 py-2.5 text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300 block">
                    Location <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Bengaluru / Remote"
                    className="w-full rounded-xl border border-white/[0.1] bg-brand-black px-3.5 py-2.5 text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300 block">
                    Eligible Batch <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.batches}
                    onChange={(e) => setForm({ ...form, batches: e.target.value })}
                    placeholder="e.g. 2024, 2025, 2026"
                    className="w-full rounded-xl border border-white/[0.1] bg-brand-black px-3.5 py-2.5 text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-neutral-300 block">
                  Official Application URL <span className="text-brand-red">*</span>
                </label>
                <input
                  type="url"
                  required
                  value={form.applyUrl}
                  onChange={(e) => setForm({ ...form, applyUrl: e.target.value })}
                  placeholder="https://careers.company.com/job/15345"
                  className="w-full rounded-xl border border-white/[0.1] bg-brand-black px-3.5 py-2.5 font-mono text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red transition"
                />
              </div>

              <label
                htmlFor="isPublishedCheck"
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-brand-black/60 px-3.5 py-2.5 text-xs text-neutral-300 cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  id="isPublishedCheck"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  className="h-4 w-4 rounded border-white/[0.2] accent-brand-red"
                />
                <span>Publish immediately (visible on /job-alerts)</span>
              </label>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-white/[0.1] bg-brand-black hover:border-white/[0.2] px-4 py-2 text-xs font-medium text-neutral-300 hover:text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSaving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2 text-xs font-semibold text-white transition shadow-brand disabled:opacity-60"
                >
                  {formSaving ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>{editingJob ? "Save Changes" : "Post Job Alert"}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-sm rounded-2xl border border-red-500/35 bg-brand-card p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 shrink-0">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Delete Job Posting</h3>
                <p className="text-xs text-brand-muted">Confirmation required</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-brand-black p-3.5 space-y-1 text-xs">
              <p className="text-neutral-300">
                Are you sure you want to permanently delete this job alert?
              </p>
              <p className="pt-0.5 font-semibold text-white truncate">
                {deletingJob.role} &bull; {deletingJob.companyName}
              </p>
              <p className="text-brand-subtle text-[11px]">This action cannot be undone.</p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDeletingJob(null)}
                className="rounded-xl border border-white/[0.1] bg-brand-black hover:border-white/[0.2] px-4 py-2 text-xs font-medium text-neutral-300 hover:text-white transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteJob}
                disabled={isDeleting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 hover:bg-red-700 px-4 py-2 text-xs font-semibold text-white transition disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Yes, Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
