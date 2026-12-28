"use client";
import { useState } from "react";
import sample from "./sample.json";

const money = (n:number) => "KES " + n.toLocaleString("en-GB");
const fields = ["branch","product","officer"] as const;
const empty = {branch:"",product:"",officer:""};

export default function Demo(){
  const [filters,setFilters] = useState(empty);
  const loans = sample.filter(x=>fields.every(k=>!filters[k] || x[k]===filters[k]));
  const exposure = (min:number,max=Infinity)=>loans.reduce((n,x)=>n+(x.days>=min && x.days<=max ? x.balance : 0),0);
  const total = exposure(0);
  const pct = (n:number)=>total ? (100*n/total).toFixed(1)+"%" : "N/A";
  const metrics = [
    ["Outstanding",money(total)],["Arrears",money(loans.reduce((n,x)=>n+x.arrears,0))],
    ["PAR30",pct(exposure(30))],["PAR90",pct(exposure(90))]
  ];
  return <section id="demo" className="container-wide scroll-mt-32 py-12 text-navy">
    <p className="eyebrow">Fictional data / 28 December 2026</p>
    <h2 className="my-3 text-3xl font-bold">Portfolio overview</h2>
    <div className="my-5 grid items-end gap-3 sm:grid-cols-4">
      {fields.map((k,i)=><label key={k} className="text-sm font-semibold">{["Branch","Product","Credit officer"][i]}
        <select className="mt-1 block w-full rounded-lg border border-slate-300 bg-white p-3" value={filters[k]} onChange={e=>setFilters({...filters,[k]:e.target.value})}>
          <option value="">All</option>
          {Array.from(new Set(sample.map(x=>x[k]))).sort().map(v=><option key={v}>{v}</option>)}
        </select>
      </label>)}
      <button className="rounded-lg border border-teal-700 p-3 font-semibold text-teal-800" onClick={()=>setFilters(empty)}>Reset filters</button>
    </div>
    <p aria-live="polite" className="mb-3 font-semibold">{loans.length ? loans.length+" of "+sample.length+" loans" : "No loans match these filters. Reset filters to start again."}</p>
    {loans.length>0 && <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map(([name,value])=><div key={name} className="rounded-xl bg-slate-100 p-5">
          <p className="text-sm text-slate-600">{name}</p><strong className="text-xl tabular-nums">{value}</strong>
        </div>)}
      </div>
      <p className="my-4 text-sm text-slate-600">PAR30 and PAR90 show the share of outstanding balances on loans at least 30 and 90 days overdue, respectively.</p>
      <div className="grid items-start gap-6 py-5 lg:grid-cols-[2fr_3fr]">
        <div className="rounded-2xl bg-navy p-6 text-white">
          <h3 className="text-xl font-bold">Balance by days overdue</h3>
          {[[0,0],[1,29],[30,59],[60,89],[90,Infinity]].map(([a,b])=>{
            const n=exposure(a,b);
            return <div key={a} className="mt-6">
              <div className="flex flex-wrap justify-between gap-1 text-sm"><span>{!a?"Current":a===90?"90+":a+"–"+b}</span><span>{money(n)}</span></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20"><div className={a>=90?"h-full bg-orange-300":"h-full bg-emerald-300"} style={{width:pct(n)}} /></div>
            </div>
          })}
        </div>
        <div>
          <h3 className="text-xl font-bold">Loan review queue</h3>
          <p className="my-3 text-sm text-slate-600">Highest scores first. Expand a loan to see the factors. Scores are capped at 100 and illustrate review priorities only.</p>
          <div className="max-h-[30rem] overflow-y-auto rounded-xl border border-slate-200">
            {loans.map(x=><details key={x.id} className="border-b p-4">
              <summary className="cursor-pointer font-semibold">{x.id} · {x.branch} · {x.days} days overdue
                <span className="mt-1 block text-sm text-teal-800">{x.band} · {x.score}/100 · {money(x.arrears)} in arrears</span>
              </summary>
              <div className="mt-3 rounded-lg bg-slate-50 p-4 text-sm">
                <p>{x.product} · {x.officer} · {money(x.balance)} outstanding</p>
                <ul className="my-3">{x.drivers.map(d=><li key={d.label} className="flex justify-between gap-2 py-1">{d.label}<strong>+{d.points}</strong></li>)}</ul>
                {!x.drivers.length && <p>No risk points assigned.</p>}
                <p className="font-semibold">{x.action}</p>
              </div>
            </details>)}
          </div>
        </div>
      </div>
    </>}
  </section>;
}
