import training from "@/app/credit-monitor/product.json";
import Order from "../store/Order";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import Demo from "./demo";

export const metadata = pageMetadata("/credit-monitor");

export default function CreditMonitor() {
  return <>
    <section className="bg-navy py-12 text-white">
      <div className="container-wide grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="eyebrow !text-emerald-300">Credit supervision / Kenya</p>
          <h1 className="my-4 text-4xl font-bold tracking-tight sm:text-5xl">Vemars Credit Monitor</h1>
          <p className="max-w-xl text-lg leading-8 text-slate-200">See where arrears are concentrated and decide which loans to review first. Explore a sample portfolio built for SACCOs and lending teams.</p>
          <div className="mt-7 flex flex-wrap items-center gap-5 font-bold">
            <a className="rounded-lg bg-emerald-300 px-5 py-3 text-navy" href="#demo">Explore free demo &darr;</a>
            <Link className="underline underline-offset-4" href="/contact">Request customisation</Link>
          </div>
        </div>
        <aside className="rounded-2xl border border-white/20 bg-white/5 p-6">
          <p className="text-sm font-semibold text-emerald-300">Supervisor exercise</p>
          <h2 className="my-3 text-2xl font-bold">What puts a loan at risk?</h2>
          <p className="leading-7 text-slate-200">Select Bomet and expand loan LN-26005. Compare its overdue balance with the full amount exposed, then check how missed instalments affect its score.</p>
        </aside>
      </div>
    </section>
    <Demo />
    {process.env.CREDIT_TRAINING_SALES!=="disabled" && <section className="container-wide pb-12">
      <div className="rounded-2xl bg-teal-50 p-7">
        <p className="eyebrow">Offline Learning Edition 1.0</p>
        <h2 className="my-3 text-2xl font-bold">Single user &middot; KES {training.price} once</h2>
        <p className="mb-4">Practise collections, change risk thresholds and print reports with 24 fictional loans and three exercises. Extract the ZIP and open index.html in desktop Edge or Chrome. No real borrower data, uploads or shared branch use.</p>
        <Order plan={training.plan} tier="Premium" price={training.price}/>
        <p className="mt-4">Branch and enterprise pricing by enquiry.</p>
      </div>
    </section>}
    <section className="container-wide pb-14">
      <h2 className="text-2xl font-bold">Adapt the monitor to your lending policy</h2>
      <p className="my-3 max-w-2xl">Discuss branch reporting, collection follow-ups and risk thresholds with Vemars. Please leave borrower details out of your enquiry.</p>
      <Link className="font-bold text-teal-800 underline" href="/contact">Talk to Vemars &rarr;</Link>
    </section>
  </>;
}
