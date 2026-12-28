import { pageMetadata } from "@/lib/seo";
﻿import Link from "next/link";


export const metadata = pageMetadata("/portfolio");

export default function Portfolio() {
  return (
    <>
      <section className="bg-navy py-16 text-white">
        <div className="container-wide">
          <p className="eyebrow !text-emerald-300">Vemars portfolio</p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Sample projects</h1>
          <p className="mt-5 max-w-xl leading-7 text-slate-200">Explore our tools and see how we approach business questions. The examples use fictional data and show no client records.</p>
        </div>
      </section>
      <article className="container-wide mt-10">
        <div className="rounded-3xl bg-teal-50 p-7">
          <p className="eyebrow">Featured project / Credit supervision</p>
          <h2 className="mt-3 text-2xl font-bold">Vemars Credit Monitor</h2>
          <p className="my-4">Which loans need a follow-up first? Compare branches and explore the reasons behind each risk score across 24 fictional loans.</p>
          <Link className="font-bold text-teal-800 underline" href="/credit-monitor">Explore the interactive portfolio &rarr;</Link>
        </div>
      </article>
      <div className="container-wide grid gap-8 py-14 lg:grid-cols-2">

        <article className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="eyebrow">01 / Bookkeeping · Sample data</p>
          <h2 className="mt-4 text-2xl font-bold">Do the receipts match the sales?</h2>
          <p className="my-4">A shop records cash and M-PESA payments separately. Comparing daily receipts with the sales log reveals a Wednesday discrepancy.</p>
          <dl className="mb-6 rounded-xl bg-slate-50 p-5">
            {["Recorded sales|21,500", "Total receipts|21,300", "Difference|−200"].map(row => {
              const [label, amount] = row.split("|");
              return <div key={label} className="flex justify-between py-1"><dt>{label}</dt><dd className="font-bold">KSh {amount}</dd></div>;
            })}
          </dl>
          <p className="mb-5">Check Wednesday’s till count and payment records before adjusting the books.</p>
          <a className="font-bold text-emerald-800 underline" href="/sales-practice.csv" download>Download the five-day sample (CSV)</a>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="eyebrow">02 / Tax planning · Interactive tool</p>
          <h2 className="mt-4 text-2xl font-bold">Plan the filing month</h2>
          <p className="my-5">Use the Vemars tax calendar to review common Kenyan filing deadlines and prepare your payroll and VAT records ahead of time.</p>
          <ol className="mb-6 list-decimal space-y-2 rounded-xl bg-slate-50 py-5 pl-10 pr-4">
            <li>Identify the obligations that apply to your business.</li>
            <li>Assign a reviewer and a preparation date for each filing.</li>
            <li>Save the filing receipt before marking a task complete.</li>
          </ol>
          <Link className="font-bold text-emerald-800 underline" href="/tax-calendar">Explore the tax calendar →</Link>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="eyebrow">03 / Market research</p>
          <h2 className="mt-4 text-2xl font-bold">What would bring customers back?</h2>
          <p className="my-4">Each of 100 shoppers chose one improvement. Faster checkout was the most common request.</p>
          {([["Faster checkout",46],["More stock",34],["Longer hours",20]] as const).map(([label,value])=>(
            <div key={label} className="mb-3">
              <p className="flex justify-between text-sm">{label}<strong>{value}%</strong></p>
              <div className="mt-1 h-3 rounded-full bg-slate-200"><div className="h-full rounded-full bg-teal-700" style={{width:value+"%"}}/></div>
            </div>
          ))}
          <p className="mt-5">Test a second till during peak hours. Compare queue times and completed purchases before extending the trial.</p>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="eyebrow">04 / Cash flow planning</p>
          <h2 className="mt-4 text-2xl font-bold">Can the business pay suppliers on time?</h2>
          <p className="my-4">A business starts April with KSh 30,000. A customer delays a KSh 40,000 payment until May.</p>
          <table className="w-full text-right text-sm">
            <caption className="mb-2 text-left font-bold">Projected cash flow (KSh)</caption>
            <thead><tr><th className="text-left">Month</th><th>In</th><th>Out</th><th>Closing</th></tr></thead>
            <tbody>{[["April","60,000","105,000","-15,000"],["May","140,000","95,000","30,000"]].map(([month,inflow,outflow,end])=>(
              <tr key={month} className="border-t"><th className="py-3 text-left">{month}</th><td>{inflow}</td><td>{outflow}</td><td className={end.startsWith("-")?"font-bold text-red-800":"font-bold"}>{end}</td></tr>
            ))}</tbody>
          </table>
          <p className="mt-4">Arrange at least KSh 15,000 in advance receipts or deferred payments. Check daily balances for earlier shortfalls.</p>
        </article>
        <Link className="rounded-xl bg-navy p-5 text-center font-bold text-white lg:col-span-2" href="/contact">Discuss your business needs with Vemars →</Link>
      </div>
    </>
  );
}
