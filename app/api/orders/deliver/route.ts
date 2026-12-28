import { createHash, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";
import { storage } from "@/lib/store-sync";
import training from "@/app/credit-monitor/product.json";
import bundles from "@/app/store/bundles.json";
import templates from "@/app/store/templates.json";
import plans from "@/app/store/plans.json";

export const maxDuration = 30;
const respond=(status:number,id?:string)=>Response.json({id},{status,headers:{"Cache-Control":"private, no-store"}});

export async function POST(req:Request){
  const config=storage();
  let checks:Record<string,string>;
  try {
    checks=JSON.parse(process.env.ORDER_FILE_CHECKS || "{}");
    if (!checks) return respond(503);
  } catch {return respond(503);}
  const secret=process.env.ORDERS_SYNC_PASSWORD;
  const key=process.env.RESEND_API_KEY,from=process.env.RESEND_FROM_EMAIL;
  if(!config||!secret||secret.length<24||!key||!from)return respond(503);
  const supplied=Buffer.from(req.headers.get("authorization")||"");
  const expected=Buffer.from("Bearer "+secret);
  if(supplied.length!==expected.length||!timingSafeEqual(supplied,expected))return respond(401);
  const ref=req.headers.get("x-order-ref")||"";
  const length=Number(req.headers.get("content-length"));
  if(!/^VEM-[0-9A-F]{12}$/.test(ref)||req.headers.get("content-type")!=="application/octet-stream"||
     !Number.isInteger(length)||length<=0||length>4400000)return respond(400);
  try{
    const query=new URLSearchParams({select:"email,plan,tier,amount",ref:"eq."+ref,limit:"1"});
    const lookup=await fetch(config.endpoint+"?"+query,{
      cache:"no-store",redirect:"error",signal:AbortSignal.timeout(6000),headers:{apikey:config.key}
    });
    if(!lookup.ok)return respond(503);
    const [order]=await lookup.json();
    if(!order)return respond(404);
    const bundle=bundles.find(b=>b.plan===order.plan);
    const listing=plans.find(p=>p.plan===order.plan);
    const template=templates.find(t=>t.plan===order.plan);
    const software=order.plan===training.plan ? training : undefined;
    const fixed=bundle??template??software;
    const price=fixed ? (order.tier==="Premium" ? fixed.price : undefined)
      : listing?.tiers.find(([name])=>name===order.tier)?.[1];
    // Honour existing Premium orders recorded at the original Excel launch prices.
    const launchOrder=template && order.tier==="Premium" && order.amount===(template.slug==="payroll"?2000:1500);
    if(!price||(!launchOrder && Number(price.replace(/,/g,""))!==order.amount))return respond(409);
    if(req.headers.get("x-order-amount")!==String(order.amount)||
       req.headers.get("x-recipient-check")!==createHash("sha256").update(order.email).digest("hex"))return respond(409);
    const data=Buffer.from(await req.arrayBuffer());
    if(data.length!==length)return respond(409);
    // Bundle uploads prefix the two original ZIPs with the first ZIP length (uint32 BE).
    if(bundle && data.length<5)return respond(409);
    const split=bundle ? 4+data.readUInt32BE(0) : 0;
    if(bundle && (split<=4||split>=length))return respond(409);
    const parts=bundle ? [data.subarray(4,split),data.subarray(split)] : [data];
    const attachments=[];
    for(const [i,part] of parts.entries()){
      const member=plans.find(p=>p.plan===(bundle ? bundle.members[i] : order.plan));
      if(!member&&!template&&!software)return respond(409);
      const sha=software?.sha??checks[(template?.plan??member!.plan)+"|"+order.tier];
      if(!/^[a-f0-9]{64}$/.test(sha))return respond(503);
      if(createHash("sha256").update(part).digest("hex")!==sha)return respond(409);
      const filename="Vemars-"+(software?.slug??template?.slug??member!.preview.slice(1).replace("-preview.pdf",""))+"-"+order.tier+(order.tier==="Basic"?".pdf":".zip");
      attachments.push({filename,content:part.toString("base64")});
    }
    const product=software?.plan??(template?template.plan:order.plan+(bundle?" bundle":" business plan"));
    const instructions=software?"Extract the ZIP and open index.html. See START HERE.txt and LICENCE.txt. Your order reference is proof of your single-user training licence. Use fictional data only.":template?"Extract the ZIP and start with the Example workbook. Save a copy of Blank for your own data. Check rates and assumptions before use.":bundle?"Extract each ZIP into a separate folder.":order.tier==="Basic"?"Open the attached PDF to read your plan.":"Extract the ZIP file before opening your documents.";
    const review="How did the documents help? Reply with one thing you found useful or would improve. Feedback stays private unless you give permission to publish it.";
    const details=[product,order.tier+" package","KES "+order.amount.toLocaleString("en-KE"),ref];
    const mail=new Resend(key);
    const result=await mail.emails.send({
      from,to:order.email,replyTo:"info@vemarsconsultancy.co.ke",
      subject:"Your Vemars documents | "+product+" | "+ref,
      text:["Thank you for your payment.",...details,instructions,review,"For support, reply to this email with your order reference.","Vemars Consultancy"].join("\n"),
      html:'<div style="max-width:540px;margin:auto;font:16px/1.6 Arial;color:#003b60"><h2>Vemars Consultancy</h2><p>Thank you for your payment. Your documents are attached.</p><div style="padding:16px;background:#edf9f6">'+details.join("<br>")+'</div><p>'+instructions+'</p><p>'+review+'</p><p>For support, reply with your order reference.</p><small>Insight. Strategy. Growth.</small></div>',
      attachments
    },{idempotencyKey:"documents-"+ref});
    if(!result.data?.id)return respond(result.error?.statusCode===409?409:502);
    return respond(200,result.data.id);
  }catch{return respond(503);}
}
