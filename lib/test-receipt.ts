import { createHmac, timingSafeEqual } from "node:crypto";

const lifetime = 24 * 60 * 60 * 1000;
function signature(reference: string, secret: string) {
  return createHmac("sha256", secret).update("sample-v1:"+reference).digest("hex");
}

export function validRecovery(reference: string, proof: string, paid: number) {
  const secret = process.env.TEST_DOWNLOAD_SECRET;
  if (!secret || secret.length < 32 || !/^[a-f0-9]{64}$/.test(proof) ||
      !Number.isFinite(paid) || paid > Date.now() || Date.now() - paid >= lifetime) return false;
  return timingSafeEqual(Buffer.from(proof), Buffer.from(signature(reference,secret)));
}

export async function testReceipt(origin:string, reference:string, name:string, amount:number, email:unknown) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const secret = process.env.TEST_DOWNLOAD_SECRET;
  const recipient = process.env.TEST_RECEIPT_EMAIL?.trim().toLowerCase();
  if (!key || !from || !secret || secret.length < 32 || !recipient ||
      typeof email !== "string" || email.trim().toLowerCase() !== recipient) return;
  const url = new URL("/api/store/test", origin);
  url.searchParams.set("order",reference);
  url.searchParams.set("proof",signature(reference,secret));
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method:"POST", cache:"no-store", redirect:"error", signal:AbortSignal.timeout(5000),
      headers:{"Content-Type":"application/json",Authorization:"Bearer "+key,
        "Idempotency-Key":"sample-"+reference},
      body:JSON.stringify({
        from,to:[recipient],subject:"Vemars test order | "+name+" sample",
        text:[
          "Your simulated Paystack payment was verified. No money was collected.",
          name+" sample package | KES "+amount/100+" simulated",
          "Order "+reference,
          "Download again within 24 hours of the test payment. Keep the link private. Vercel sign-in may be required.",
          url.toString(),
          "This sandbox confirmation is not a tax invoice."
        ].join("\n\n")
      })
    });
    if(!response.ok) console.warn("Test receipt delivery rejected",response.status);
  } catch { console.warn("Test receipt unavailable"); }
}
