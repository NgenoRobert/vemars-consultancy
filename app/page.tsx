import Link from "next/link";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, BookOpenCheck,
  BriefcaseBusiness, Calculator, Check, ClipboardCheck, FileCheck2, Globe2,
  Landmark, ShieldCheck, Sparkles, TrendingUp, WalletCards,
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { ClientTestimonialsSection } from "@/components/client-testimonials-section";
import { CareersSection } from "@/components/careers-section";

const services = [
  {
    icon: BookOpenCheck,
    title: "Bookkeeping & accounting",
    description: "Reliable monthly books, reconciliations and financial statements that help you see the full picture.",
    bullets: ["Bank & M-PESA reconciliation", "Monthly management reports", "IFRS for SMEs support"],
    href: "/services#bookkeeping",
  },
  {
    icon: FileCheck2,
    title: "KRA tax filing",
    description: "Take the guesswork out of filing returns, tracking deadlines and keeping your tax affairs in order.",
    bullets: ["VAT, PAYE & income tax returns", "eTIMS onboarding & guidance", "Tax Compliance Certificate support"],
    href: "/services#tax",
  },
  {
    icon: WalletCards,
    title: "Payroll & statutory compliance",
    description: "Accurate payroll processing and practical support with Kenya’s monthly statutory obligations.",
    bullets: ["Payslips & payroll summaries", "PAYE, NSSF & SHIF", "Affordable Housing Levy"],
    href: "/services#payroll",
  },
  {
    icon: TrendingUp,
    title: "Budgeting & cash flow",
    description: "Plan ahead with useful budgets, cash-flow forecasts and business plans built around your goals.",
    bullets: ["Cash-flow forecasts", "Budgets & performance tracking", "Business plan financials"],
    href: "/services#planning",
  },
  {
    icon: ClipboardCheck,
    title: "Audit preparation & support",
    description: "Get your records and schedules organised to make an independent audit process run more smoothly.",
    bullets: ["Audit-ready reconciliations", "Supporting schedules & records", "Coordination with your auditor"],
    href: "/services#audit-support",
  },
  {
    icon: Globe2,
    title: "Business websites",
    description: "Create a polished online home for your business with a clear, mobile-friendly website.",
    bullets: ["Business websites & landing pages", "Mobile-friendly design", "Contact forms & enquiry flows"],
    href: "/services#web-development",
  },
];

