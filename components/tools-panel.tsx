"use client";

import { CurrencyConverter } from "@/components/currency-converter";
import Link from "next/link";
import { useState } from "react";
import { calculators, evaluate } from "@/lib/calculators";

export default function Tools() {
  const [index,setIndex]=useState(0);
  const exchange = index === -1;
  const tool=calculators[exchange ? 0 : index];
  const [inputs,setInputs]=useState(()=>tool.fields.map(([,v])=>String(v)));
  const [reportStatus,setReportStatus] = useState<"idle"|"pending"|"error">("idle");
  async function downloadReport() {
    setReportStatus("pending");
    try {
      const values = evaluate(tool,inputs);
      const { payeReport } = await import("@/lib/paye-report");
      const logo = await fetch("/report-logo.png");
      if (!logo.ok) throw Error();
      const bytes = await payeReport(inputs,values,await logo.arrayBuffer());
      const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)],{type:"application/pdf"}));
      const link = document.createElement("a");
      link.href = url;
      link.download = "Vemars-Kenya-PAYE.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      setReportStatus("idle");
    } catch {
      setReportStatus("error");
    }
  }
  let results;
  try {
    results=Object.entries(evaluate(tool,inputs)).map(([label,value])=>(
      <div key={label} className="mb-5"><dt className="text-teal-200">{label}</dt>
        <dd className="break-words text-3xl font-bold">{value.toLocaleString("en-KE",{maximumFractionDigits:2})}</dd>
      </div>
    ));
  } catch(error) {
    results=<p>{(error as Error).message}</p>;
  }
  return <section className="container-wide py-12">
    <h1 className="text-4xl font-bold text-navy">Free tools</h1>
    <p className="my-4">Try the example values or enter your own. Calculations run in your browser.</p>
    <Link className="font-bold text-teal-800 underline" href="/tax-calendar">Open the KRA tax calendar</Link>
    <Link className="mt-3 block font-bold text-teal-800 underline" href="/economy">Compare Kenyan economic indicators and exchange rates</Link>
    <Link className="mt-4 block rounded-xl bg-navy p-5 font-bold text-white" href="/credit-monitor#demo">Try Vemars Credit Monitor &rarr; <span className="block text-sm font-normal text-emerald-200">Explore arrears and loan risk with fictional data</span></Link>
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        <button aria-pressed={exchange} onClick={()=>setIndex(-1)}
          className={"rounded-lg border p-3 text-left text-sm font-bold "+(exchange?"bg-teal-800 text-white":"bg-white text-navy hover:bg-teal-50")}>Exchange rate</button>
        {calculators.map(({name,fields},i)=><button key={name} aria-pressed={i===index}
          onClick={()=>{setIndex(i);setInputs(fields.map(([,v])=>String(v)));}}
          className={"rounded-lg border p-3 text-left text-sm font-bold "+(index===i?"bg-teal-800 text-white":"bg-white text-navy hover:bg-teal-50")}>{name}</button>)}
      </div>
      <div className="rounded-2xl border bg-white p-6">
        <h2 className="text-2xl font-bold text-navy">{exchange ? "Exchange rate calculator" : tool.name}</h2>
        {exchange ? <CurrencyConverter/> : <>
        <p className="my-4 text-sm leading-6 text-slate-600">{tool.note}</p>
        {tool.name === "Kenya PAYE calculator" && <p className="mb-4 flex gap-4 text-sm text-teal-800 underline">
          <a href="https://www.kra.go.ke/individual/filing-paying/types-of-taxes/paye">KRA PAYE guidance</a>
          <a href="https://www.nssf.or.ke/notice-to-employers-year-4-2026-nssf-contribution-rates">NSSF 2026 rates</a>
        </p>}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>{tool.fields.map(([label],i)=><label key={label} className="mb-4 block text-sm font-semibold">{label}
            <input type="number" step="any" min="0" className="form-field mt-2 w-full" value={inputs[i]}
              onChange={e=>setInputs(inputs.map((v,j)=>i===j?e.target.value:v))}/>
          </label>)}</div>
          <dl aria-live="polite" className="min-w-0 rounded-xl [&_dd]:text-xl [&_div:first-child_dd]:text-3xl bg-navy p-5 text-white">{results}</dl>
        </div>
        {tool.name === "Kenya PAYE calculator" && Array.isArray(results) && <div className="mt-5">
          <button className="button-primary" disabled={reportStatus==="pending"} onClick={downloadReport}>{reportStatus==="pending" ? "Creating PDF..." : "Download PAYE report (PDF)"}</button>
          <p className="mt-2 text-sm text-slate-600">Generated on your device. The PDF contains your salary details.</p>
          {reportStatus==="error" && <p role="alert">Unable to create the report. Please try again.</p>}
        </div>}
        </>}
        <Link className="mt-5 inline-block font-bold text-teal-800" href="/contact">Discuss your results with Vemars →</Link>
      </div>
    </div>
  </section>;
}
