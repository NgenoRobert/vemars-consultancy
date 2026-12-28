"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Circle, Filter } from "lucide-react";

const deadlines = [
  { date: "9th", title: "PAYE", description: "Remit PAYE deducted from employees in the previous month.", category: "Payroll" },
  { date: "9th", title: "NSSF contributions", description: "Submit and remit monthly NSSF contributions.", category: "Payroll" },
  { date: "9th", title: "SHIF contributions", description: "Remit employee and employer SHIF contributions.", category: "Payroll" },
  { date: "9th", title: "Affordable Housing Levy", description: "File and remit the monthly levy for the previous month.", category: "Payroll" },
  { date: "15th of every month", title: "HELB loan deductions", description: "Employers should submit the monthly deduction list and remit the previous month's student loan deductions to the Higher Education Loans Board (HELB) for affected employees.", category: "Payroll", guidance: "https://www.helb.co.ke/faqs/employers-faqs/" },
  { date: "20th", title: "VAT", description: "File the monthly VAT return and pay any tax due.", category: "KRA taxes" },
  { date: "20th", title: "Turnover Tax (TOT)", description: "File and pay TOT for the previous month, where applicable.", category: "KRA taxes" },
  { date: "20th", title: "Monthly Rental Income (MRI)", description: "File and pay monthly rental income tax, where applicable.", category: "KRA taxes" },
  { date: "20th", title: "Withholding Tax", description: "Remit tax withheld on qualifying payments.", category: "KRA taxes" },
  { date: "30 June", title: "Individual income tax return", description: "File the prior year individual income tax return (ITR) by 30 June.", category: "Annual returns" },
  { date: "Year-end + 6 months", title: "Company income tax return", description: "A company return is generally due within six months after its accounting period ends.", category: "Annual returns" },
];

const categories = ["All deadlines", "Payroll", "KRA taxes", "Annual returns"];

export function TaxChecklist() {
  const [category, setCategory] = useState("All deadlines");
  const [completed, setCompleted] = useState<string[]>([]);
  const visible = useMemo(
    () => deadlines.filter((item) => category === "All deadlines" || item.category === category),
    [category],
  );

  function toggle(title: string) {
    setCompleted((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
  }

  return (
    <>
      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2" aria-label="Filter deadlines">
        <Filter size={16} className="mr-1 shrink-0 text-slate-400" aria-hidden="true" />
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${category === item ? "border-navy bg-navy text-white" : "border-slate-200 bg-white text-slate-600 hover:border-emerald hover:text-emerald"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {visible.map((item) => {
          const isComplete = completed.includes(item.title);
          return (
            <article key={item.title} className={`flex gap-4 rounded-2xl border p-4 transition sm:items-center sm:p-5 ${isComplete ? "border-emerald-100 bg-emerald-50/60" : "border-slate-200 bg-white"}`}>
              <button
                type="button"
                onClick={() => toggle(item.title)}
                aria-label={`${isComplete ? "Mark incomplete" : "Mark complete"}: ${item.title}`}
                aria-pressed={isComplete}
                className={`mt-1 shrink-0 ${isComplete ? "text-emerald" : "text-slate-300 hover:text-emerald"}`}
              >
                {isComplete ? <Check size={21} /> : <Circle size={21} />}
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-800">{item.date}</span>
                  <span className="text-[.68rem] font-bold uppercase tracking-wider text-slate-400">{item.category}</span>
                </div>
                <h3 className={`mt-2 font-bold ${isComplete ? "text-slate-500 line-through" : "text-navy"}`}>{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                {item.guidance && <a href={item.guidance} className="text-sm font-semibold text-teal-800 underline">HELB employer guidance</a>}
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(item.category === "Payroll" ? "Payroll & statutory compliance" : "KRA tax filing")}`}
                className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-emerald hover:text-emerald-800 sm:inline-flex"
              >
                Get help <ArrowRight size={15} />
              </Link>
            </article>
          );
        })}
      </div>
      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Deadlines are a general guide and may change with legislation or agency guidance. Confirm your obligations and deadlines with the relevant statutory body.
      </div>
      <Link className="button-primary mt-6" href="/contact?service=KRA%20tax%20filing">
        Get help filing <CalendarDays size={16} aria-hidden="true" />
      </Link>
    </>
  );
}
