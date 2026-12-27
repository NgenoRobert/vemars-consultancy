import { MessageSquareQuote } from "lucide-react";

export function ClientTestimonialsSection() {
  return (
    <section className="container-wide pb-8">
      <details className="rounded-xl border bg-white p-5 text-navy">
        <summary className="cursor-pointer font-bold"><MessageSquareQuote className="mr-2 inline" size={20}/>Share a business plan review</summary>
        <p className="mt-3 max-w-3xl leading-7">Reply to your delivery email with the plan you used, the decision it helped you make and anything you would change. We verify completed purchases and request permission before publishing feedback.</p>
      </details>
    </section>
  );
}
