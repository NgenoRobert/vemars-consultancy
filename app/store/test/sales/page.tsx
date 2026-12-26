"use client";

import { FormEvent, useState } from "react";

type Order = {name:string;status:string;amount:number;date:string;code:string};

export default function Sales(){
  const [rows,setRows]=useState<Order[]>();
  const [message,setMessage]=useState("");
  async function load(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=event.currentTarget;
    const password=new FormData(form).get("password");
    form.reset();
    setRows(undefined);
    setMessage("Checking test orders...");
    try {
      const res=await fetch("/api/store/sales",{method:"POST",headers:{Authorization:"Bearer "+password},cache:"no-store"});
      const data=await res.json();
      if(!res.ok) return setMessage(data.error);
      setRows(data.orders);
      setMessage(data.orders.length ? "" : "No matching sample orders.");
    } catch { setMessage("Unable to load orders."); }
  }
  const paid=rows?.filter(row=>row.status==="success") ?? [];
  return <section className="container-wide py-12">
    <h1 className="text-3xl font-bold text-navy">Test sales dashboard</h1>
    <p className="my-4">Sample orders from the latest 100 Paystack transactions. All amounts are simulated.</p>
    {!rows ? <form onSubmit={load} className="max-w-sm">
      <label>Dashboard password<input className="form-field mb-4" name="password" type="password" required autoComplete="off"/></label>
      <button className="button-primary">View test orders</button>
    </form> : <>
      <div className="mb-6 flex flex-wrap justify-between rounded-xl bg-navy p-6 text-white">
        <strong>{paid.length} successful orders / KES {paid.reduce((sum,r)=>sum+r.amount,0).toLocaleString("en-KE")}</strong>
        <button className="underline" onClick={()=>{setRows(undefined);setMessage("");}}>Close dashboard</button>
      </div>
      <div className="overflow-x-auto"><table className="w-full text-left">
        <thead><tr>{["Created (EAT)","Order suffix","Package","Status","KES"].map(t=><th key={t} className="p-3">{t}</th>)}</tr></thead>
        <tbody>{rows.map(r=><tr className="border-t" key={r.code}>
          <td className="p-3">{new Date(r.date).toLocaleString("en-GB",{timeZone:"Africa/Nairobi"})}</td>
          <td>{r.code}</td><td>{r.name}</td><td>{r.status}</td><td>{r.amount}</td>
        </tr>)}</tbody>
      </table></div>
    </>}
    <p role="status">{message}</p>
  </section>;
}
