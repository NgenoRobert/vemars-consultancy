import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { PDFDocument, rgb } from "pdf-lib";
import { testAmount, testConfig } from "@/lib/paystack-test";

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
    const email = String((await req.formData()).get("email") || "").trim();
    if(email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return errorPage(origin,"start");
    const reference = "vemars-demo-"+randomUUID();
    const data = await paystack("initialize",key,{
      reference,email,amount:testAmount,currency:"KES",channels:["card","mobile_money"],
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
  const reference = req.cookies.get(cookie)?.value;
  const returned = req.nextUrl.searchParams.get("reference") ?? req.nextUrl.searchParams.get("trxref");
  if(!reference || !/^vemars-demo-[a-f0-9-]{36}$/.test(reference) || (returned!==null && returned!==reference))
    return errorPage(origin,"expired");
  try {
    const tx = await paystack("verify/"+reference,key);
    if(tx.domain!=="test" || tx.status!=="success" || tx.amount!==testAmount ||
       tx.currency!=="KES" || tx.reference!==reference) return errorPage(origin,"pending");
    const pdf=await PDFDocument.create();
    const page=pdf.addPage([595,420]);
    page.drawRectangle({x:0,y:315,width:595,height:105,color:rgb(0,.23,.38)});
    page.drawText("VEMARS   /   DIGITAL STORE",{x:36,y:356,size:21,color:rgb(1,1,1)});
    page.drawText("Test payment verified",{x:36,y:255,size:22});
    page.drawText("Sample PDF   |   KES "+testAmount/100+" simulated   |   No funds collected",{x:36,y:205,size:13});
    page.drawText(reference,{x:36,y:160,size:11});
    page.drawText("For testing only. This document is not a receipt or tax invoice.",{x:36,y:64,size:11});
    return new Response(new Uint8Array(await pdf.save()),{headers:{
      "Content-Type":"application/pdf","Content-Disposition":"attachment; filename=Vemars-test.pdf",
      "Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"
    }});
  } catch {return errorPage(origin,"pending");}
}
