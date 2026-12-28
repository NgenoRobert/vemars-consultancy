import { timingSafeEqual } from "node:crypto";
import { Resend } from "resend";

export const maxDuration=30;
const reply=(status:number,id?:string)=>Response.json({id},{status,headers:{"Cache-Control":"no-store"}});

export async function POST(req:Request){
  const secret=process.env.ORDERS_SYNC_PASSWORD;
  const from=process.env.RESEND_FROM_EMAIL,key=process.env.RESEND_API_KEY;
  if(!secret||secret.length<24||!from||!key)return reply(503);
  const actual=Buffer.from(req.headers.get("authorization")||"");
  const expected=Buffer.from("Bearer "+secret);
  if(actual.length!==expected.length||!timingSafeEqual(actual,expected))return reply(401);
  const size=Number(req.headers.get("content-length"));
  if(req.headers.get("content-type")!=="application/json"||!Number.isInteger(size)||size<1||size>4200000)return reply(400);
  const input=await req.json().catch(()=>null);
  if(!input||!["subject","to","key","pdf","text","name"].every(k=>typeof input[k]==="string"))return reply(400);
  const {subject,to,text,name,pdf}=input;
  const match=/^(Quotation|Service invoice|Payment reminder|Service statement|Payment receipt) \| ((?:Statement-)?VEM-(?:INV|Q|R)-[0-9]{5,12}) \| Vemars Consultancy$/.exec(subject);
  if(!match||name!==match[2]+".pdf"||!(/^[a-f0-9]{64}$/.test(input.key))||
     to.length>254||!(/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(to))||
     text.length>650||!text.startsWith("Hello,\n\n")||!text.endsWith("\n\nKind regards,\nVemars Consultancy\ninfo@vemarsconsultancy.co.ke")||
     !pdf.startsWith("JVBERi0")||pdf.length>4000000)return reply(400);
  const line=text.slice(8,-"\n\nKind regards,\nVemars Consultancy\ninfo@vemarsconsultancy.co.ke".length);
  const messages:Record<string,RegExp>={
    "Quotation":/^Please find our quotation for KES [0-9,.]+ attached\. It is valid through [0-9-]{10}\. Please reply to confirm acceptance or discuss any changes\.$/,
    "Service invoice":/^Your service invoice is attached\. (This invoice has been paid in full\.|Outstanding balance: KES [0-9,.]+\. Due date: [0-9-]{10}\.)$/,
    "Payment reminder":/^A friendly reminder that the outstanding balance of KES [0-9,.]+ (was due on [0-9-]{10}|is due today|is due on [0-9-]{10})\. The original invoice is attached\. If you have already paid, please reply with the payment reference so we can update our records\.$/,
    "Service statement":/^Your statement of service invoices and payments is attached\. Please reply if a transaction needs clarification\.$/,
    "Payment receipt":/^Thank you for your payment\. Your receipt is attached for your records\.$/
  };
  if(!messages[match[1]].test(line))return reply(400);
  try{
    const result=await new Resend(key).emails.send({from,to,replyTo:"info@vemarsconsultancy.co.ke",subject,text,
      attachments:[{filename:name,content:pdf}]},{idempotencyKey:"billing-"+input.key});
    if(result.data?.id)return reply(200,result.data.id);
    return reply(result.error?.statusCode===422?422:502);
  }catch{return reply(503)}
}
