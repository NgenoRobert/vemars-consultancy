import { testReceipt, validRecovery } from "@/lib/test-receipt";
﻿import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { packages, testConfig } from "@/lib/paystack-test";

export const dynamic = "force-dynamic";
const cookie = "vemars_test_order";
const disabled = () => new Response(null,{status:404});
const errorPage = (origin:string,status:string) =>
  NextResponse.redirect(origin+"/store/test?status="+status,303);

async function paystack(path:string,key:string,body?:object) {
  const response = await fetch("https://api.paystack.co/transaction/"+path,{
    method:body ? "POST" : "GET",
    headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},
    body:body ? JSON.stringify(body) : undefined,
    cache:"no-store",redirect:"error",signal:AbortSignal.timeout(15000)
  });
  if(!response.ok) throw Error("Transaction request failed");
  const payload = await response.json();
  if(payload.status !== true || !payload.data) throw Error("No transaction");
  return payload.data;
}

export async function POST(req:NextRequest) {
  const config = testConfig(req.headers.get("origin") ?? undefined);
  if(!config || req.headers.get("origin")!==config.origin) return disabled();
  const {origin,key} = config;
  try {
    const form = await req.formData();
    const item = packages.find(p=>p.id===form.get("tier"));
    if(!item) return errorPage(origin,"start");
    const email = String(form.get("email") || "").trim();
    if(email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return errorPage(origin,"start");
    const reference = "vemars-"+item.id+"-"+randomUUID();
    const data = await paystack("initialize",key,{
      reference,email,amount:item.amount,currency:"KES",channels:["card","mobile_money"],
      callback_url:origin+"/api/store/test"
    });
    const url = new URL(data.authorization_url);
    if(url.origin!=="https://checkout.paystack.com" || data.reference!==reference) return errorPage(origin,"start");
    const response = NextResponse.redirect(url,303);
    response.cookies.set(cookie,reference,{httpOnly:true,secure:origin.startsWith("https:"),sameSite:"lax",path:"/api/store/test",maxAge:1800});
    return response;
  } catch {return errorPage(origin,"start");}
}

export async function GET(req:NextRequest) {
  const config = testConfig(req.nextUrl.origin);
  if(!config) return disabled();
  const {origin,key} = config;
  const order = req.nextUrl.searchParams.get("order");
  const proof = req.nextUrl.searchParams.get("proof");
  if ((order===null)!==(proof===null)) return errorPage(origin,"expired");
  const reference = order ?? req.cookies.get(cookie)?.value;
  const returned = req.nextUrl.searchParams.get("reference") ?? req.nextUrl.searchParams.get("trxref");
  const item = packages.find(p=>reference?.startsWith("vemars-"+p.id+"-"));
  if(!item || !reference || !/^vemars-(basic|standard|premium)-[a-f0-9-]{36}$/.test(reference) || (returned!==null && returned!==reference))
    return errorPage(origin,"expired");
  if(order && !validRecovery(reference,proof ?? "",Date.now())) return errorPage(origin,"expired");
  try {
    const tx = await paystack("verify/"+reference,key);
    if(tx.domain!=="test" || tx.status!=="success" || tx.amount!==item.amount ||
       tx.currency!=="KES" || tx.reference!==reference) return errorPage(origin,"pending");
    const paid = Date.parse(tx.paid_at ?? tx.paidAt);
    if(!Number.isFinite(paid) || paid>Date.now() || Date.now()-paid >= (order ? 86400000 : 1800000)) return errorPage(origin,"expired");
    const bytes = await readFile(path.join(process.cwd(),"test-assets",item.id+(item.id==="basic"?".pdf":".zip")));
    if(!order) await testReceipt(origin,reference,item.name,item.amount,tx.customer?.email);
    const extension = item.id==="basic" ? "pdf" : "zip";
    return new Response(new Uint8Array(bytes),{headers:{
      "Content-Type":"application/"+extension,
      "Content-Disposition":"attachment; filename=Vemars-"+item.id+"-sample."+extension,
      "Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"
    }});
  } catch {return errorPage(origin,"pending");}
}
