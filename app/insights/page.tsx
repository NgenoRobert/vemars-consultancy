import { pageMetadata } from "@/lib/seo";
import articles from "./guides.json";
import Link from "next/link";

const guides = [
  ["Economics", "Did sales grow after inflation?", "Suppose annual sales rose from KES 1 million to KES 1.08 million while relevant prices rose 5%. Divide 1.08 by 1.05 and subtract one. Real growth was about 2.86%.", "Choose a price index that reflects what you sell. Compare the same periods and check unit sales alongside revenue. The national consumer price index may differ from your sector.", "https://www.knbs.or.ke/", "Kenya National Bureau of Statistics"],
  ["Research", "How many survey responses are enough?", "For 10,000 customers, a simple random sample of 370 completed responses estimates a proportion at 95% confidence with a margin of about five percentage points in the worst case.", "If 40% of invited customers respond, invite about 925. Check whether respondents represent each branch and customer group. A larger sample alone cannot correct selection bias.", "/tools", "Try the sample size calculator"],
  ["Business advisory", "Can a price cut pay for itself?", "With KES 60,000 in monthly fixed costs, a selling price of KES 500 and variable costs of KES 300, you need 300 sales to break even. Cut the price to KES 450 and that rises to 400 sales.", "Before offering a discount, check whether your team can deliver the additional 100 units and whether higher volumes change delivery or staffing costs.", "/tools", "Try the break-even calculator"]
];
export const metadata = pageMetadata("/insights");

export default function Insights(){
  return <section className="container-wide py-12">
    <p className="eyebrow">Vemars Insights</p>
    <h1 className="my-5 text-4xl font-bold text-navy">Economics and research in practice</h1>
    <Link href="/economy" className="button-primary mb-6">View Kenya economic indicators</Link>
    <p>Worked examples using illustrative figures for Kenyan businesses and research teams.</p>
    <div className="mt-8 grid gap-5 lg:grid-cols-3">
      {articles.map(a=><article key={a.slug} className="flex flex-col rounded-xl border bg-teal-50 p-6">
        <h2 className="mb-3 text-xl font-bold text-navy"><Link href={"/insights/"+a.slug}>{a.title}</Link></h2>
        <p className="mb-4 leading-7">{a.summary}</p>
        <Link href={"/insights/"+a.slug} className="mt-auto font-bold text-teal-800 underline">See the calculations</Link>
      </article>)}
      {guides.map(([topic,title,example,action,href,label])=><article key={title} className="flex flex-col rounded-xl border border-t-4 border-t-teal-700 bg-white p-6">
        <span className="text-sm font-bold text-teal-800">{topic}</span>
        <h2 className="my-4 text-2xl font-bold text-navy">{title}</h2>
        <p className="mb-4 leading-7">{example}</p><p className="mb-6 leading-7">{action}</p>
        <Link href={href} className="mt-auto font-bold text-teal-800 underline">{label}</Link>
      </article>)}
    </div>
  </section>;
}
