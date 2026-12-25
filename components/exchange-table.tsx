"use client";

import { useEffect, useState } from "react";

const codes = ["USD","EUR","GBP","UGX","TZS","RWF"];
type Quote = { rates: Record<string,number>; date: string };

export default function ExchangeTable() {
  const [amount,setAmount] = useState("1");
  const [quote,setQuote] = useState<Quote>();
  const [error,setError] = useState(false);
  const [attempt,setAttempt] = useState(0);

  useEffect(()=>{
    const controller = new AbortController();
    let current = true;
    const timer = setTimeout(()=>controller.abort(),10000);
    fetch("https://open.er-api.com/v6/latest/USD",{signal:controller.signal})
      .then(response=>response.json())
      .then(data=>{
        if(data.result!=="success" || ![...codes,"KES"].every(code=>Number.isFinite(data.rates[code]) && data.rates[code]>0)) throw Error();
        const date = new Date(data.time_last_update_utc).toISOString().slice(0,10);
        if(current) setQuote({rates:data.rates,date});
      })
      .catch(()=>{if(current) setError(true);})
      .finally(()=>clearTimeout(timer));
    return ()=>{current=false; controller.abort(); clearTimeout(timer);};
  },[attempt]);

  const valid = Number(amount)>0 && Number(amount)<=1e12;
  return <section className="rounded-xl border bg-white p-6">
    <h2 className="text-2xl font-bold text-navy">Exchange rates in Kenyan shillings</h2>
    <p className="my-3 text-sm text-slate-600">Daily reference rates from <a className="underline" href="https://www.exchangerate-api.com/">ExchangeRate-API</a>. Bank rates and fees may differ.</p>
    {error ? <p role="alert">Rates unavailable. <button className="font-bold underline" onClick={()=>{setError(false);setAttempt(n=>n+1);}}>Try again</button></p> :
      !quote ? <p role="status">Loading rates...</p> : <>
        <label className="block text-sm font-bold">Amount in each foreign currency
          <input className="form-field my-2 w-full" type="number" min="0" max="1000000000000" step="any" value={amount} onChange={e=>setAmount(e.target.value)}/>
        </label>
        {!valid ? <p role="alert">Enter an amount above zero and up to one trillion.</p> :
          <table className="w-full text-right tabular-nums">
            <caption className="py-2 text-left text-sm">Rates as of {quote.date} UTC</caption>
            <thead><tr><th className="text-left">Currency</th><th>Value in KES</th></tr></thead>
            <tbody>{codes.map(code=><tr key={code} className="border-t">
              <th className="py-2 text-left">{code}</th>
              <td>{(Number(amount)*quote.rates.KES/quote.rates[code]).toLocaleString("en-KE",{minimumFractionDigits:2,maximumFractionDigits:5})}</td>
            </tr>)}</tbody>
          </table>}
      </>}
  </section>;
}
