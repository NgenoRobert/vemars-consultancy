import { categories } from "@/lib/categories";
import { serviceSections } from "@/lib/catalogue";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BookOpenCheck,
  BriefcaseBusiness, Check, ClipboardCheck, ChevronDown,
  Landmark, BarChart3, WalletCards,
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { ClientTestimonialsSection } from "@/components/client-testimonials-section";
const plans = [
  { name: "Starter", price: "From KES 8,000", cadence: "/ month", description: "For solo professionals and early-stage businesses.", features: ["Monthly bookkeeping", "Bank reconciliation", "One monthly check-in", "Annual return support"], featured: false },
  { name: "Growth", price: "From KES 18,000", cadence: "/ month", description: "For growing teams ready for a clearer financial view.", features: ["Everything in Starter", "VAT & monthly tax filing", "Payroll for up to 5 staff", "Management reports"], featured: true },
  { name: "Corporate", price: "Custom quote", cadence: "", description: "For established organisations with more complex needs.", features: ["Dedicated account manager", "Multi-entity or project support", "Payroll & statutory compliance", "Tailored reporting cadence"], featured: false },
];

export default function HomePage() {
  return (
    <>
      <Link href="/tax-calendar" className="flex items-center justify-center gap-3 bg-emerald-50 px-4 py-2 text-xs font-bold text-teal-900 hover:underline sm:text-sm">
        <span className="rounded bg-teal-800 px-2 py-1 text-[10px] uppercase tracking-wider text-white">Tax calendar</span>
        Check upcoming KRA deadlines <ArrowRight size={15}/>
      </Link>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image src="/finance-desk.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center"/>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40 md:via-navy/75 md:to-transparent"/>
        <div className="container-wide pb-20 pt-10 sm:pb-24 sm:pt-16">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.18em] text-emerald-300"><span className="h-0.5 w-9 bg-emerald-300"/>Vemars Consultancy</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">Beyond numbers.<br/><span className="text-emerald-300">Better decisions.</span></h1>
          <p className="mt-4 max-w-lg leading-7 text-white sm:text-lg">Accounting, economic research and data analytics for businesses, NGOs and researchers across Kenya.</p>
          <Link className="button-primary mt-6" href="/contact">Book a free consultation <ArrowUpRight size={17}/></Link>
        </div>
      </section>
      <nav aria-label="Quick links" className="container-wide relative -mt-10">
        <div className="grid grid-cols-2 overflow-hidden rounded-xl bg-white shadow-lg sm:grid-cols-4">
          {([
            [BookOpenCheck, "Services", "/services"],
            [ClipboardCheck, "Tax calendar", "/tax-calendar"],
            [WalletCards, "Free tools", "/tools"],
            [BarChart3, "Insights", "/insights"],
          ] as const).map(([Icon, label, href]) => (
            <Link key={href} href={href} className="flex items-center justify-center gap-2 border border-slate-100 py-4 text-sm font-bold text-navy hover:bg-emerald-50 sm:py-7 sm:text-base">
              <Icon size={22} className="text-teal-700"/>{label}
            </Link>
          ))}
        </div>
      </nav>

      <section className="container-wide py-9">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-navy">Our services</h2>
          <Link href="/services" className="flex items-center gap-2 text-sm font-bold text-teal-800">View all services <ArrowRight size={16}/></Link>
        </div>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          {categories.map(({title, ids}, i) => {
            const Icon = [BookOpenCheck, BarChart3, BriefcaseBusiness, WalletCards][i];
            return (
              <details key={title} className="group rounded-xl border border-slate-200 bg-white open:border-teal-600">
                <summary className="flex cursor-pointer items-center gap-3 p-5 font-bold text-navy">
                  <Icon className="rounded-lg bg-teal-50 p-2 text-teal-800" size={40}/>
                  {title}
                  <ChevronDown className="ml-auto transition group-open:rotate-180" size={18}/>
                </summary>
                {serviceSections.filter(item => ids.includes(item.id)).map(item => (
                  <Link className="flex justify-between border-t px-5 py-3 text-sm text-teal-800 hover:bg-teal-50" key={item.id} href={"/services#" + item.id}>{item.title}<ArrowUpRight size={16}/></Link>
                ))}
              </details>
            );
          })}
        </div>
      </section>

      <ClientTestimonialsSection />

      <section id="pricing" className="scroll-mt-24 py-10 bg-paper">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <span className="eyebrow">Clear pricing, no surprises</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] text-navy sm:text-4xl">Monthly accounting plans</h2>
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

      <section className="py-10">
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


    </>
  );
}
