import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import Catalogue from "./Catalogue";

export const metadata = pageMetadata("/store");

export default function Store() {
  return <>
    <section className="bg-navy py-8 text-white sm:py-10">
      <div className="container-wide">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">Vemars Digital Store</p>
        <h1 className="my-3 text-3xl font-bold tracking-tight sm:text-4xl">Business plans for Kenya</h1>
        <p className="max-w-2xl leading-7 text-slate-200">Explore startup costs, cash flow and break-even estimates. Preview three pages free before choosing a package.</p>
      </div>
    </section>
    <div className="container-wide pt-5"><Link className="font-bold text-teal-800 underline" href="/store/feasibility">Free business break-even calculator</Link></div>
    <Catalogue />
    <aside className="container-wide pb-10 text-sm leading-6 text-slate-700">
      <h2 className="text-lg font-bold text-navy">How ordering works</h2>
      <p className="mb-4">Submit an order request and check your email for a reference. We send payment instructions separately and email your files after payment verification. All projections are illustrative.</p>
      <p>Coming soon ? Poultry farming. <Link href="/contact?service=Business%20plans%20%26%20feasibility%20studies&plan=Poultry%20farming" className="font-bold text-teal-800 underline">Request a custom quote</Link></p>
      <Link href="/services#category-4" className="font-bold text-teal-800 underline">Explore brochures, flyers and other creative services</Link>
    </aside>
  </>;
}
