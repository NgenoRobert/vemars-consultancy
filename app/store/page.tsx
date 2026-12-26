import Link from "next/link";
import { ArrowUpRight, Bird, Car, Scissors, ShoppingBasket, Smartphone } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/store");

const plans = [
  ["M-PESA agency", "Financial services", Smartphone, "bg-teal-800", "Estimate the cash and electronic float needed at peak times. Compare commission income with rent, staffing and security costs."],
  ["Poultry farming", "Agriculture", Bird, "bg-emerald-900", "Model feed costs, flock losses and sales per production cycle. Test how changes in feed prices affect margins."],
  ["Car wash", "Automotive", Car, "bg-sky-900", "Compare sites by rent, water supply and passing traffic. Estimate the daily vehicle count needed to cover operating costs."],
  ["Salon and barbershop", "Beauty and grooming", Scissors, "bg-purple-950", "Plan equipment purchases and staffing. Estimate revenue from chair occupancy, service mix and repeat visits."],
  ["Mini supermarket", "Retail", ShoppingBasket, "bg-orange-900", "Build an opening stock budget and compare margins across product lines. Allow for spoilage and supplier payment terms."],
] as const;

export default function Store() {
  return <>
    <section className="bg-navy py-12 text-white">
      <div className="container-wide">
        <p className="eyebrow !text-emerald-300">Kenya / Business resources</p>
        <h1 className="my-4 text-4xl font-bold tracking-tight sm:text-5xl">Vemars Digital Store</h1>
        <p className="max-w-2xl leading-7 text-slate-200">Preview five business plans in development for Kenyan entrepreneurs. Downloads and payments are not yet available. You can request a quote for a customised plan today.</p>
        <a href="#packages" className="mt-5 inline-block font-bold text-emerald-300 underline">Compare planned packages</a>
      </div>
    </section>
    <section className="container-wide py-10">
      <h2 className="mb-6 text-2xl font-bold text-navy">Upcoming business plans</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map(([title,sector,Icon,color,summary],i)=>(
          <article key={title} className="flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm">
            <div className={color+" relative isolate overflow-hidden p-6 text-white"}>
              <Icon aria-hidden="true" className="absolute -right-3 -top-4 -z-10 opacity-20" size={145} strokeWidth={1}/>
              <p className="text-xs font-bold uppercase tracking-widest">0{i+1} / {sector}</p>
              <h3 className="mt-8 text-2xl font-bold">{title}</h3>
            </div>
            <div className="flex flex-1 flex-col items-start p-6">
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">Coming soon</span>
              <p className="my-4 leading-7 text-slate-700">{summary}</p>
              <Link href={"/contact?service="+encodeURIComponent("Business plans & feasibility studies")+"&plan="+encodeURIComponent(title)}
                className="mt-auto inline-flex items-center gap-2 font-bold text-teal-800 hover:underline">
                Request a custom quote <span className="sr-only">for {title}</span><ArrowUpRight size={16}/>
              </Link>
            </div>
          </article>
        ))}
        <aside className="rounded-2xl border border-teal-200 bg-teal-50 p-7">
          <h3 className="text-2xl font-bold text-navy">Launching a business?</h3>
          <p className="my-5 leading-7">Request a brochure, flyer, poster, catalogue or company profile. Include your preferred format and deadline for a quote.</p>
          <Link href="/services#category-4" className="font-bold text-teal-800 underline">Explore creative services</Link>
        </aside>
      </div>
    </section>
    <section id="packages" className="container-wide scroll-mt-28 pb-12">
      <h2 className="mb-5 text-2xl font-bold text-navy">Planned download packages</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Basic","PDF business plan"],["Standard","PDF and editable Word document"],["Premium","PDF, Word document and Excel financial model"]].map(([name,contents])=>(
          <div key={name} className="rounded-xl border bg-white p-5"><h3 className="mb-2 font-bold text-teal-800">{name}</h3>{contents}</div>
        ))}
      </div>
      <p className="mt-5 text-sm text-slate-600">These reference plans will need adapting to your location, budget and supplier quotes. Custom research is quoted separately.</p>
    </section>
  </>;
}
