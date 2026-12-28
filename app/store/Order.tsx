"use client";
import { storeEvent } from "@/components/site-measurement";
import { useRef, useState } from "react";

export default function Order({plan,tier,price}:{plan:string;tier:string;price:string}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const requestId=useRef("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [receipt,setReceipt]=useState("");
  const field="block w-full rounded-lg border border-slate-300 px-3 py-2 mt-1 font-normal";
  return <>
    <button className="mt-auto rounded-lg bg-teal-800 p-3 font-bold text-white" onClick={()=>{dialog.current?.showModal();storeEvent("order_open",plan,tier)}}>Order {plan==="Vemars Credit Monitor Learning Edition"?"Learning Edition":tier}</button>
    <dialog ref={dialog} aria-label={plan+" order"} className="m-auto w-[94%] max-w-lg rounded-2xl p-6 text-slate-800 backdrop:bg-slate-900/60" onCancel={e=>{if(busy)e.preventDefault()}}>
      <button className="float-right p-1 text-sm underline" disabled={busy} onClick={()=>dialog.current?.close()}>Close</button>
      <h3 className="text-xl font-bold text-navy">{plan} {plan==="Vemars Credit Monitor Learning Edition"||plan.endsWith("Excel template")?"":plan.includes(" + ")?"bundle":"business plan"}</h3>
      <p className="my-3 rounded-lg bg-teal-50 p-3 font-bold text-teal-900">{tier} · KES {price}</p>
      {receipt ? <div role="status"><p>{receipt}</p><p className="mt-3">Payment pending. We will email payment instructions and deliver your files by email after verification.</p>
      <button className="mt-4 underline" onClick={()=>{requestId.current="";setReceipt("");dialog.current?.close()}}>Start another order</button></div> :
      <form className="space-y-3 text-sm" onSubmit={async e=>{
        e.preventDefault();
        if(busy)return;
        const data=Object.fromEntries(new FormData(e.currentTarget));
        setBusy(true);setError("");
        try {
          requestId.current ||= crypto.randomUUID();
          const response=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,plan,tier,id:requestId.current})});
          const result=await response.json();
          if(!response.ok){setError(result.error||"Please try again.");return;}
          storeEvent("order_requested",plan,tier);
          setReceipt("Order request "+result.ref+" received. "+(result.confirmed?"Check your email for confirmation.":"Confirmation email unavailable. Please keep this reference and contact info@vemarsconsultancy.co.ke."));
        } catch {setError("We could not confirm submission. Retry here or contact info@vemarsconsultancy.co.ke.");}
        finally {setBusy(false);}
      }}>
        <fieldset disabled={busy} className="space-y-3">
          {plan==="Vemars Credit Monitor Learning Edition" && <label className="block"><input type="checkbox" required name="trainingTerms" value="accepted"/> I accept a perpetual, single-user licence for version 1.0. Fictional training data only. No sharing, resale or live lending use.</label>}
          <label className="block">Full name<input className={field} name="name" autoComplete="name" required maxLength={100}/></label>
          <label className="block">Delivery email<input className={field} name="email" type="email" autoComplete="email" required maxLength={254}/></label>
          <label className="block">Phone (optional)<input className={field} name="phone" type="tel" autoComplete="tel" maxLength={30}/></label>
          <label className="block">Additional instructions (optional)<textarea className={field} name="notes" rows={2} maxLength={600}/></label>
          <input hidden name="website" autoComplete="off"/>
          <p>No payment is taken here. We will email instructions and send your files within one business day after payment verification. <a className="underline" href="/delivery-refunds" target="_blank" rel="noreferrer">Delivery and refunds</a>. Please exclude sensitive details. <a className="underline" href="/privacy" target="_blank" rel="noreferrer">Privacy policy</a></p>
          {error && <p role="alert" className="text-red-800">{error}</p>}
          <button className="w-full rounded-lg bg-teal-800 p-3 font-bold text-white">{busy?"Submitting…":"Submit order request"}</button>
        </fieldset>
      </form>}
    </dialog>
  </>;
}
