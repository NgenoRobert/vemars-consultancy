import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import ExchangeTable from "@/components/exchange-table";

export const metadata = pageMetadata("/economy");

const indicators = [
  ["Consumer inflation", "7.6%", "November 2026", "Change in the cost of the consumer basket over 12 months.", "KNBS", "https://www.knbs.or.ke/reports/consumer-price-indices-and-inflation-rates-november-2026/"],
  ["Real GDP growth", "5.1%", "April to June 2026", "Output grew against the same quarter in 2025. Growth a year earlier was 4.9%.", "KNBS", "https://www.knbs.or.ke/reports/kenya-quarterly-gross-domestic-product-second-quarter-2026/"],
  ["Central Bank Rate", "8.75%", "9 December 2026", "The Central Bank of Kenya held its policy rate steady. Individual loan offers vary.", "Trading Economics", "https://tradingeconomics.com/kenya/interest-rate"],
  ["Bank lending rate", "14.37%", "October 2026", "Down from 14.40% in September. Compare actual offers including fees and insurance.", "Trading Economics", "https://tradingeconomics.com/kenya/bank-lending-rate"],
];

export default function Economy() {
  return <>
    <section className="bg-navy py-12 text-white">
      <div className="container-wide">
        <p className="eyebrow !text-emerald-300">Vemars Insights</p>
        <h1 className="my-4 text-4xl font-bold tracking-tight sm:text-5xl">Kenya economic indicators</h1>
        <p>Snapshot compiled 26 December 2026. Each indicator has its own reporting period. Only exchange rates refresh automatically.</p>
      </div>
    </section>
    <div className="container-wide py-9">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {indicators.map(([title,value,date,note,source,url]) => (
          <article key={title} className="flex flex-col rounded-xl border border-t-4 border-t-teal-700 bg-white p-5">
            <h2 className="font-bold text-navy">{title}</h2>
            <p className="my-3 text-4xl font-bold text-teal-800">{value}</p>
            <p className="text-sm font-semibold">{date}</p>
            <p className="my-4 text-sm leading-6 text-slate-600">{note}</p>
            <a className="mt-auto text-sm font-bold text-teal-800 underline" href={url} aria-label={title+" source, "+source}>{source}</a>
          </article>
        ))}
      </div>
      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
        <ExchangeTable/>
        <aside className="rounded-xl bg-navy p-7 text-white">
          <h2 className="text-2xl font-bold">How much did your sales grow?</h2>
          <p className="my-4 leading-7">If sales rose 10% from November 2025 to November 2026, adjusting for 7.6% consumer inflation gives roughly 2.2% real growth. Divide 1.10 by 1.076 and subtract one.</p>
          <p className="mb-5 text-sm text-slate-200">This example uses national inflation. Prices in your sector may have changed differently.</p>
          <Link href="/insights" className="font-bold text-emerald-300 underline">Read more worked examples</Link>
        </aside>
      </div>
    </div>
  </>;
}
