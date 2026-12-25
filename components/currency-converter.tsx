"use client";

import { useEffect, useState } from "react";
import { ArrowLeftRight } from "lucide-react";

type Feed = { rates: Record<string, number>; date: string };
const currencies = "KES USD EUR GBP UGX TZS RWF BIF ETB SOS SSP ZAR AED SAR INR CNY JPY CAD AUD CHF".split(" ");

export function CurrencyConverter() {
  const [feed, setFeed] = useState<Feed>();
  const [failed, setFailed] = useState(false);
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("KES");
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let mounted = true;
    fetch("https://open.er-api.com/v6/latest/USD", { signal: controller.signal })
      .then(response => response.json())
      .then(data => {
        if (data.result !== "success" || !data.rates?.KES) throw Error();
        const date = new Date(data.time_last_update_utc).toISOString().slice(0,10);
        if (mounted) setFeed({ rates: data.rates, date });
      })
      .catch(() => { if (mounted) setFailed(true); })
      .finally(() => clearTimeout(timer));
    return () => { mounted = false; clearTimeout(timer); controller.abort(); };
  }, []);

  const pair = from !== to;
  const rate = !pair ? 1 : quote ? Number(quote) : feed ? feed.rates[to] / feed.rates[from] : NaN;
  const value = Number(amount) * rate;
  const valid = Number.isFinite(rate) && rate > 0;
  const currency = (label: string, code: string, change: (code:string)=>void) => (
    <label className="min-w-0 flex-1 text-sm font-semibold">{label}
      <select className="form-field mt-2 w-full" value={code} onChange={e=>{change(e.target.value);setQuote("");}}>
        {currencies.map(item => <option key={item}>{item}</option>)}
      </select>
    </label>
  );
  return <div className="mt-5 space-y-5">
    <div className="flex items-end gap-2">
      {currency("From",from,setFrom)}
      <button aria-label="Swap currencies" className="rounded-lg bg-teal-50 p-3 text-teal-900"
        onClick={()=>{setFrom(to);setTo(from);setQuote("");}}><ArrowLeftRight size={20}/></button>
      {currency("To",to,setTo)}
    </div>
    <label className="block text-sm font-semibold">Amount ({from})
      <input className="form-field mt-2 w-full" type="number" min="0" step="any" value={amount} onChange={e=>setAmount(e.target.value)}/>
    </label>
    {pair && <label className="block text-sm font-semibold">Optional bank rate ({to} per 1 {from})
      <input className="form-field mt-2 w-full" type="number" min="0" step="any" placeholder="Leave blank for the reference rate" value={quote} onChange={e=>setQuote(e.target.value)}/>
    </label>}
    <div aria-live="polite" className="rounded-xl bg-navy p-5 text-white">
      {valid ? <>
        <p className="text-sm text-teal-200">1 {from} = {rate.toLocaleString("en-KE",{maximumSignificantDigits:8})} {to}</p>
        <p className="my-2 break-words text-2xl font-bold">{amount && Number(amount)>=0 && Number.isFinite(value) ? value.toLocaleString("en-KE",{style:"currency",currency:to,currencyDisplay:"code"}) : "Enter a non-negative amount."}</p>
        <p className="text-sm">{!pair ? "Same currency" : quote ? "Your bank rate" : "Reference rate as of "+feed?.date+" UTC"}</p>
      </> : quote ? "Enter a positive rate." : failed || feed ? "Rate unavailable. Enter a bank rate above." : "Loading reference rates..." }
    </div>
    <p className="text-sm text-slate-600">Estimates exclude fees. Changing currencies clears your bank rate. <a className="underline" href="https://www.exchangerate-api.com/">Rates by ExchangeRate-API</a>.</p>
  </div>;
}
