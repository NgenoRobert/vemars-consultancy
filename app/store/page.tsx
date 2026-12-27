import Order from "./Order";
import Link from "next/link";
import { ArrowUpRight, Bird, Smartphone } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/store");

const plans = [
  ["M-PESA agency", "Financial services", Smartphone, "bg-teal-800", "Estimate the cash and electronic float needed at peak times. Compare commission income with rent, staffing and security costs."],
  ["Poultry farming", "Agriculture", Bird, "bg-emerald-900", "Model feed costs, flock losses and sales per production cycle. Test how changes in feed prices affect margins."],
] as const;

export default function Store() {
  return <>
    <section className="bg-navy py-12 text-white">
      <div className="container-wide">
        <p className="eyebrow !text-emerald-300">Kenya / Business resources</p>
        <h1 className="my-4 text-4xl font-bold tracking-tight sm:text-5xl">Vemars Digital Store</h1>
        <p className="max-w-2xl leading-7 text-slate-200">Explore Kenyan business plans for grocery retailers, salons and barbershops, dairy farming, car washes and M-PESA agencies, download a free sample or place an order request online.</p>
        <a href="#packages" className="mt-5 inline-block font-bold text-emerald-300 underline">Compare M-PESA packages</a>
        <a href="#car-wash" className="ml-5 inline-block font-bold text-emerald-300 underline">Compare car wash packages</a>
        <a href="#salon" className="ml-5 inline-block font-bold text-emerald-300 underline">Compare salon packages</a>
        <a href="#dairy" className="ml-5 inline-block font-bold text-emerald-300 underline">Compare dairy packages</a>
        <a href="#retail" className="ml-5 inline-block font-bold text-emerald-300 underline">Compare retail packages</a>
      </div>
    </section>
    <section id="packages" className="container-wide scroll-mt-28 py-10">
      <p className="eyebrow">Featured plan / Kenya</p>
      <h2 className="mt-3 text-3xl font-bold text-navy">M-PESA agency business plan</h2>
      <p className="my-4 max-w-3xl leading-7">Should you open a dedicated outlet or add a counter to an existing shop? This 19-page plan compares a standalone outlet with five existing businesses, from a retail shop to a banking agency. See how float, staffing and extra sales affect returns.</p>
      <a className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-bold text-white" href="/mpesa-preview.pdf">Download free preview (3-page PDF)</a>
      <details className="my-6 rounded-xl bg-slate-50 p-5">
        <summary className="cursor-pointer font-bold text-navy">What do the estimates assume?</summary>
        <p className="mt-3 leading-7">The standalone example uses KES 425,000 in starting capital, 120 paid transactions daily for 26 days and KES 12.57 retained per transaction. After monthly operating costs of KES 25,000, about KES 14,218 remains before tax. Allowing KES 18,000 for owner time gives a monthly shortfall of KES 3,782.</p>
        <p className="mt-3 leading-7">The model assumes 5% withholding and 30% company income tax. The KES 20,000 setup allowance is a planning budget. Confirm tax treatment, county permits, wage requirements, eligibility, commissions and settlement terms locally. This independent guide does not guarantee appointment or income.</p>
      </details>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Basic","750","19-page PDF plan"],["Standard","1,500","PDF and editable Word plan"],["Premium","2,500","PDF and Word plan, 18-sheet Excel model and eight operating templates"]].map(([name,price,contents])=>(
          <article key={name} className="flex flex-col rounded-xl border p-6">
            <h3 className="font-bold text-teal-800">{name}</h3>
            <p className="my-2 text-2xl font-bold text-navy">KES {price}</p>
            <p className="mb-5">{contents}</p>
            <Order plan="M-PESA agency" tier={name} price={price}/>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-700">Choose a package to request an order. We email payment instructions and deliver files after payment verification. All projections are illustrative. Custom research is quoted separately.</p>
    </section>
    <section id="retail" className="container-wide scroll-mt-28 py-10">
      <p className="eyebrow">Featured plan / Kenya</p>
      <h2 className="mt-3 text-3xl font-bold text-navy">Mini supermarket business plan</h2>
      <p className="my-4 max-w-3xl leading-7">Compare a neighbourhood kiosk, a mini supermarket and a larger grocery outlet. Test how basket size, stock losses and supplier credit affect the cash available for restocking.</p>
      <a className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-bold text-white" href="/retail-preview.pdf">Download free preview (3-page PDF)</a>
      <details className="my-6 rounded-xl bg-slate-50 p-5">
        <summary className="cursor-pointer font-bold text-navy">What do the estimates assume?</summary>
        <p className="mt-3 leading-7">The mini supermarket example starts with KES 1,870,000. At 150 baskets a day averaging KES 400 over 30 days, monthly sales reach KES 1,800,000. Increasing stock losses from 2% to 4% cuts the monthly operating surplus from KES 83,000 to KES 47,000.</p>
        <p className="mt-3 leading-7">The kiosk and larger outlet examples require KES 230,000 and KES 7,000,000 respectively. Forecasts exclude tax and financing. Confirm local rents, supplier terms, permits and staffing costs.</p>
      </details>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Basic","1,000","32-page PDF plan"],["Standard","2,000","PDF and editable Word plan"],["Premium","3,500","PDF and Word plan, three Excel financial models and nine retail templates"]].map(([name,price,contents])=>(
          <article key={name} className="flex flex-col rounded-xl border p-6">
            <h3 className="font-bold text-teal-800">{name}</h3>
            <p className="my-2 text-2xl font-bold text-navy">KES {price}</p>
            <p className="mb-5">{contents}</p>
            <Order plan="Mini supermarket" tier={name} price={price}/>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-700">Choose a package to request an order. We email payment instructions and deliver files after payment verification. All projections are illustrative. Custom research is quoted separately.</p>
    </section>
    <section id="dairy" className="container-wide scroll-mt-28 py-10">
      <p className="eyebrow">Featured plan / Kenya</p>
      <h2 className="mt-3 text-3xl font-bold text-navy">Dairy farming business plan</h2>
      <p className="my-4 max-w-3xl leading-7">Compare six farm setups from one to 25 cows. Version 4 shows what milk price would cover your investment and family labour, how much you could borrow and how to check local prices.</p>
      <a className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-bold text-white" href="/dairy-preview.pdf">Download free preview (3-page PDF)</a>
      <details className="my-6 rounded-xl bg-slate-50 p-5">
        <summary className="cursor-pointer font-bold text-navy">What do the estimates assume?</summary>
        <p className="mt-3 leading-7">The five-cow example requires KES 1,690,000, including a KES 350,000 reserve. At a 15% required return, its five-year net present value is negative KES 893,424. The improved example also falls short by KES 535,852.</p>
        <p className="mt-3 leading-7">County figures and borrowing costs are planning examples. Confirm buyer prices, permits, veterinary advice and lender terms before investing.</p>
      </details>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Basic","1,000","24-page PDF plan"],["Standard","2,000","PDF and editable Word plan"],["Premium","3,500","PDF and Word plan, Excel financial model, printable investment summary and 13 farm record sheets"]].map(([name,price,contents])=>(
          <article key={name} className="flex flex-col rounded-xl border p-6">
            <h3 className="font-bold text-teal-800">{name}</h3>
            <p className="my-2 text-2xl font-bold text-navy">KES {price}</p>
            <p className="mb-5">{contents}</p>
            <Order plan="Dairy farming" tier={name} price={price}/>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-700">Choose a package to request an order. We email payment instructions and deliver files after payment verification. All projections are illustrative. Custom research is quoted separately.</p>
    </section>
    <section id="car-wash" className="container-wide scroll-mt-28 py-10">
      <p className="eyebrow">Featured plan / Kenya</p>
      <h2 className="mt-3 text-3xl font-bold text-navy">Car wash business plan</h2>
      <p className="my-4 max-w-3xl leading-7">Can two wash bays cover rent and wages when water runs short? Compare service times, estimate water needs and test a slower month before signing a lease.</p>
      <a className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-bold text-white" href="/car-wash-preview.pdf">Download free preview (3-page PDF)</a>
      <details className="my-6 rounded-xl bg-slate-50 p-5">
        <summary className="cursor-pointer font-bold text-navy">What do the estimates assume?</summary>
        <p className="mt-3 leading-7">The example starts with KES 575,000. At KES 500 per wash, 18 vehicles daily for 26 days generate KES 234,000. After operating costs, KES 51,120 remains before tax and financing. At 14 vehicles daily, that falls to KES 15,760.</p>
        <p className="mt-3 leading-7">The higher estimate uses both bays at full practical capacity. Check customer demand, local water tariffs, equipment quotes, county permits and wastewater requirements before investing.</p>
      </details>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Basic","750","28-page PDF plan"],["Standard","1,500","PDF and editable Word plan"],["Premium","2,500","PDF and Word plan, Excel financial model and eight operating templates"]].map(([name,price,contents])=>(
          <article key={name} className="flex flex-col rounded-xl border p-6">
            <h3 className="font-bold text-teal-800">{name}</h3>
            <p className="my-2 text-2xl font-bold text-navy">KES {price}</p>
            <p className="mb-5">{contents}</p>
            <Order plan="Car wash" tier={name} price={price}/>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-700">Choose a package to request an order. We email payment instructions and deliver files after payment verification. All projections are illustrative. Custom research is quoted separately.</p>
    </section>
    <section id="salon" className="container-wide scroll-mt-28 py-10">
      <p className="eyebrow">Featured plan / Kenya</p>
      <h2 className="mt-3 text-3xl font-bold text-navy">Salon & Barbershop business plan</h2>
      <p className="my-4 max-w-3xl leading-7">Can a KES 50 haircut cover rent and wages? Compare three neighbourhoods using local prices, staffing, chair time and the mix of haircuts and styling appointments.</p>
      <a className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-bold text-white" href="/salon-preview.pdf">Download free preview (3-page PDF)</a>
      <details className="my-6 rounded-xl bg-slate-50 p-5">
        <summary className="cursor-pointer font-bold text-navy">What do the estimates assume?</summary>
        <p className="mt-3 leading-7">The budget shop starts with KES 135,000. At 20 haircuts for KES 50 each and three styling jobs for KES 300 each per day, it earns KES 49,400 over 26 days. That leaves KES 2,400 before tax and financing. One fewer styling job each day turns that into a KES 2,800 monthly loss.</p>
        <p className="mt-3 leading-7">The middle-income and higher-income examples require KES 503,000 and KES 1,640,000 respectively. These are illustrative budgets. Check demand, lease costs, lawful pay and county requirements before investing.</p>
      </details>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Basic","750","32-page PDF plan"],["Standard","1,500","PDF and editable Word plan"],["Premium","2,500","PDF and Word plan, three Excel financial models and nine operating templates"]].map(([name,price,contents])=>(
          <article key={name} className="flex flex-col rounded-xl border p-6">
            <h3 className="font-bold text-teal-800">{name}</h3>
            <p className="my-2 text-2xl font-bold text-navy">KES {price}</p>
            <p className="mb-5">{contents}</p>
            <Order plan="Salon & Barbershop" tier={name} price={price}/>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-700">Choose a package to request an order. We email payment instructions and deliver files after payment verification. All projections are illustrative. Custom research is quoted separately.</p>
    </section>
    <section className="container-wide py-10">
      <h2 className="mb-6 text-2xl font-bold text-navy">Upcoming business plans</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plans.slice(1).map(([title,sector,Icon,color,summary],i)=>(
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
  </>;
}
