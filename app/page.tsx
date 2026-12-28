import { pageMetadata } from "@/lib/seo";
import { categories } from "@/lib/categories";
import { serviceSections } from "@/lib/catalogue";
import { HomeBanner } from "@/components/home-banner";
import CashPreview from "@/components/cash-preview";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BookOpenCheck,
  BriefcaseBusiness, Check, ClipboardCheck, ChevronDown,
  Landmark, BarChart3, WalletCards, Palette,
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { ClientTestimonialsSection } from "@/components/client-testimonials-section";
import catalogue from "./store/plans.json";
import { slugFor } from "./store/slugs";
import { Smartphone, ShoppingBasket, Egg, Calculator } from "lucide-react";
import { plans } from "@/lib/plans";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <Link href="/tax-calendar" className="flex items-center justify-center gap-3 bg-emerald-50 px-4 py-2 text-xs font-bold text-teal-900 hover:underline sm:text-sm">
        <span className="rounded bg-teal-800 px-2 py-1 text-[10px] uppercase tracking-wider text-white">Tax calendar</span>
        Check upcoming KRA deadlines <ArrowRight size={15}/>
      </Link>
      <HomeBanner />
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
            const Icon = [BookOpenCheck, BarChart3, BriefcaseBusiness, WalletCards, Palette][i];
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
          <Link href="/store" className="flex items-center justify-between rounded-xl bg-navy px-6 py-4 text-white hover:bg-teal-900"><span><strong>Vemars Digital Store</strong><span className="block text-sm text-teal-100">Explore business plans and Excel templates</span></span><ArrowRight size={20}/></Link>
        </div>
      </section>

      <section aria-labelledby="featured-plans" className="container-wide pb-9">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 id="featured-plans" className="text-2xl font-bold tracking-tight text-navy">Featured business plans</h2>
          <Link href="/store" className="flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline">View all {catalogue.length} plans <ArrowRight size={16}/></Link>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {([
            ["packages", Smartphone, "Compare a standalone agency with a counter in an existing shop.", "bg-teal-800"],
            ["retail", ShoppingBasket, "Test stock costs and margins across three shop sizes.", "bg-amber-800"],
            ["poultry", Egg, "Compare feed bills and egg sales for 300 to 1,200 layers.", "bg-lime-800"],
          ] as const).map(([id, Icon, summary, color]) => {
            const item = catalogue.find(p => p.id === id);
            if (!item) return null;
            return <Link key={id} href={"/store/"+slugFor(id)} className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-5 hover:border-teal-700 motion-safe:transition-shadow hover:shadow-lg">
              <div className={"relative -mx-5 -mt-5 mb-5 flex h-40 justify-center overflow-hidden bg-gradient-to-br from-white/20 to-black/25 "+color}>
                <div aria-hidden="true" className="absolute -right-8 -top-14 h-48 w-48 rounded-full border border-white/20 ring-[28px] ring-white/10"/>
                <Image alt="" src={item.preview.replace("-preview.pdf","-cover.png")} width={140} height={198} unoptimized
                  className="mt-4 h-auto w-36 self-start -rotate-6 rounded-sm shadow-2xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-0 motion-safe:group-hover:-translate-y-2"/>
              </div>
              <div className="flex items-center gap-3">
                <Icon size={40} aria-hidden="true" className={color+" shrink-0 rounded-lg p-2 text-white"}/>
                <h3 className="text-lg font-bold text-navy">{item.plan}</h3>
              </div>
              <p className="my-3 text-sm leading-6 text-slate-600">{summary}</p>
              <div className="mt-auto flex flex-wrap justify-between gap-2 text-sm font-bold text-navy">
                From KES {item.tiers[0][1]}
                <span className="flex items-center gap-1 text-teal-800 group-hover:underline">Preview plan <ArrowRight size={16}/></span>
              </div>
            </Link>;
          })}
        </div>
        <div className="mt-3 grid overflow-hidden rounded-xl text-sm font-bold md:grid-cols-2">
          <Link href="/store#bundles" className="flex items-center justify-between gap-3 bg-navy p-5 text-white hover:bg-teal-900">
            Save 10% on selected Premium bundles <ArrowRight size={18}/>
          </Link>
          <Link href="/store/feasibility" className="flex items-center gap-3 bg-teal-50 p-5 text-teal-900 hover:bg-teal-100">
            <Calculator size={20}/> Free business break-even calculator <ArrowRight className="ml-auto" size={18}/>
          </Link>
        </div>
      </section>

      <CashPreview />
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

      <div className="container-wide py-5 text-center"><Link className="font-bold text-teal-800 underline" href="/faq">Questions about pricing or getting started? Read our FAQs</Link></div>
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
