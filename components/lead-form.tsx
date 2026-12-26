"use client";

import { appointmentDays, appointmentTimes } from "@/lib/appointments";
import { additionalServices } from "@/lib/additional-services";
import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, CircleAlert } from "lucide-react";
import { track } from "@vercel/analytics";
import { getWhatsAppUrl } from "@/lib/whatsapp";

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
  ...additionalServices.map(({ title }) => title),
  "A little bit of everything",
];

export function LeadForm({ compact = false, defaultService = "" }: LeadFormProps) {
  const [brief,setBrief] = useState("");
  const [appointment, setAppointment] = useState(false);
  const [day, setDay] = useState("");
  const [service, setService] = useState(defaultService);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [fallbackUrl, setFallbackUrl] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get("service");
    if (requestedService && services.includes(requestedService)) {
      setService(requestedService);
      const plan = params.get("plan");
      if (plan && requestedService === "Business plans & feasibility studies") setBrief("I would like a quote for a customised business plan for " + plan.slice(0,70) + ".");
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();
    const meeting = appointment ? { day, time: data.get("time"), mode: data.get("mode") } : undefined;
    const message = [
      meeting ? [day, meeting.time, "EAT", meeting.mode, "(pending confirmation)"].join(" ") : "",
      "Hello Vemars Consultancy, I would like a free consultation.",
      `Name: ${name}`,
      `Business: ${business || "Not specified"}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service: ${service || "Not specified"}`,
      details ? `A little more about what I need: ${details}` : "",
    ].filter(Boolean).join("\n");
    setFallbackUrl(getWhatsAppUrl(message));
    setErrorMessage("");
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, business, service, details, meeting }),
      });

      const result: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "We couldn't send your request right now. Please try WhatsApp or email us directly.";
        setErrorMessage(message);
        setStatus("error");
        return;
      }

      track("consultation_request");
      setStatus("sent");
    } catch {
      setErrorMessage("We couldn't connect to the email service. Please try WhatsApp or email us directly.");
      setStatus("error");
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Leave this field blank
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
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
            <input className="form-field mt-2" type="email" required={appointment} name="email" placeholder="you@business.co.ke" autoComplete="email" />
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
          <textarea className="form-field mt-2 min-h-28 resize-y" name="details" value={brief} onChange={e=>setBrief(e.target.value)} placeholder="Tell us what’s on your mind…" rows={4} />
        </label>
      )}
      {!compact && <fieldset className="space-y-3 rounded-xl bg-teal-50 p-4 text-sm text-navy">
        <label className="flex items-center gap-2 font-bold">
          <input type="checkbox" checked={appointment} onChange={e=>{setAppointment(e.target.checked);setDay("");setStatus("idle");}}/>
          Request an appointment
        </label>
        {appointment && <>
          <p>Choose a preferred 30-minute slot in East Africa Time. Enter your email above. Your appointment is pending until our team confirms by email.</p>
          <label className="block">Meeting format
            <select className="form-field mt-1" name="mode" required><option>Online</option><option>In person</option></select>
          </label>
          <label className="block">Preferred date
            <select className="form-field mt-1" required value={day} onChange={e=>setDay(e.target.value)}>
              <option value="">Choose a date</option>
              {appointmentDays().map(date=><option key={date} value={date}>{new Date(date).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",timeZone:"Africa/Nairobi"})}</option>)}
            </select>
          </label>
          <label className="block">Preferred time (EAT)
            <select key={day} className="form-field mt-1" name="time" required disabled={!day}>
              <option value="">Choose a time</option>
              {appointmentTimes(day).map(time=><option key={time}>{time}</option>)}
            </select>
          </label>
        </>}
      </fieldset>}
      <p className="text-xs leading-5 text-slate-600">Your details will be emailed to Vemars to handle your request. Read our <a className="underline" href="/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a className="underline" href="/terms" target="_blank" rel="noopener">Terms of Service</a>.</p>
      <button className="button-primary w-full sm:w-auto" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending request…" : compact ? "Request a call back" : appointment ? "Request appointment" : "Send consultation request"}
        {status !== "submitting" && <ArrowRight size={16} aria-hidden="true" />}
      </button>
      {status === "sent" && (
        <p className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-sm leading-6 text-emerald-800" role="status">
          <CheckCircle2 className="mt-1 shrink-0" size={17} /> {appointment ? "Request sent. Please wait for an email from Vemars confirming the time and meeting details." : "Thanks, your request has been sent to Vemars."}
        </p>
      )}
      {status === "error" && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950" role="alert">
          <p className="flex items-start gap-2">
            <CircleAlert className="mt-1 shrink-0" size={17} />
            <span>{errorMessage || "We couldn't send your request by email."} You can also use one of these alternatives:</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-4 pl-6 font-semibold">
            <a className="underline underline-offset-4" href={fallbackUrl} target="_blank" rel="noreferrer">Send your request via WhatsApp</a>
            <a className="underline underline-offset-4" href="mailto:info@vemarsconsultancy.co.ke">Email Vemars</a>
          </div>
        </div>
      )}
    </form>
  );
}
