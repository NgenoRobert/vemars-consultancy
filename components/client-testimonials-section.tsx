import { MessageSquareQuote } from "lucide-react";

export function ClientTestimonialsSection() {
  return (
    <section className="section-pad overflow-hidden bg-paper" aria-labelledby="testimonials-heading">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Good work, built on trust</span>
          <h2 id="testimonials-heading" className="mt-4 text-3xl font-extrabold tracking-[-.04em] text-navy sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            We value the relationships we build with every client. We’ll share their stories here when they’re ready to be told.
          </p>
        </div>
        <div className="mx-auto mt-10 flex max-w-2xl items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,.035)] sm:p-8">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald">
            <MessageSquareQuote size={22} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-bold text-navy">Client stories coming soon</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              We don’t publish sample endorsements as client reviews. This space will feature feedback shared with permission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
