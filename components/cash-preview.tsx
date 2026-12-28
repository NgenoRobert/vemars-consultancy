"use client";

import { useState } from "react";
import Link from "next/link";
const kes=new Intl.NumberFormat("en-KE",{maximumFractionDigits:0});

export default function CashPreview(){
  const [loss,setLoss]=useState(20);
  const balance=(month:number)=>50000+month*(7000-1000*loss);
  const first=Array.from({length:12},(_,i)=>i+1).find(m=>balance(m)<0);
  return <section className="container-wide mb-8 grid gap-6 rounded-2xl bg-[#002941] p-6 text-white md:grid-cols-2 md:p-8" aria-labelledby="cash-heading">
    <div>
      <p className="eyebrow !text-teal-200">Cash flow simulator</p>
      <h2 id="cash-heading" className="my-3 text-2xl font-bold">What if monthly receipts fall?</h2>
      <p className="text-sm leading-6 text-slate-200">Start with KES 50,000 in cash. Each month you expect KES 100,000 in receipts and KES 93,000 in payments. Test a sustained drop in collections over 12 months.</p>
      <label className="mt-5 flex justify-between font-bold" htmlFor="loss">Drop in monthly receipts <span className="text-teal-200">{loss}%</span></label>
      <input id="loss" className="my-2 h-6 w-full accent-teal-300" type="range" min="0" max="40" value={loss} onChange={e=>setLoss(Number(e.target.value))}/>
      <Link href="/store/feasibility" className="text-sm font-bold text-teal-200 underline">Calculate your break-even sales</Link>
      <Link href="/store#excel" className="mt-3 block text-sm font-bold text-teal-200 underline">Explore the Excel templates</Link>
    </div>
    <div className="rounded-xl bg-white/10 p-5">
      <p className="text-sm text-slate-200">Illustrative closing cash · Month 12</p>
      <div aria-live="polite">
        <p className="my-1 text-2xl font-bold tabular-nums">KES {kes.format(balance(12))}</p>
        <p className="text-sm">{first?"First cash shortfall in month "+first:"Cash covers all 12 months"}</p>
      </div>
      <div aria-hidden="true" className="relative mt-4 flex h-32 gap-1 border-b border-white/20">
        <div className="absolute inset-x-0 top-1/2 border-t border-white/60"/>
        {Array.from({length:12},(_,i)=>{
          const v=balance(i+1);
          return <div className="relative flex-1" key={i} title={"Month "+(i+1)+" · KES "+kes.format(v)}>
            <div className={"absolute inset-x-0 motion-safe:transition-all "+(v>=0?"bottom-1/2 rounded-t bg-teal-200":"top-1/2 rounded-b bg-orange-300")}
              style={{height:Math.abs(v)*48/Math.max(50000,Math.abs(balance(12)))+"%"}}/>
          </div>;
        })}
      </div>
      <div className="mt-1 flex justify-between text-xs text-slate-200"><span>Month 1</span><span>Month 12</span></div>
    </div>
  </section>;
}
