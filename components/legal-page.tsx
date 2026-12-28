import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPage({title, intro, sections, date="26 December 2026"}: {
  date?: string;
  title: string;
  intro: string;
  sections: [string, ReactNode][];
}) {
  return <article className="mx-auto max-w-3xl px-5 py-12 text-slate-700">
    <p className="eyebrow">Vemars Consultancy · {date}</p>
    <h1 className="mb-5 mt-3 text-4xl font-bold text-navy">{title}</h1>
    <p className="text-lg leading-8">{intro}</p>
    {sections.map(([heading, body]) => <section className="mt-7" key={heading}>
      <h2 className="mb-2 text-xl font-bold text-navy">{heading}</h2>
      <p className="leading-7 [&_a]:text-teal-800 [&_a]:underline">{body}</p>
    </section>)}
    <div className="mt-9 rounded-xl bg-teal-50 p-5">
      <p className="font-bold text-navy">Questions or requests</p>
      <a className="break-all text-teal-800 underline" href="mailto:info@vemarsconsultancy.co.ke">info@vemarsconsultancy.co.ke</a>
      <nav className="mt-4 flex flex-wrap gap-5 text-sm font-semibold underline" aria-label="Website policies">
        <Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link><Link href="/delivery-refunds">Delivery and refunds</Link>
      </nav>
    </div>
  </article>;
}
