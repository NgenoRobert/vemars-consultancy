import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { packages, testConfig } from "@/lib/paystack-test";

const reply = (body:object,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
export async function POST(req:NextRequest) {
  const origin = req.headers.get("origin");
  const config = testConfig(origin ?? undefined);
  const password = process.env.TEST_SALES_PASSWORD;
  if(!config || origin!==config.origin || !password || password.length<32) return reply({error:"Test sales dashboard is not enabled."},404);
  const input=Buffer.from(req.headers.get("authorization") ?? "");
  const expected=Buffer.from("Bearer "+password);
  if(input.length!==expected.length || !timingSafeEqual(input,expected)) return reply({error:"Access denied."},403);
  try {
    const response=await fetch("https://api.paystack.co/transaction?perPage=100&page=1",{
      headers:{Authorization:"Bearer "+config.key},cache:"no-store",redirect:"error",signal:AbortSignal.timeout(10000)
    });
    const payload=await response.json();
    if(!response.ok || payload.status!==true || !Array.isArray(payload.data)) throw Error();
    const orders=[];
    for(const tx of payload.data){
      if(tx.domain!=="test" || tx.currency!=="KES" ||
        !/^vemars-(basic|standard|premium)-[a-f0-9-]{36}$/.test(tx.reference)) continue;
      const item=packages.find(p=>tx.reference.startsWith("vemars-"+p.id+"-"));
      if(!item || item.amount!==tx.amount) continue;
      orders.push({name:item.name,status:tx.status,amount:item.amount/100,
        date:tx.created_at ?? tx.createdAt,code:tx.reference.slice(-8)});
    }
    return reply({orders});
  }catch { return reply({error:"Unable to retrieve test transactions."},502); }
}
