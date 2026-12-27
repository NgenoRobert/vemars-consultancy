"use client";
import Link from "next/link";
import { useState } from "react";
export default function Calculator(){
  const [values,set]=useState(["100","16.75","100000","26","75"]);
  const [price,cost,fixed,days,sales]=values.map(Number);
  const valid=values.every(v=>v.trim()&&Number.isFinite(Number(v))&&Number(v)>=0)&&days>0&&days<=31&&Number.isInteger(days)&&price>0;
  const margin=price-cost;
  const cash=sales*days*margin-fixed;
  const fmt=(n:number)=>n.toLocaleString("en-KE",{maximumFractionDigits:2});
  return <section className="mx-auto max-w-3xl px-5 py-10">
    <h1 className="text-3xl font-bold text-navy">How many daily sales cover your costs?</h1>
    <p className="my-4 leading-7">Enter Kenyan shillings for the first three fields. Include owner pay in fixed costs if you want the business to cover your time. The starting example is a print shop.</p>
    <div className="grid gap-4 sm:grid-cols-2">{["Average sale","Direct cost per sale","Monthly fixed costs","Trading days per month","Expected daily sales"].map((label,i)=>
      <label key={label}>{label}<input className="mt-1 block w-full rounded-lg border p-3" type="number" min="0" step={i===3?1:"any"} value={values[i]} onChange={e=>set(values.map((v,k)=>k===i?e.target.value:v))}/></label>)}</div>
    <div aria-live="polite" className="my-6 rounded-xl bg-navy p-6 text-white">{!valid?"Enter valid nonnegative figures, a positive price and 1 to 31 whole trading days.":<>
      <p className="text-xl font-bold">{margin>0?Math.ceil(fixed/(days*margin))+" daily sales to break even":"No positive contribution per sale"}</p>
      <p className="mt-3">Monthly operating {cash<0?"shortfall":"surplus"} of KES {fmt(Math.abs(cash))} before tax and financing.</p>
    </>}</div>
    <p>Break-even equals monthly fixed costs divided by trading days and contribution per sale, rounded up. This excludes startup recovery, inventory timing and capacity limits. Entries stay on your device.</p>
    <Link className="mt-5 inline-block font-bold text-teal-800 underline" href="/store">Explore business plans</Link>
  </section>;
}
