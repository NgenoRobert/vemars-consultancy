"use client";

import { useEffect, useState } from "react";
import { Car, Egg, Croissant, Shirt, Truck, Flame, Hammer, Utensils, Wine, ChevronDown, FileText, Milk, Scissors, ShoppingBasket, Smartphone } from "lucide-react";
import Link from "next/link";
import { slugFor } from "./slugs";
import plans from "./plans.json";
import Order from "./Order";

const covers: Record<string, {category:string; icon:typeof Car; color:string; description:string}> = {
  packages: {category:"Finance", icon:Smartphone, color:"#006657", description:"Compare a standalone agency with a counter inside five types of existing businesses."},
  retail: {category:"Retail", icon:ShoppingBasket, color:"#98451d", description:"Compare a kiosk, mini supermarket and larger shop. Test margins, stock losses and supplier credit."},
  dairy: {category:"Agriculture", icon:Milk, color:"#375b33", description:"Explore six farm setups from one to 25 cows, including milk prices, borrowing and family labour."},
  "car-wash": {category:"Services", icon:Car, color:"#135983", description:"Check whether a two-bay wash can cover wages and rent through water shortages and slower days."},
  "lpg-retail": {category:"Retail", icon:Flame, color:"#91501d", description:"Estimate cylinder stock, margins and compliance costs for an authorised sealed-cylinder outlet."},
  hardware: {category:"Retail", icon:Hammer, color:"#30556a", description:"Compare stock budgets and sales targets for three sizes of hardware shop."},
  restaurant: {category:"Services", icon:Utensils, color:"#853e32", description:"Test how meal prices, daily orders and food costs affect monthly earnings."},
  "wines-spirits": {category:"Retail", icon:Wine, color:"#70344f", description:"Plan stock, licensing and cash flow for an adults-only licensed retail outlet."},
  poultry: {category:"Agriculture", icon:Egg, color:"#855120", description:"Compare 300, 600 and 1,200 layers. Test egg prices, feed bills and replacement costs."},
  bakery: {category:"Services", icon:Croissant, color:"#934525", description:"Cost loaves, buns and cake slices. Test oven capacity and the effect of unsold batches."},
  boutique: {category:"Retail", icon:Shirt, color:"#743960", description:"Compare three clothing shops and see how sizing, markdowns and slow stock affect cash."},
  agribusiness: {category:"Agriculture", icon:Truck, color:"#216457", description:"Plan a fresh produce delivery route from farm to buyer. Test sorting losses, transport and credit."},
  salon: {category:"Services", icon:Scissors, color:"#633965", description:"Compare three neighbourhoods, from KES 50 haircuts to higher-priced styling appointments."}
};
const categories = ["All", ...Array.from(new Set(plans.map(p => covers[p.id].category)))];

export default function Catalogue() {
  const [filter,setFilter] = useState("All");
  useEffect(() => {
    function openLinkedPlan() {
      const id=location.hash.slice(1);
      if (!plans.some(p => p.id===id)) return;
      setFilter("All");
      requestAnimationFrame(() => {
        const card=document.getElementById(id);
        const packages=card?.querySelector("details");
        if (packages) packages.open=true;
        card?.scrollIntoView({block:"start"});
      });
    }
    openLinkedPlan();
    window.addEventListener("hashchange",openLinkedPlan);
    return () => window.removeEventListener("hashchange",openLinkedPlan);
  },[]);
  const count=plans.filter(p=>filter==="All" || covers[p.id].category===filter).length;
  return <section className="container-wide py-7" aria-label="Business plan catalogue">
    <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
      {categories.map(category=><button key={category} type="button" aria-pressed={category===filter}
        onClick={()=>{
          setFilter(category);
          if(plans.some(p=>"#"+p.id===location.hash)) history.replaceState(history.state,"",location.pathname+location.search);
        }}
        className={"rounded-full border px-4 py-2.5 text-sm font-bold "+(category===filter?"border-navy bg-navy text-white":"border-slate-300 bg-white text-navy hover:border-teal-700")}>
        {category}
      </button>)}
      <span role="status" className="ml-auto text-sm text-slate-600">{count} {count===1?"plan":"plans"}</span>
    </div>
    <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
      {plans.map(({id,plan,tiers,notes,preview},i)=>{
        const {category,icon:Icon,color,description}=covers[id];
        return <article key={id} id={id} hidden={filter!=="All" && category!==filter}
          className="scroll-mt-32 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <header className="relative isolate overflow-hidden px-6 py-5 text-white" style={{background:"linear-gradient(115deg,#082b44,"+color+")"}}>
            <div aria-hidden className="absolute inset-y-0 left-2 w-1 border-x border-white/20" />
            <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-10 -top-4 -z-10 w-52 opacity-20" fill="none" stroke="white">
              {[45,53,61,69,77,85,93,101].map(r=><circle key={r} cx="100" cy="100" r={r}/>)}
            </svg>
            <Icon aria-hidden className="absolute right-7 top-11 opacity-90" size={58} strokeWidth={1.35}/>
            <p className="text-xs font-bold uppercase tracking-widest">Vemars  /  0{i+1}</p>
            <h2 className="mt-5 max-w-[72%] text-2xl font-bold leading-tight"><Link className="hover:underline" href={"/store/"+slugFor(id)}>{plan}</Link></h2>
            <p className="mt-2 text-sm text-white/90">{category} · {tiers[0][2].split("-")[0]} pages</p>
          </header>
          <div className="p-5">
            <p className="min-h-[4.5rem] text-sm leading-6 text-slate-700">{description}</p>
            <div className="my-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-slate-600">From <strong className="text-lg text-navy">KES {tiers[0][1]}</strong></span>
              <a href={preview} aria-label={"Free PDF preview of "+plan} className="inline-flex items-center gap-1 text-sm font-bold text-teal-800 hover:underline"><FileText size={16}/>Free preview</a>
            </div>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg bg-teal-800 px-4 py-3 font-bold text-white hover:bg-teal-900">
                Compare &amp; order <ChevronDown size={18} className="group-open:rotate-180"/>
              </summary>
              {tiers.map(([tier,price,contents])=><div key={tier} className="flex flex-col gap-2 border-b py-4">
                <h3 className="flex justify-between font-bold text-navy">{tier}<span>KES {price}</span></h3>
                <p className="text-sm text-slate-700">{contents}</p>
                <Order plan={plan} tier={tier} price={price}/>
              </div>)}
              <details className="pt-4 text-sm leading-6 text-slate-700">
                <summary className="cursor-pointer font-bold text-teal-800">What do the estimates assume?</summary>
                {notes.map(note=><p className="mt-2" key={note}>{note}</p>)}
              </details>
            </details>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
