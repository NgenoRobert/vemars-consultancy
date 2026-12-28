import training from "@/app/credit-monitor/product.json";
import bundles from "@/app/store/bundles.json";
import templates from "@/app/store/templates.json";
import plans from "@/app/store/plans.json";
import { saveRequest } from "@/lib/store-sync";
import { createHash } from "node:crypto";
import { Resend } from "resend";

const inbox="info@vemarsconsultancy.co.ke";
const limits=new Map<string,number>();
const fail=(error:string,status=400)=>Response.json({error},{status});

export async function POST(req:Request){
  const invalid="Please check your name, email, phone and package.";
  if(!req.headers.get("content-type")?.startsWith("application/json")||Number(req.headers.get("content-length"))>8192)return fail(invalid);
  const raw=await req.text();
  if(raw.length>8192)return fail(invalid);
  let body;
  try{body=JSON.parse(raw);}catch{return fail(invalid);}
  if(!body||body.website)return fail(invalid);
  const field=(k:string):string=>typeof body[k]==="string"?body[k].trim():"";
  const [name,email,phone,notes,plan,tier,id]=["name","email","phone","notes","plan","tier","id"].map(field);
  const price=plans.find(p=>p.plan===plan)?.tiers.find(t=>t[0]===tier)?.[1] ??
    (tier==="Premium" ? [...bundles,...templates,...(process.env.CREDIT_TRAINING_SALES!=="disabled" && field("trainingTerms")==="accepted" ? [training] : [])].find(b=>b.plan===plan)?.price : undefined);
  if(!price||!name||name.length>100||/[\r\n]/.test(name)||notes.length>600||
    !/^[a-f0-9-]{36}$/i.test(id)||email.length>254||!/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)||
    (phone&&!/^[+0-9() .-]{7,30}$/.test(phone)))return fail(invalid);
  const key=process.env.RESEND_API_KEY,from=process.env.RESEND_FROM_EMAIL;
  const unavailable="Order service unavailable. Please contact "+inbox+".";
  if(!key||!from)return fail(unavailable,503);
  const now=Date.now();
  for(const [k,expiry] of limits)if(expiry<=now)limits.delete(k);
  const token=createHash("sha256").update(JSON.stringify([id,name,email,phone,notes,plan,tier])).digest("hex");
  const address=email.toLowerCase();
  if(limits.has(address)&&!limits.has(token))return fail("Please wait a minute before placing another order.",429);
  limits.set(address,now+60000);limits.set(token,now+60000);
  const ref="VEM-"+token.slice(0,12).toUpperCase();
  const summary=[ref,plan===training.plan||templates.some(t=>t.plan===plan)?plan:plan+" business plan",tier+" package","KES "+price,"Awaiting payment"];
  const mail=new Resend(key);
  try{
    const result=await mail.emails.send({from,to:inbox,replyTo:email,subject:"New order | "+plan+" | "+tier+" | "+ref,
      text:[...summary,"","Customer: "+name,"Email: "+email,"Phone: "+(phone||"Not supplied"),"Instructions: "+(notes||"None")].join("\n")},{idempotencyKey:"order-"+token});
    if(!result.data?.id)return fail(unavailable,503);
  }catch{return fail(unavailable,503);}
  // The delivered staff email remains a recovery copy during a database outage.
  if(process.env.SUPABASE_URL){
    const saved=await saveRequest({ref,name,email,phone,notes,plan,tier,amount:Number(price.replace(/,/g,""))}).catch(()=>false);
    if(!saved)console.error("Reconcile store order from inbox",ref);
  }
  let confirmed=false;
  const next="We will email payment instructions separately. We will send the files to this email address within one business day after payment verification. Delivery and refunds at https://www.vemarsconsultancy.co.ke/delivery-refunds. For help, reply with your order reference.";
  try{
    const result=await mail.emails.send({from,to:email,replyTo:inbox,subject:"Vemars order request received | "+ref,
      text:["Thank you for your order request.",...summary,next,inbox].join("\n"),
      html:'<div style="max-width:540px;margin:auto;font:16px/1.6 Arial;color:#003B60;padding:24px"><img width="160" alt="Vemars Consultancy" src="https://www.vemarsconsultancy.co.ke/report-logo.png"><h2>Order request received</h2><p style="background:#edf9f6;padding:18px">'+summary.join("<br>")+'</p><p>'+next+'</p><p>'+inbox+'</p><small>Insight. Strategy. Growth.</small></div>'},{idempotencyKey:"receipt-"+token});
    confirmed=!!result.data?.id;
  }catch{confirmed=false;}
  return Response.json({ref,confirmed});
}
