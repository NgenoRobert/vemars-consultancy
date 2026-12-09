"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type LeadFormProps = {
  compact?: boolean;
  defaultService?: string;
};

const services = [
  "Bookkeeping & accounting",
  "KRA tax filing",
  "Payroll & statutory compliance",
  "Budgeting, cash flow & business plans",
  "Audit preparation & support",
  "Business website development",
  "A little bit of everything",
];

export function LeadForm({ compact = false, defaultService = "" }: LeadFormProps) {
  const [service, setService] = useState(defaultService);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get("service");
    if (requestedService && services.includes(requestedService)) {
      setService(requestedService);
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();
    const message = [
      "Hello Vemars Consultancy, I would like a free consultation.",
      `Name: ${name}`,
      `Business: ${business || "Not specified"}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service: ${service || "Not specified"}`,
      details ? `A little more about what I need: ${details}` : "",
    ].filter(Boolean).join("\n");
    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
    const url = number
      ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">
          Your name <span className="text-emerald">*</span>
          <input className="form-field mt-2" name="name" placeholder="e.g. Wanjiku Kamau" autoComplete="name" required />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Phone number <span className="text-emerald">*</span>
          <input className="form-field mt-2" type="tel" name="phone" placeholder="+254 7XX XXX XXX" autoComplete="tel" required />
        </label>
      </div>
      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-slate-700">
            Work email
            <input className="form-field mt-2" type="email" name="email" placeholder="you@business.co.ke" autoComplete="email" />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            Business or organisation
            <input className="form-field mt-2" name="business" placeholder="Your business name" autoComplete="organization" />
          </label>
        </div>
      )}
      <label className="block text-sm font-semibold text-slate-700">
        What can we help with? <span className="text-emerald">*</span>
        <select className="form-field mt-2" value={service} onChange={(event) => setService(event.target.value)} required>
          <option value="" disabled>Select a service</option>
          {services.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      {!compact && (
        <label className="block text-sm font-semibold text-slate-700">
          Anything else we should know?
          <textarea className="form-field mt-2 min-h-28 resize-y" name="details" placeholder="Tell us what’s on your mind…" rows={4} />
        </label>
      )}
      <button className="button-primary w-full sm:w-auto" type="submit">
        {compact ? "Request a call back" : "Send consultation request"} <ArrowRight size={16} aria-hidden="true" />
      </button>
      {sent && (
        <p className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-sm leading-6 text-emerald-800" role="status">
          <CheckCircle2 className="mt-1 shrink-0" size={17} /> Your message is ready in WhatsApp. Choose Vemars Consultancy to send it.
        </p>
      )}
      <p className="text-xs leading-5 text-slate-500">No obligation. Your details are only used to respond to your enquiry.</p>
    </form>
  );
}
