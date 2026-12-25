import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, HeartHandshake, MapPin, ShieldCheck, Sparkles, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About Vemars Consultancy | Accountants Serving Kenya",
  description: "Meet Vemars Consultancy, your practical Kenyan partner for bookkeeping, accounting, KRA compliance and payroll support across Kenya.",
};

const schema = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "Vemars Consultancy",
  email: "info@vemarsconsultancy.co.ke",
  description: "Bookkeeping, accounting, tax filing and payroll consultancy serving businesses and professionals across Kenya.",
  areaServed: { "@type": "Country", name: "Kenya" },
  serviceType: ["Bookkeeping", "Accounting", "Tax preparation", "Payroll services"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "08:00",
      closes: "12:00",
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="bg-navy px-5 py-16 text-white sm:py-20">
        <div className="container-wide grid gap-10 md:grid-cols-[1.1fr_.9fr] md:items-end">
          <div>
            <span className="eyebrow !text-emerald-300">A partner in your corner</span>
            <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight tracking-[-.05em] sm:text-5xl">Good numbers are good for <span className="text-emerald-300">people.</span></h1>
          </div>
          <p className="max-w-xl leading-7 text-slate-300">We believe accounting should give you clarity—not another thing to worry about. Vemars brings thoughtful, practical finance support to the organisations building Kenya’s future.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="eyebrow">Why Vemars</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] text-navy">Your finance function, with a human touch.</h2>
            <p className="mt-5 leading-7 text-slate-600">Running a business or organisation already asks a lot of you. We make the financial side easier to understand, easier to manage and easier to plan around.</p>
            <p className="mt-4 leading-7 text-slate-600">From the realities of M-PESA transactions to the details of KRA filings, our approach is grounded in the way Kenyan organisations actually work. You get a responsive partner, sensible processes and no unnecessary jargon.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="button-primary" href="/vemars-company-profile.pdf" download>Download company profile (PDF)</a>
              <Link className="button-secondary" href="/contact">Get to know us <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: HeartHandshake, title: "People first", text: "Clear answers, respectful support and a real person to talk to." },
              { icon: ShieldCheck, title: "Compliance minded", text: "A careful, organised approach to your records and filing dates." },
              { icon: Compass, title: "Kenya focused", text: "Support shaped around local systems, obligations and businesses." },
              { icon: Target, title: "Right-sized help", text: "The services you need today, with room to grow over time." },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald"><Icon size={20} /></span>
                <h3 className="mt-4 font-bold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Credentials & capability</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] text-navy">A solid foundation for your finances.</h2>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BadgeCheck, title: "CPA-K / ICPAK", text: "Professional standards and accountability." },
              { icon: ShieldCheck, title: "KRA iTax", text: "Practical support across relevant filing workflows." },
              { icon: Sparkles, title: "eTIMS ready", text: "Guidance to help you get set up and stay organised." },
              { icon: Target, title: "QuickBooks & Xero", text: "Familiar cloud-accounting tools for better visibility." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-paper p-5">
                <Icon size={21} className="text-emerald" />
                <h3 className="mt-3 text-sm font-bold text-navy">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-xs leading-5 text-slate-500">Professional credentials and memberships should be confirmed for the individual assigned to your engagement.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide flex flex-col justify-between gap-7 rounded-[1.75rem] bg-emerald-50 p-7 sm:flex-row sm:items-center sm:p-10">
          <div className="flex gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-emerald"><MapPin size={22} /></span>
            <div><h2 className="text-xl font-extrabold text-navy">Working across Kenya.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">We support clients remotely and in person by arrangement, wherever you’re building—from Nairobi and Mombasa to towns and communities across the country.</p></div>
          </div>
          <Link className="button-primary shrink-0" href="/contact">Let’s connect <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