const plans = [
  { name: "Starter", price: "From KES 8,000", cadence: "/ month", description: "For solo professionals and early-stage businesses.", features: ["Monthly bookkeeping", "Bank reconciliation", "One monthly check-in", "Annual return support"], featured: false },
  { name: "Growth", price: "From KES 18,000", cadence: "/ month", description: "For growing teams ready for a clearer financial view.", features: ["Everything in Starter", "VAT & monthly tax filing", "Payroll for up to 5 staff", "Management reports"], featured: true },
  { name: "Corporate", price: "Custom quote", cadence: "", description: "For established organisations with more complex needs.", features: ["Dedicated account manager", "Multi-entity or project support", "Payroll & statutory compliance", "Tailored reporting cadence"], featured: false },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-paper">
        <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-emerald-100/70 blur-3xl" />
        <div className="pointer-events-none absolute left-[45%] top-40 -z-10 h-48 w-48 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="container-wide grid min-h-[650px] items-center gap-12 py-16 md:grid-cols-[1.02fr_.98fr] md:py-20 lg:min-h-[690px]">
          <div className="max-w-[620px]">
            <span className="eyebrow">Your numbers, in good hands</span>
            <h1 className="mt-6 text-[2.8rem] font-extrabold leading-[1.06] tracking-[-.055em] text-navy sm:text-6xl lg:text-[4.15rem]">
              Build your business. <span className="text-emerald">We’ll mind the books.</span>
            </h1>
            <p className="mt-6 max-w-[530px] text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Stress less about KRA deadlines and avoid preventable penalties. We keep your books tidy and your Kenyan tax compliance on track.
            </p>
            <p className="mt-3 text-sm font-semibold text-slate-500">Made for Kenyan SMEs, startups, NGOs and independent professionals.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="button-primary" href="/contact">Book a free consultation <ArrowUpRight size={17} /></Link>
              <Link className="button-secondary" href="/services">Explore our services <ArrowDownRight size={17} /></Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-2"><Check size={15} className="text-emerald" /> Straightforward monthly pricing</span>
              <span className="flex items-center gap-2"><Check size={15} className="text-emerald" /> Personal, responsive support</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="grid-dots absolute -right-6 -top-7 h-32 w-32 rounded-2xl opacity-70" />
            <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-soft sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-xs font-semibold text-slate-500">YOUR BUSINESS SNAPSHOT</p>
                  <p className="mt-1 text-lg font-extrabold tracking-tight text-navy">A clearer month starts here.</p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald"><Calculator size={22} /></span>
              </div>
              <div className="mt-5 rounded-2xl bg-navy p-5 text-white">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-300">Compliance at a glance</p>
                    <p className="mt-2 text-2xl font-bold">On track</p>
                  </div>
                  <span className="rounded-full bg-emerald/20 px-3 py-1 text-xs font-bold text-emerald-200">Monthly view</span>
                </div>
                <div className="mt-5 flex h-16 items-end gap-2">
                  {[34, 52, 43, 74, 58, 88, 70, 100, 79, 91, 67, 94].map((height, index) => (
                    <span key={index} className="flex-1 rounded-t-sm bg-emerald-400/80" style={{ height: `${height}%` }} />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[.65rem] font-medium text-slate-400"><span>Jan</span><span>Jun</span><span>Dec</span></div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="text-xs font-medium text-slate-500">Books</p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-navy"><BadgeCheck size={16} className="text-emerald" /> Reconciled</p>
                </div>
                <div className="rounded-xl border border-slate-100 p-4">
                  <p className="text-xs font-medium text-slate-500">Next deadline</p>
                  <p className="mt-1.5 text-sm font-bold text-navy">On your calendar</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-emerald-50 p-3.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-emerald"><ShieldCheck size={18} /></span>
                <p className="text-xs font-semibold leading-5 text-slate-700">Less admin. Fewer surprises. More room to grow.</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-7 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-soft sm:flex">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald"><Sparkles size={18} /></span>
              <span><span className="block text-xs font-bold text-navy">Your finance partner</span><span className="mt-1 block text-[.68rem] text-slate-500">Here when you need us</span></span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-7">
        <div className="container-wide flex flex-col items-center justify-between gap-5 md:flex-row">
          <p className="text-center text-xs font-bold uppercase tracking-[.14em] text-slate-400 md:text-left">Tools & standards you can count on</p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {["CPA-K / ICPAK", "KRA iTax", "eTIMS", "QuickBooks", "Xero"].map((item) => (
              <span key={item} className="rounded-full border border-slate-200 bg-paper px-4 py-2 text-xs font-bold text-slate-600">{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">The right support, right on time</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] text-navy sm:text-4xl">Finance should make growth easier.</h2>
            <p className="mt-4 leading-7 text-slate-600">From your first invoice to a full finance function, we bring order, clarity and calm to the important details.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {services.map(({ icon: Icon, ...service }, index) => (
              <article key={service.title} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-soft sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald"><Icon size={22} /></span>
                  <span className="text-xs font-extrabold text-slate-300">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-navy">{service.title}</h3>
                <p className="mt-2 min-h-[3.5rem] text-sm leading-6 text-slate-600">{service.description}</p>
                <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                  {service.bullets.map((bullet) => <li key={bullet} className="flex gap-2 text-sm text-slate-600"><Check size={16} className="mt-0.5 shrink-0 text-emerald" />{bullet}</li>)}
                </ul>
                <Link className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald group-hover:gap-3" href={service.href}>Explore service <ArrowRight size={15} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClientTestimonialsSection />

      <section className="section-pad bg-paper">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <span className="eyebrow">Clear pricing, no surprises</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] text-navy sm:text-4xl">A plan that fits your next chapter.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-600">Every business is different. These starting points help you plan, and we’ll tailor the details together.</p>
          </div>
          <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <article key={plan.name} className={`relative rounded-2xl border p-6 sm:p-7 ${plan.featured ? "border-emerald bg-navy text-white shadow-[0_20px_50px_rgba(15,23,42,.16)] lg:-mt-3 lg:mb-3" : "border-slate-200 bg-white text-navy"}`}>
                {plan.featured && <span className="absolute -top-3 right-6 rounded-full bg-emerald px-3 py-1 text-[.68rem] font-extrabold uppercase tracking-wide text-white">Most popular</span>}
                <h3 className={`text-lg font-bold ${plan.featured ? "text-white" : "text-navy"}`}>{plan.name}</h3>
                <p className={`mt-2 min-h-12 text-sm leading-6 ${plan.featured ? "text-slate-300" : "text-slate-600"}`}>{plan.description}</p>
                <div className="mt-5 flex flex-wrap items-baseline gap-1">
                  <span className="text-2xl font-extrabold tracking-tight">{plan.price}</span>
                  {plan.cadence && <span className={`text-xs ${plan.featured ? "text-slate-400" : "text-slate-500"}`}>{plan.cadence}</span>}
                </div>
                <ul className={`mt-6 space-y-3 border-t pt-5 ${plan.featured ? "border-white/15" : "border-slate-100"}`}>
                  {plan.features.map((feature) => <li key={feature} className={`flex gap-2 text-sm ${plan.featured ? "text-slate-200" : "text-slate-600"}`}><Check size={16} className="mt-0.5 shrink-0 text-emerald" />{feature}</li>)}
                </ul>
                <Link className={`mt-7 w-full ${plan.featured ? "button-primary !border-white !bg-white !text-navy hover:!bg-slate-100" : "button-secondary"}`} href={`/contact?service=${encodeURIComponent("Bookkeeping & accounting")}`}>
                  Talk about {plan.name} <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">Monthly fees shown in KES are starting guides; the final quote depends on transaction volumes, filing obligations and team size.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide grid overflow-hidden rounded-[2rem] bg-navy shadow-soft lg:grid-cols-[.9fr_1.1fr]">
          <div className="p-7 text-white sm:p-10 lg:p-12">
            <span className="eyebrow !text-emerald-300">Your first step is easy</span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-[-.04em] sm:text-4xl">Let’s make your finances feel lighter.</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">Tell us a little about what you need. We’ll arrange a friendly, no-pressure conversation and help you find the right next step.</p>
            <div className="mt-8 space-y-4">
              <p className="flex items-center gap-3 text-sm text-slate-200"><BriefcaseBusiness size={17} className="text-emerald-300" /> SMEs, startups, NGOs & professionals</p>
              <p className="flex items-center gap-3 text-sm text-slate-200"><Landmark size={17} className="text-emerald-300" /> Kenya-focused tax & finance support</p>
            </div>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-emerald-300 hover:text-white">More ways to get in touch <ArrowUpRight size={16} /></Link>
          </div>
          <div className="bg-white p-6 sm:p-9 lg:p-10">
            <div className="mb-5">
              <h3 className="text-xl font-extrabold text-navy">Get a free consultation</h3>
              <p className="mt-1 text-sm text-slate-500">We’ll get back to you to set up a convenient time.</p>
            </div>
            <LeadForm compact />
          </div>
        </div>
      </section>

      <CareersSection />
    </>
  );
}
