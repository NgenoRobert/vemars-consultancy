import { notFound } from "next/navigation";
import { testConfig, packages } from "@/lib/paystack-test";

export const dynamic = "force-dynamic";
export const metadata = {title:"Test checkout",robots:{index:false,follow:false}};

export default function TestCheckout({searchParams}:{searchParams:{status?:string}}) {
  if (!testConfig()) {
    if (process.env.VERCEL_ENV === "production") notFound();
    const message = process.env.VERCEL_ENV !== "preview" || !process.env.VERCEL_URL
      ? "Check that this is a Preview deployment and Vercel system environment variables are enabled."
      : !process.env.PAYSTACK_TEST_SECRET_KEY?.trim()
        ? "PAYSTACK_TEST_SECRET_KEY is missing. Check its Preview scope and branch selection in Vercel."
        : "Check that PAYSTACK_TEST_SECRET_KEY contains the Paystack test secret key, without quotes.";
    return <section className="container-wide py-14">
      <h1 className="text-2xl font-bold text-navy">Test checkout needs configuration</h1>
      <p className="my-4">{message}</p>
      <p>Preview build {process.env.VERCEL_GIT_COMMIT_SHA?.slice(0,7) || "local"} ? {process.env.VERCEL_GIT_COMMIT_REF || "development"}</p>
    </section>;
  }
  const receiptsConfigured = Boolean(process.env.RESEND_API_KEY?.trim() &&
    process.env.RESEND_FROM_EMAIL?.trim() && process.env.TEST_RECEIPT_EMAIL?.trim() &&
    (process.env.TEST_DOWNLOAD_SECRET?.length ?? 0) >= 32);
  const salesConfigured = (process.env.TEST_SALES_PASSWORD?.length ?? 0) >= 32;
  const status = searchParams.status;
  return <section className="mx-auto max-w-xl px-5 py-14">
    <p className="eyebrow">Vemars Digital Store / Test mode</p>
    <h1 className="my-4 text-3xl font-bold text-navy">M-PESA agency plan samples</h1>
    <p>Choose a test package. Prices are simulated. You will receive excerpts and practice files only. No real funds are collected.</p>
    <div className="my-4 rounded-xl bg-teal-50 p-4 text-sm text-navy">
      <p>{receiptsConfigured ? "Test email settings detected" : "Test email setup incomplete"}</p>
      {salesConfigured ? <a className="font-bold underline" href="/store/test/sales">Open private test dashboard</a> : <p>Dashboard setup incomplete</p>}
    </div>
    {status && <p role="status" className="my-4 rounded-xl bg-amber-50 p-4">
      {status==="pending" ? "Payment is unconfirmed. Retry verification in the same browser before starting another test." :
       status==="expired" ? "This test session expired or did not match the payment. Start a new test." :
       "Checkout could not start. Check your email address and sandbox configuration."}</p>}
    {status==="pending" && <a href="/api/store/test" className="font-bold text-teal-800 underline">Retry verification</a>}
    <form method="post" action="/api/store/test" className="mt-6 rounded-xl border bg-white p-6">
      <fieldset className="mb-5 space-y-3">
        <legend className="mb-2 font-bold text-navy">Sample packages</legend>
        {packages.map(item=><label key={item.id} className="flex cursor-pointer items-start gap-3 rounded-xl border p-4 has-[:checked]:border-teal-700 has-[:checked]:bg-teal-50">
          <input type="radio" name="tier" value={item.id} defaultChecked={item.id==="basic"} className="mt-1 accent-teal-700"/>
          <span><strong>{item.name} / KES {item.amount/100}</strong><span className="block text-sm">{item.description}</span></span>
        </label>)}
      </fieldset>
      <label className="block font-semibold">Test email
        <input name="email" type="email" required maxLength={254} className="form-field mt-2 w-full"/>
      </label>
      <p className="my-4 text-sm">Paystack will receive this email. Complete checkout in this browser within 30 minutes. Only the configured test address can receive a confirmation and a 24-hour replacement link.</p>
      <button className="button-primary">Open Paystack test checkout</button>
    </form>
  </section>;
}
