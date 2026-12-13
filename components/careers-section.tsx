"use client";

import { FormEvent, useRef, useState } from "react";
import { ArrowRight, BriefcaseBusiness, CheckCircle2, CircleAlert, X } from "lucide-react";
import { track } from "@vercel/analytics";
import { careerRoles } from "@/lib/career-roles";

type SubmissionStatus = "idle" | "submitting" | "sent" | "error";
const openApplicationRole = {
  title: "Open application",
  department: "Open application",
  workMode: "Flexible",
  summary: "Share your interests for future opportunities at Vemars.",
};

export function CareersSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedRole, setSelectedRole] = useState<(typeof careerRoles)[number] | typeof openApplicationRole | null>(null);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function openApplication(role: (typeof careerRoles)[number]) {
    setSelectedRole(role);
    setStatus("idle");
    setErrorMessage("");
    window.requestAnimationFrame(() => dialogRef.current?.showModal());
  }

  function openOpenApplication() {
    setSelectedRole(openApplicationRole);
    setStatus("idle");
    setErrorMessage("");
    window.requestAnimationFrame(() => dialogRef.current?.showModal());
  }

  function closeApplication() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setSelectedRole(null);
    setStatus("idle");
    setErrorMessage("");
  }

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedRole) {
      return;
    }

    const data = new FormData(event.currentTarget);
    const fields = {
      type: "application",
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      profileUrl: String(data.get("profileUrl") ?? "").trim(),
      role: selectedRole.title,
      website: String(data.get("website") ?? "").trim(),
    };

    setStatus("submitting");
    setErrorMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "We couldn't send your details. Please try again or email Vemars directly.";
        setErrorMessage(message);
        setStatus("error");
        return;
      }

      track("career_interest_submission");
      setStatus("sent");
    } catch {
      setErrorMessage("We couldn't connect to the application service. Please try again or email Vemars directly.");
      setStatus("error");
    }
  }

  return (
    <section className="section-pad bg-white" aria-labelledby="careers-heading">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Grow with us</span>
          <h2 id="careers-heading" className="mt-4 text-3xl font-extrabold tracking-[-.04em] text-navy sm:text-4xl">
            Join Our Team
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            We’re building a thoughtful, collaborative team that helps Kenyan businesses thrive. Explore the role examples below and register your interest in future opportunities.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {careerRoles.map((role) => (
            <article key={role.title} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald">
                  <BriefcaseBusiness size={20} aria-hidden="true" />
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{role.workMode}</span>
              </div>
              <p className="mt-5 text-xs font-extrabold uppercase tracking-[.12em] text-emerald">{role.department}</p>
              <h3 className="mt-2 text-lg font-bold text-navy">{role.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{role.summary}</p>
              <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold leading-5 text-amber-900">
                Example role only — not a current vacancy
              </p>
              <button
                type="button"
                className="button-secondary mt-5 w-full"
                onClick={() => openApplication(role)}
              >
                Register interest <ArrowRight size={16} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-paper p-5 text-center sm:p-6">
          <h3 className="font-bold text-navy">Don&apos;t see your role?</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            We welcome open applications from people who share our interest in helping Kenyan businesses grow.
          </p>
          <button type="button" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald hover:text-emerald-800" onClick={openOpenApplication}>
            Send an open application <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="career-dialog-title"
        aria-describedby="career-dialog-description"
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeApplication();
          }
        }}
        onClose={() => {
          setSelectedRole(null);
          setStatus("idle");
          setErrorMessage("");
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-navy shadow-2xl backdrop:bg-navy/50"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-5 sm:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.12em] text-emerald">Register your interest</p>
            <h2 id="career-dialog-title" className="mt-2 text-xl font-extrabold">
              {selectedRole?.title ?? "Open application"}
            </h2>
          </div>
          <button type="button" aria-label="Close application form" onClick={closeApplication} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-navy">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <p id="career-dialog-description" className="mb-5 rounded-xl bg-amber-50 p-3 text-sm leading-6 text-amber-950">
            These are example roles, not active vacancies. This form sends an expression of interest to Vemars for future opportunities; it is not an application for an open position. Your details are emailed to the firm and are not stored on this website.
          </p>

          {status === "sent" ? (
            <div className="rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900" role="status">
              <p className="flex items-start gap-2 font-semibold">
                <CheckCircle2 className="mt-1 shrink-0" size={18} />
                Your expression of interest has been sent to Vemars. Thank you.
              </p>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={submitApplication}>
              <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                <label>
                  Leave this field blank
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label className="block text-sm font-semibold text-slate-700">
                Full name <span className="text-emerald">*</span>
                <input className="form-field mt-2" name="name" autoComplete="name" maxLength={120} required autoFocus />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Email <span className="text-emerald">*</span>
                <input className="form-field mt-2" name="email" type="email" autoComplete="email" maxLength={254} required />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                LinkedIn or portfolio URL <span className="font-normal text-slate-500">(optional)</span>
                <input className="form-field mt-2" name="profileUrl" type="url" placeholder="https://" maxLength={500} />
                <span className="mt-1 block text-xs font-normal text-slate-500">If provided, use a secure https:// link.</span>
              </label>
              {status === "error" && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-950" role="alert">
                  <CircleAlert className="mt-1 shrink-0" size={17} />
                  <span>{errorMessage}</span>
                </div>
              )}
              {status === "error" && (
                <p className="text-sm font-semibold">
                  <a className="text-emerald underline underline-offset-4" href="mailto:info@vemarsconsultancy.co.ke">
                    Email Vemars directly
                  </a>
                </p>
              )}
              <button className="button-primary w-full" type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Submit expression of interest"}
                {status !== "submitting" && <ArrowRight size={16} aria-hidden="true" />}
              </button>
            </form>
          )}
          {status === "sent" && (
            <button type="button" className="button-secondary mt-5 w-full" onClick={closeApplication}>Close</button>
          )}
        </div>
      </dialog>
    </section>
  );
}
