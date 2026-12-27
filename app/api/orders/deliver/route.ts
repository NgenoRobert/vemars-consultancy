import { createHash, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";
import { storage } from "@/lib/store-sync";
import plans from "@/app/store/plans.json";

export const maxDuration = 30;
const respond=(status:number,id?:string)=>Response.json({id},{status,headers:{"Cache-Control":"private, no-store"}});

export async function POST(req:Request){
  const config=storage();
  let checks:Record<string,string>;
  try {
    checks=JSON.parse(process.env.ORDER_FILE_CHECKS || "{}");
    if (!checks || !plans.every(p=>p.tiers.every(([tier])=>/^[a-f0-9]{64}$/.test(checks[p.plan+"|"+tier])))) return respond(503);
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
    const listing=plans.find(p=>p.plan===order.plan);
    const tier=listing?.tiers.find(([name])=>name===order.tier);
    if(!listing||!tier||Number(tier[1].replace(/,/g,""))!==order.amount)return respond(409);
    const item={plan:listing.plan,tier:tier[0],amount:order.amount,
      sha:checks[listing.plan+"|"+tier[0]],
      file:"Vemars-"+listing.preview.slice(1).replace("-preview.pdf","")+"-"+tier[0]+(tier[0]==="Basic"?".pdf":".zip")};
    if(req.headers.get("x-order-amount")!==String(item.amount)||
       req.headers.get("x-recipient-check")!==createHash("sha256").update(order.email).digest("hex"))return respond(409);
    const data=Buffer.from(await req.arrayBuffer());
    if(data.length!==length||createHash("sha256").update(data).digest("hex")!==item.sha)return respond(409);
    const product=item.plan+" business plan";
    const instructions=item.file.endsWith(".zip")?"Extract the ZIP file before opening your documents.":"Open the attached PDF to read your plan.";
    const details=[product,item.tier+" package","KES "+item.amount.toLocaleString("en-KE"),ref];
    const mail=new Resend(key);
    const result=await mail.emails.send({
      from,to:order.email,replyTo:"info@vemarsconsultancy.co.ke",
      subject:"Your Vemars documents | "+product+" | "+ref,
      text:["Thank you for your payment.",...details,instructions,"For support, reply to this email with your order reference.","Vemars Consultancy"].join("\n"),
      html:'<div style="max-width:540px;margin:auto;font:16px/1.6 Arial;color:#003b60"><h2>Vemars Consultancy</h2><p>Thank you for your payment. Your documents are attached.</p><div style="padding:16px;background:#edf9f6">'+details.join("<br>")+'</div><p>'+instructions+'</p><p>For support, reply with your order reference.</p><small>Insight. Strategy. Growth.</small></div>',
      attachments:[{filename:item.file,content:data.toString("base64")}]
    },{idempotencyKey:"documents-"+ref});
    if(!result.data?.id)return respond(result.error?.statusCode===409?409:502);
    return respond(200,result.data.id);
  }catch{return respond(503);}
}
