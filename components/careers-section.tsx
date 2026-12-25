"use client";

import { FormEvent, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, CircleAlert, FileText } from "lucide-react";
import { track } from "@vercel/analytics";

type SubmissionStatus = "idle" | "submitting" | "sent" | "error";
const MAX_CV_SIZE = 4 * 1024 * 1024;

export function CareersSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const cv = formData.get("cv");

    if (cv instanceof File && cv.size > MAX_CV_SIZE) {
      setErrorMessage("Your CV must be 4 MB or smaller.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/career", {
        method: "POST",
        body: formData,
      });
      const result: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "We couldn't send your application. Please try again or email us directly.";
        setErrorMessage(message);
        setStatus("error");
        return;
      }

      track("career_application_submission");
      formRef.current?.reset();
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
          <h1 id="careers-heading" className="mt-4 text-3xl font-extrabold tracking-[-.04em] text-navy sm:text-4xl">
            Careers at Vemars
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            We’re building a thoughtful, collaborative team that helps Kenyan businesses thrive. Share a little about yourself and the role you’re interested in.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_12px_42px_rgba(15,23,42,.05)] sm:p-9">
          {status === "sent" ? (
            <div className="rounded-2xl bg-emerald-50 p-5 text-sm leading-6 text-emerald-900" role="status">
              <p className="flex items-start gap-2 font-semibold">
                <CheckCircle2 className="mt-1 shrink-0" size={18} />
                Your application has been sent to Vemars. Thank you for your interest.
              </p>
              <button type="button" className="mt-4 text-sm font-bold text-emerald underline underline-offset-4" onClick={() => setStatus("idle")}>
                Send another application
              </button>
            </div>
          ) : (
            <form ref={formRef} className="space-y-5" onSubmit={submitApplication}>
              <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                <label>
                  Leave this field blank
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <label className="block text-sm font-semibold text-slate-700">
                Position Interested In <span className="text-emerald">*</span>
                <input className="form-field mt-2" name="position" placeholder="Enter the role you’re interested in" maxLength={120} required />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Full name <span className="text-emerald">*</span>
                  <input className="form-field mt-2" name="fullName" autoComplete="name" placeholder="Your full name" maxLength={120} required />
                </label>
                <label className="block text-sm font-semibold text-slate-700">
                  Email address <span className="text-emerald">*</span>
                  <input className="form-field mt-2" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
                </label>
              </div>

              <label className="block text-sm font-semibold text-slate-700">
                Phone number <span className="text-emerald">*</span>
                <input className="form-field mt-2" name="phone" type="tel" autoComplete="tel" placeholder="+254 7XX XXX XXX" maxLength={30} pattern="[+0-9 ().-]{7,30}" required />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                CV <span className="text-emerald">*</span>
                <span className="mt-2 flex items-center gap-2 text-xs font-normal text-slate-500">
                  <FileText size={15} aria-hidden="true" /> PDF or DOCX, up to 4 MB
                </span>
                <input
                  className="form-field mt-2 file:mr-4 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-emerald-800"
                  name="cv"
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  required
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Message <span className="font-normal text-slate-500">(optional)</span>
                <textarea className="form-field mt-2 min-h-32 resize-y" name="message" rows={5} maxLength={2000} placeholder="Tell us a little about yourself and your experience…" />
              </label>

              {status === "error" && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950" role="alert">
                  <p className="flex items-start gap-2">
                    <CircleAlert className="mt-1 shrink-0" size={17} />
                    <span>{errorMessage}</span>
                  </p>
                  <a className="ml-6 mt-2 inline-block font-semibold underline underline-offset-4" href="mailto:info@vemarsconsultancy.co.ke">
                    Email Vemars directly
                  </a>
                </div>
              )}

              <p className="text-xs leading-5 text-slate-600">Your application and CV will be emailed to Vemars for recruitment review. Read our <a className="underline" href="/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a className="underline" href="/terms" target="_blank" rel="noopener">Terms of Service</a>.</p>
              <button className="button-primary w-full sm:w-auto" type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending application…" : "Submit application"}
                {status !== "submitting" && <ArrowRight size={16} aria-hidden="true" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
