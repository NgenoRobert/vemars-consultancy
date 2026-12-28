import templates from "./templates.json";
import bundles from "./bundles.json";
import Order from "./Order";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import Catalogue from "./Catalogue";

export const metadata = pageMetadata("/store");

export default function Store() {
  return <>
    <section className="bg-navy py-8 text-white sm:py-10">
      <div className="container-wide">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">Vemars Digital Store</p>
        <h1 className="my-3 text-3xl font-bold tracking-tight sm:text-4xl">Business plans and Excel templates for Kenya</h1>
        <p className="max-w-2xl leading-7 text-slate-200">Explore startup costs, cash flow and break-even estimates. Preview a business plan or choose a spreadsheet for day-to-day operations.</p>
      </div>
    </section>
    <div className="container-wide flex flex-wrap gap-4 pt-5"><Link className="font-bold text-teal-800 underline" href="#excel">Excel templates</Link><Link className="font-bold text-teal-800 underline" href="#plans">Business plans</Link><Link className="font-bold text-teal-800 underline" href="/store/feasibility">Free business break-even calculator</Link></div>
    <section id="bundles" className="container-wide pt-6">
      <h2 className="text-2xl font-bold text-navy">Save 10% on two Premium plans</h2>
      <p className="my-2 text-slate-700">One order, two complete Premium ZIP files. We email both after payment verification.</p>
      <div className="grid gap-4 md:grid-cols-2">
        {bundles.map(b=><article key={b.plan} className="flex flex-col gap-3 rounded-xl border border-teal-200 bg-teal-50 p-5">
          <h3 className="text-lg font-bold text-navy">{b.plan}</h3>
          <p className="mt-auto"><strong className="text-xl text-teal-900">KES {b.price}</strong> ? KES {b.total} separately ? Save KES {b.saving}</p>
          <Order plan={b.plan} tier="Premium" price={b.price}/>
        </article>)}
      </div>
    </section>
    <section id="excel" className="container-wide scroll-mt-32 py-8">
      <h2 className="text-2xl font-bold text-navy">Premium Excel templates</h2>
      <p className="my-3 max-w-3xl text-slate-700">Each ZIP includes a blank workbook and a worked example with instructions and a dashboard. Designed for Microsoft Excel. All amounts are in KES.</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {templates.map(t=><article key={t.slug} className="flex flex-col gap-3 rounded-xl border border-t-4 border-t-teal-700 bg-white p-5">
          <h3 className="text-lg font-bold text-navy">{t.plan}</h3>
          <p className="text-sm leading-6">{t.summary}</p>
          <div className="mt-auto grid gap-3">
            <strong>KES {t.price}</strong>
            <Order plan={t.plan} tier="Premium" price={t.price}/>
          </div>
        </article>)}
      </div>
    </section>
    <div id="plans" className="scroll-mt-32"><Catalogue /></div>
    <aside className="container-wide pb-10 text-sm leading-6 text-slate-700">
      <h2 className="text-lg font-bold text-navy">How ordering works</h2>
      <p className="mb-4">Submit an order request and check your email for a reference. We send payment instructions separately and email your files within one business day after payment verification. <Link href="/delivery-refunds" className="font-bold text-teal-800 underline">Delivery and refunds</Link>. All projections are illustrative.</p>
      <p>Need a plan for your location? <Link href="/contact?service=Business%20plans%20%26%20feasibility%20studies" className="font-bold text-teal-800 underline">Request a custom quote</Link></p>
      <Link href="/services#category-4" className="font-bold text-teal-800 underline">Explore brochures, flyers and other creative services</Link>
    </aside>
  </>;
}
