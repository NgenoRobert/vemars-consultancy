"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import plans from "@/app/store/plans.json";
import { slugFor } from "@/app/store/slugs";

const id=process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-J3DWFF0MZ0";
const enabled=/^G-[A-Z0-9]+$/.test(id);
const key="vemars-ga-choice";
type Browser=Window & {dataLayer?:unknown[]; gtag?:(...args:unknown[])=>void};
function choice(){
  try{return localStorage.getItem(key)}catch{return null}
}

export function storeEvent(event:string,plan:string,tier=""){
  const data={plan,tier};
  try{
    track(event,data);
    if(enabled && choice()==="yes") (window as Browser).gtag?.("event",event,data);
  }catch{/* Measurement must never block an order. */}
}

export default function SiteMeasurement(){
  const path=usePathname();
  const [status,setStatus]=useState("loading");
  useEffect(()=>{setStatus(choice()||"ask")},[]);
  useEffect(()=>{
    if(!enabled || status!=="yes")return;
    const w=window as Browser;
    if(!w.gtag){
      w.dataLayer=w.dataLayer||[];
      w.gtag=function(){w.dataLayer!.push(arguments)};
      w.gtag("js",new Date());
      w.gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
        page_location:location.origin+path,page_referrer:""});
      const script=document.createElement("script");
      script.async=true;
      script.src="https://www.googletagmanager.com/gtag/js?id="+id;
      document.head.appendChild(script);
    }
    w.gtag("event","page_view",{page_location:location.origin+path,page_referrer:""});
    const item=plans.find(p=>path==="/store/"+slugFor(p.id));
    if(item)w.gtag("event","plan_view",{plan:item.plan});
  },[path,status]);
  useEffect(()=>{
    const item=plans.find(p=>path==="/store/"+slugFor(p.id));
    if(item)track("plan_view",{plan:item.plan});
    function click(e:MouseEvent){
      const href=e.target instanceof Element ? e.target.closest("a")?.getAttribute("href"):null;
      const preview=plans.find(p=>p.preview===href);
      if(preview)storeEvent("plan_preview",preview.plan);
      if(href==="/vemars-company-profile.pdf")storeEvent("profile_download","Company profile");
    }
    document.addEventListener("click",click);
    return ()=>document.removeEventListener("click",click);
  },[path]);
  function decide(value:string){
    try{localStorage.setItem(key,value)}catch{setStatus("no");return}
    setStatus(value);
    if(status==="yes" && value==="no")location.reload();
  }
  if(!enabled||status==="loading")return null;
  if(status!=="ask")return path==="/privacy" ? <div className="bg-navy p-4 text-center text-white">
    <button className="underline" onClick={()=>decide(status==="yes"?"no":"yes")}>{status==="yes"?"Turn off":"Allow"} Google Analytics</button>
  </div>:null;
  return <aside aria-label="Optional analytics" className="fixed bottom-4 left-4 right-4 z-50 max-w-md rounded-xl border bg-white p-5 text-sm text-navy shadow-lg">
    Allow Google Analytics cookies to measure visits and store activity? Change your choice in our <a href="/privacy" className="underline">privacy policy</a>.
    <div className="mt-3 flex gap-4">{["no","yes"].map(v=><button key={v} className="rounded-lg border px-4 py-2 font-bold" onClick={()=>decide(v)}>{v==="yes"?"Allow":"Decline"}</button>)}</div>
  </aside>;
}
