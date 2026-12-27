import { timingSafeEqual } from "node:crypto";
import { storage } from "@/lib/store-sync";

export const dynamic="force-dynamic";
function respond(data:unknown,status:number) {
  return Response.json(data,{status,headers:{"Cache-Control":"private, no-store","X-Robots-Tag":"noindex"}});
}

export async function GET(request:Request){
  const config=storage();
  const secret=process.env.ORDERS_SYNC_PASSWORD;
  if(!secret || secret.length<24 || !config)return respond({error:"Sync unavailable"},503);
  const expected=Buffer.from("Bearer "+secret);
  const supplied=Buffer.from(request.headers.get("authorization")||"");
  if(expected.length!==supplied.length || !timingSafeEqual(expected,supplied))
    return respond({error:"Unauthorized"},401);
  const after=new URL(request.url).searchParams.get("after")||"0";
  if(!/^[0-9]{1,15}$/.test(after))return respond({error:"Invalid cursor"},400);
  const query=new URLSearchParams({select:"id,ref,created_at,plan,tier,amount,name,email,phone,notes",id:"gt."+after,order:"id.asc",limit:"100"});
  try {
    const res=await fetch(config.endpoint+"?"+query,{
      cache:"no-store",redirect:"error",signal:AbortSignal.timeout(7000),headers:{apikey:config.key}
    });
    if(res.ok){
      const orders=await res.json();
      if(Array.isArray(orders))return respond({orders},200);
    }
  }catch{}
  return respond({error:"Sync unavailable"},503);
}
