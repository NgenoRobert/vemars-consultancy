import { notFound } from "next/navigation";
import { testConfig, testAmount } from "@/lib/paystack-test";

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
  const status = searchParams.status;
  return <section className="mx-auto max-w-xl px-5 py-14">
    <p className="eyebrow">Vemars Digital Store / Test mode</p>
    <h1 className="my-4 text-3xl font-bold text-navy">Sample PDF checkout</h1>
    <p>Simulate a KES {testAmount/100} purchase. No money changes hands. Use Paystack test details only. The sample contains no paid business plan.</p>
    {status && <p role="status" className="my-4 rounded-xl bg-amber-50 p-4">
      {status==="pending" ? "Payment is unconfirmed. Retry verification in the same browser before starting another test." :
       status==="expired" ? "This test session expired or did not match the payment. Start a new test." :
       "Checkout could not start. Check your email address and sandbox configuration."}</p>}
    {status==="pending" && <a href="/api/store/test" className="font-bold text-teal-800 underline">Retry verification</a>}
    <form method="post" action="/api/store/test" className="mt-6 rounded-xl border bg-white p-6">
      <label className="block font-semibold">Test email
        <input name="email" type="email" required maxLength={254} className="form-field mt-2 w-full"/>
      </label>
      <p className="my-4 text-sm">Paystack will receive this email. Complete checkout in this browser within 30 minutes to download the sample.</p>
      <button className="button-primary">Open Paystack test checkout</button>
    </form>
  </section>;
}
