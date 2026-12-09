import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Banknote, BookOpenCheck, Check, ClipboardCheck, FileCheck2, Globe2, ShieldCheck, TrendingUp, UsersRound } from "lucide-react";

export const metadata: Metadata = {
  title: "Accounting, Tax, Planning & Web Services in Kenya",
  description: "Explore Vemars Consultancy bookkeeping, KRA tax filing, payroll, budgeting, audit preparation and business website services in Kenya.",
};

const serviceSections = [
  {
    id: "bookkeeping",
    icon: BookOpenCheck,
    label: "01 / Clear, dependable records",
    title: "Bookkeeping & accounting",
    contactService: "Bookkeeping & accounting",
    intro: "Know where your business stands with records that are kept current, reconciled and ready to support better decisions.",
    deliverables: [
      "Daily or periodic transaction entry and coding",
      "Bank, M-PESA till and paybill reconciliations",
      "Accounts payable and receivable tracking",
      "Monthly trial balance and management reports",
      "Financial statements prepared with IFRS for SMEs in mind",
      "Year-end schedules and coordination with your auditor",
    ],
  },
  {
    id: "tax",
    icon: FileCheck2,
    label: "02 / KRA compliance without guesswork",
    title: "KRA tax filing & advisory",
    contactService: "KRA tax filing",
    intro: "We help you understand your obligations, keep an eye on filing dates and prepare accurate returns using the information available.",
    deliverables: [
      "VAT, PAYE and Withholding Tax returns",
      "Monthly Rental Income (MRI) and Turnover Tax (TOT)",
      "Individual income tax and company returns (IT1 / IT2C)",
      "eTIMS onboarding and practical invoicing guidance",
      "Tax Compliance Certificate application support",
      "Tax account reviews, notices and query support",
    ],
  },
  {
    id: "payroll",
    icon: UsersRound,
    label: "03 / People paid, obligations covered",
    title: "Payroll & statutory compliance",
    contactService: "Payroll & statutory compliance",
    intro: "Reliable monthly payroll support that keeps employee records and statutory calculations organised.",
    deliverables: [
      "Monthly payroll processing and payslips",
      "PAYE calculation, filing and remittance coordination",
      "NSSF contribution schedules and support",
      "SHIF deductions and statutory submission support",
      "Affordable Housing Levy calculations and filing",
      "Payroll summaries, leave records and year-end schedules",
    ],
  },
  {
    id: "planning",
    icon: TrendingUp,
    label: "04 / Plan with confidence",
    title: "Budgeting, cash flow & business plans",
    contactService: "Budgeting, cash flow & business plans",
    intro: "Build a practical view of where your money is going and what your next stage of growth could require.",
    deliverables: [
      "Annual and project-based budgets",
      "Cash-flow forecasts and scenario planning",
      "Budget-to-actual tracking and variance reviews",
      "Financial projections for business plans",
      "Working capital and funding requirement estimates",
      "Practical financial input for business decisions",
    ],
  },
  {
    id: "audit-support",
    icon: ClipboardCheck,
    label: "05 / Be ready for your audit",
    title: "Audit preparation & support",
    contactService: "Audit preparation & support",
    intro: "Get your books and supporting documents in order to help your independent auditor work efficiently.",
    deliverables: [
      "Bank, control account and balance sheet reconciliations",
      "Preparation of lead schedules and supporting records",
      "Assistance organising requested documents",
      "Follow-up on information requests with your team",
      "Coordination with your appointed independent auditor",
      "Support resolving bookkeeping queries identified during the process",
    ],
  },
  {
    id: "web-development",
    icon: Globe2,
    label: "06 / Put your business online",
    title: "Business website development",
    contactService: "Business website development",
    intro: "Give your business a polished, mobile-friendly online presence with a website designed around your goals.",
    deliverables: [
      "Business websites and landing pages",
      "Responsive, mobile-first layouts",
      "Service, about and contact pages",
      "Contact forms and enquiry flows",
      "Basic on-page search optimisation",
      "Launch guidance and handover",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy px-5 py-16 text-white sm:py-20">
        <div className="container-wide">
          <span className="eyebrow !text-emerald-300">Practical help for the real work</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-[-.05em] sm:text-5xl">The finance support your business needs. <span className="text-emerald-300">Without the jargon.</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">From clean books to KRA filings and payroll, we take care of the details so you can focus on the people and purpose behind your work.</p>
          <Link className="button-primary mt-7" href="/contact">Discuss what you need <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide space-y-7">
          {serviceSections.map(({ id, icon: Icon, contactService, ...service }) => (
            <article id={id} key={id} className="grid scroll-mt-28 gap-8 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,.035)] sm:p-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-14 lg:p-11">
              <div>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald"><Icon size={25} /></span>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-[.13em] text-emerald">{service.label}</p>
                <h2 className="mt-3 text-2xl font-extrabold tracking-[-.04em] text-navy sm:text-3xl">{service.title}</h2>
                <p className="mt-4 leading-7 text-slate-600">{service.intro}</p>
                <Link href={`/contact?service=${encodeURIComponent(contactService)}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald hover:gap-3">Ask us about this service <ArrowRight size={15} /></Link>
              </div>
              <div className="rounded-2xl bg-paper p-5 sm:p-7">
                <h3 className="text-sm font-bold text-navy">What we can take care of</h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {service.deliverables.map((item) => <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-600"><Check size={17} className="mt-0.5 shrink-0 text-emerald" />{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-emerald-50 px-5 py-14">
        <div className="container-wide flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-emerald"><ShieldCheck size={23} /></span>
            <div><h2 className="font-extrabold text-navy">The right scope for your business.</h2><p className="mt-1 max-w-xl text-sm leading-6 text-slate-600">Tell us your goals and obligations. We’ll agree what’s in scope, how often we’ll work together and a clear monthly fee.</p></div>
          </div>
          <Link href="/contact" className="button-primary shrink-0">Get a tailored quote <Banknote size={16} /></Link>
        </div>
      </section>
    </>
  );
}
