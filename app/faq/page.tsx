import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { plans } from "@/lib/plans";

export const metadata = {
  title: "Frequently asked questions",
  description: "Explore Vemars services, monthly accounting prices, consultation options and how to prepare for a confidential discussion.",
};

const groups = [
  {
    title: "Services",
    items: [
      ["What can Vemars help me with?", "We support bookkeeping, payroll, KRA filings, business planning, economic research, data analysis, website development and staff training.", "/services", "Browse all services"],
      ["Can you help with a survey or research project?", "Yes. We can help design a sample, review survey questions, clean data and interpret results. Tell us your research question, target population and deadline."],
      ["Can you help prepare for an audit?", "We reconcile balances, organise supporting documents and prepare schedules for your independent auditor. The auditor issues the audit opinion."],
    ],
  },
  {
    title: "Pricing",
    items: [
      ["How much does monthly accounting cost?", plans.map(plan => plan.name + " — " + plan.price + (plan.cadence ? " per month" : "")).join(". ") + ". The final fee depends on the work agreed.", "/#pricing", "Compare accounting plans"],
      ["How do I get a quote for a one-off project?", "Describe the output you need, the volume of work and your target date. For example, for a dashboard, tell us how many data sources you use and which indicators you want to track.", "/contact", "Request a quote"],
    ],
  },
  {
    title: "Getting started",
    items: [
      ["Is the initial consultation free?", "Yes. Use the contact form to request a free consultation. We discuss your priorities and agree on deliverables, timing and fees before paid work begins.", "/contact", "Request a free consultation"],
      ["Can we work together remotely?", "Yes. We support clients across Kenya remotely. In-person meetings are available by arrangement."],
      ["When can I reach the team?", "Our working hours are Monday to Friday, 8 am to 5 pm, and Saturday, 8 am to noon, East Africa Time."],
    ],
  },
  {
    title: "Confidentiality",
    items: [
      ["What information should I share in my first enquiry?", "A short description of the work is enough. Leave out passwords, PINs, bank details, employee records and identifiable survey responses."],
      ["What if my project involves sensitive records?", "Before sending files, discuss who will have access, how the files will be transferred and how long they will be kept. Mention any confidentiality agreement your organisation requires."],
    ],
  },
];

export default function FAQPage() {
  return <>
    <section className="bg-navy py-12 text-white">
      <div className="container-wide">
        <h1 className="text-4xl font-bold tracking-tight">Frequently asked questions</h1>
        <nav aria-label="FAQ topics" className="mt-6 flex flex-wrap gap-3">
          {groups.map(({title}, i) => <a key={title} href={"#topic-"+i} className="rounded-full border border-teal-200/50 px-4 py-2 text-sm hover:bg-teal-800">{title}</a>)}
        </nav>
      </div>
    </section>
    <div className="container-wide py-10">
      {groups.map(({title,items}, i) => (
        <section key={title} id={"topic-"+i} className="mb-9 grid scroll-mt-28 items-start gap-4 lg:grid-cols-[1fr_3fr]">
          <h2 className="text-xl font-bold text-navy">{title}</h2>
          <div className="divide-y rounded-xl border bg-white">
            {items.map(([question,answer,href,label]) => (
              <details key={question} className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-bold text-navy hover:text-teal-800">
                  {question}<ChevronDown aria-hidden="true" size={18} className="shrink-0 text-teal-800 group-open:rotate-180"/>
                </summary>
                <div className="px-5 pb-5 leading-7 text-slate-700">
                  <p>{answer}</p>
                  {href && <Link href={href} className="mt-3 inline-block font-semibold text-teal-800 underline">{label}</Link>}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}
      <Link className="button-primary" href="/contact">Ask another question</Link>
    </div>
  </>;
}
