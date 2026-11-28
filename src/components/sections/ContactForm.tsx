"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { ContactApiResponse, ContactSubmissionPayload } from "@/types";
import { cn } from "@/lib/utils";

const INITIAL_FORM: ContactSubmissionPayload = {
  fullName: "",
  email: "",
  company: "",
  subject: "",
  message: "",
  website: "", // honeypot
};

export function ContactForm({ initialSubject = "" }: { initialSubject?: string }) {
  const [form, setForm] = useState<ContactSubmissionPayload>({
    ...INITIAL_FORM,
    subject: initialSubject,
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactSubmissionPayload, string>>
  >({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverResponse, setServerResponse] = useState<ContactApiResponse | null>(null);

  const validateClient = (): boolean => {
    const errors: Partial<Record<keyof ContactSubmissionPayload, string>> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please provide a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Please enter a brief subject (at least 3 characters).";
    }
    if (form.message.trim().length < 15) {
      errors.message = "Please provide at least 15 characters describing your inquiry.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerResponse(null);

    if (!validateClient()) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.success) {
        setStatus("error");
        setServerResponse(data);
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setStatus("success");
      setServerResponse(data);
      setFieldErrors({});
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setServerResponse({
        success: false,
        message:
          "Unable to reach the contact service right now. Please verify your connection or email us directly.",
      });
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-white/80 px-4 py-3 text-sm text-[#0b192c] placeholder:text-[#425975]/60 transition focus:outline-none focus:ring-2 focus:ring-sky-500 dark:bg-[#081327]/85 dark:text-slate-100 dark:placeholder:text-slate-500";

  return (
    <GlassCard hoverEffect={false} className="p-6 sm:p-8 lg:p-10">
      <h2 className="text-2xl font-semibold text-[#0b192c] dark:text-slate-50">
        Send an Inquiry
      </h2>
      <p className="mt-2 text-sm text-[#425975] dark:text-slate-300">
        All fields marked with <span className="text-[#155799] dark:text-sky-400">*</span> are
        validated both client-side and on our backend intake endpoint.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        {/* Honeypot anti-spam field (hidden from assistive tech & users) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-sm font-medium text-[#0b192c] dark:text-slate-200"
            >
              Full Name <span className="text-[#155799] dark:text-sky-400">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g., Alex Morgan"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className={cn(
                inputBase,
                fieldErrors.fullName
                  ? "border-red-500 dark:border-red-400"
                  : "border-[#155799]/20 dark:border-sky-400/20"
              )}
            />
            {fieldErrors.fullName && (
              <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-[#0b192c] dark:text-slate-200"
            >
              Email Address <span className="text-[#155799] dark:text-sky-400">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@organization.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={cn(
                inputBase,
                fieldErrors.email
                  ? "border-red-500 dark:border-red-400"
                  : "border-[#155799]/20 dark:border-sky-400/20"
              )}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="company"
              className="mb-1.5 block text-sm font-medium text-[#0b192c] dark:text-slate-200"
            >
              Organization / Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Optional"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className={cn(inputBase, "border-[#155799]/20 dark:border-sky-400/20")}
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="mb-1.5 block text-sm font-medium text-[#0b192c] dark:text-slate-200"
            >
              Subject <span className="text-[#155799] dark:text-sky-400">*</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="Project scoping, architecture advisory, etc."
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className={cn(
                inputBase,
                fieldErrors.subject
                  ? "border-red-500 dark:border-red-400"
                  : "border-[#155799]/20 dark:border-sky-400/20"
              )}
            />
            {fieldErrors.subject && (
              <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                {fieldErrors.subject}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-medium text-[#0b192c] dark:text-slate-200"
          >
            Message <span className="text-[#155799] dark:text-sky-400">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Describe your objectives, scope, timeline, or technical questions..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={cn(
              inputBase,
              "resize-y",
              fieldErrors.message
                ? "border-red-500 dark:border-red-400"
                : "border-[#155799]/20 dark:border-sky-400/20"
            )}
          />
          {fieldErrors.message && (
            <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.message}
            </p>
          )}
        </div>

        {/* Status Alert */}
        {status === "success" && serverResponse && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-4 text-sm text-emerald-900 dark:border-emerald-400/30 dark:text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-semibold">Inquiry Received</p>
              <p className="mt-1">{serverResponse.message}</p>
              {serverResponse.referenceId && (
                <p className="font-mono-tech mt-2 text-xs opacity-90">
                  Reference ID: {serverResponse.referenceId}
                </p>
              )}
            </div>
          </div>
        )}

        {status === "error" && serverResponse && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-600/30 bg-red-500/10 p-4 text-sm text-red-900 dark:border-red-400/30 dark:text-red-200"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <p className="font-semibold">Submission Failed</p>
              <p className="mt-1">{serverResponse.message}</p>
            </div>
          </div>
        )}

        <div className="pt-2">
          <MagneticButton
            type="submit"
            disabled={status === "submitting"}
            variant="primary"
            size="lg"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Submitting Inquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Inquiry</span>
                <Send className="h-4 w-4" />
              </>
            )}
          </MagneticButton>
        </div>
      </form>
    </GlassCard>
  );
}
