'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, RefreshCw } from 'lucide-react';
import { SERVICES } from '@/data/cms';

interface FormState {
  fullName: string;
  businessEmail: string;
  organizationName: string;
  serviceOfInterest: string;
  message: string;
  privacyAccepted: boolean;
  website: string;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  businessEmail: '',
  organizationName: '',
  serviceOfInterest: '',
  message: '',
  privacyAccepted: false,
  website: '',
};

export function ContactEnquiryForm({
  defaultService = '',
}: {
  defaultService?: string;
}) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    serviceOfInterest: defaultService,
  });
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setServerError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(
          data.error ||
            'Unable to submit your enquiry. Please verify your entries and try again.'
        );
        return;
      }

      setSubmittedRef(data.referenceId);
      setForm(INITIAL_STATE);
    } catch {
      setServerError(
        'A network interruption prevented submission. Your entries have been preserved—please retry.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div role="status" className="border border-hairline bg-paper p-8 sm:p-10 space-y-6">
        <div className="inline-flex h-10 w-10 items-center justify-center border border-teal/40 bg-teal-soft text-teal-deep">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div className="space-y-2">
          <p className="text-[11px] font-display uppercase tracking-[0.22em] text-teal-deep">
            Enquiry Logged
          </p>
          <h3 className="font-display text-2xl font-light text-ink">
            Thank you for contacting ICA Corp.
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-ink-secondary font-light">
            Your business enquiry has been securely recorded for review by our
            engineering and advisory team.
          </p>
        </div>

        <div className="border border-hairline bg-alabaster px-4 py-3 text-xs flex items-center justify-between">
          <span className="text-slate-muted uppercase tracking-wider">Reference ID</span>
          <span className="font-display font-medium text-teal-deep">
            {submittedRef}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-teal-deep transition-colors"
        >
          <RefreshCw className="h-4 w-4 text-teal" />
          <span>Submit another enquiry</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-hairline bg-paper p-7 sm:p-10 space-y-6"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Leave blank</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="border border-red-300 bg-red-50 p-4 flex items-start gap-3 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="fullName"
            className="block text-[11px] font-display uppercase tracking-[0.18em] text-ink-secondary"
          >
            Full Name <span className="text-teal-deep">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Alex Morgan"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className="w-full border border-hairline bg-alabaster/50 px-4 py-3 text-sm text-ink placeholder:text-slate-muted/70 focus:border-teal focus:bg-paper focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="text-xs text-red-600">{fieldErrors.fullName}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="businessEmail"
            className="block text-[11px] font-display uppercase tracking-[0.18em] text-ink-secondary"
          >
            Business Email <span className="text-teal-deep">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="name@enterprise.com"
            value={form.businessEmail}
            onChange={(e) =>
              setForm({ ...form, businessEmail: e.target.value })
            }
            aria-invalid={Boolean(fieldErrors.businessEmail)}
            className="w-full border border-hairline bg-alabaster/50 px-4 py-3 text-sm text-ink placeholder:text-slate-muted/70 focus:border-teal focus:bg-paper focus:outline-none"
          />
          {fieldErrors.businessEmail && (
            <p className="text-xs text-red-600">{fieldErrors.businessEmail}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="organizationName"
            className="block text-[11px] font-display uppercase tracking-[0.18em] text-ink-secondary"
          >
            Organization Name <span className="text-slate-muted">(Optional)</span>
          </label>
          <input
            id="organizationName"
            name="organizationName"
            type="text"
            autoComplete="organization"
            placeholder="Enterprise / Organization"
            value={form.organizationName}
            onChange={(e) =>
              setForm({ ...form, organizationName: e.target.value })
            }
            className="w-full border border-hairline bg-alabaster/50 px-4 py-3 text-sm text-ink placeholder:text-slate-muted/70 focus:border-teal focus:bg-paper focus:outline-none"
          />
          {fieldErrors.organizationName && (
            <p className="text-xs text-red-600">
              {fieldErrors.organizationName}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="serviceOfInterest"
            className="block text-[11px] font-display uppercase tracking-[0.18em] text-ink-secondary"
          >
            Service of Interest <span className="text-slate-muted">(Optional)</span>
          </label>
          <select
            id="serviceOfInterest"
            name="serviceOfInterest"
            value={form.serviceOfInterest}
            onChange={(e) =>
              setForm({ ...form, serviceOfInterest: e.target.value })
            }
            className="w-full border border-hairline bg-alabaster/50 px-4 py-3 text-sm text-ink focus:border-teal focus:bg-paper focus:outline-none"
          >
            <option value="">Select a domain or general inquiry</option>
            {SERVICES.map((srv) => (
              <option key={srv.slug} value={srv.title}>
                {srv.title}
              </option>
            ))}
            <option value="Cross-Platform Advisory">
              Cross-Platform Advisory
            </option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="message"
          className="block text-[11px] font-display uppercase tracking-[0.18em] text-ink-secondary"
        >
          Project Requirements / Message <span className="text-teal-deep">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Outline your technical environment, integration or modernization goals, and desired timeline..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(fieldErrors.message)}
          className="w-full border border-hairline bg-alabaster/50 px-4 py-3 text-sm text-ink placeholder:text-slate-muted/70 focus:border-teal focus:bg-paper focus:outline-none resize-y"
        />
        {fieldErrors.message && (
          <p className="text-xs text-red-600">{fieldErrors.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.privacyAccepted}
            onChange={(e) =>
              setForm({ ...form, privacyAccepted: e.target.checked })
            }
            className="mt-1 h-4 w-4 accent-[#38BFB2] border-hairline bg-paper"
          />
          <span className="text-xs leading-relaxed text-slate-muted">
            I acknowledge that my enquiry details will be processed solely to
            respond to this business request in accordance with the{' '}
            <Link
              href="/privacy"
              className="text-ink underline underline-offset-4 hover:text-teal-deep"
            >
              ICA Corp Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.privacyAccepted && (
          <p className="text-xs text-red-600">{fieldErrors.privacyAccepted}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 border border-midnight bg-midnight px-7 py-3.5 text-sm font-medium text-off-white transition-colors hover:border-deep-teal hover:bg-deep-teal disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Business Enquiry</span>
            <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}
