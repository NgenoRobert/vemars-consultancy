import type { Metadata } from "next";
import { CalendarDays, Clock3, FileClock, Sparkles } from "lucide-react";
import { TaxChecklist } from "@/components/tax-checklist";

export const metadata: Metadata = {
  title: "Kenya Tax Calendar & Filing Deadlines",
  description: "Keep track of common Kenyan payroll, VAT and annual return due dates with the Vemars Consultancy interactive tax calendar.",
};

export default function TaxCalendarPage() {
  return (
    <>
      <section className="bg-navy px-5 py-16 text-white sm:py-20">
        <div className="container-wide">
          <span className="eyebrow !text-emerald-300">Your monthly compliance companion</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-[-.05em] sm:text-5xl">A calmer way to keep up with <span className="text-emerald-300">tax deadlines.</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">A practical reminder of common Kenyan filing dates—filter the list, tick off items and ask us for help when you need it.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide grid items-start gap-10 lg:grid-cols-[1fr_290px]">
          <div>
            <div className="mb-7 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
              <span className="flex items-center gap-2 font-semibold"><CalendarDays size={17} className="text-emerald" /> Monthly & annual reminders</span>
              <span className="hidden h-5 w-px bg-slate-200 sm:block" />
              <span className="flex items-center gap-2"><Clock3 size={16} className="text-emerald" /> Dates shown in Kenya time (EAT)</span>
            </div>
            <TaxChecklist />
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-28">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald"><FileClock size={21} /></span>
            <h2 className="mt-5 text-lg font-extrabold text-navy">Prefer someone else to track it?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">We can help organise your filing calendar, prepare returns and flag what needs attention before the due date.</p>
            <a className="button-primary mt-5 w-full" href="/contact?service=KRA%20tax%20filing">Get help filing <Sparkles size={16} /></a>
            <p className="mt-4 text-xs leading-5 text-slate-500">A calendar is a helpful prompt, not a substitute for checking your iTax account or personalised tax advice.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
