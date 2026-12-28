import Link from "next/link";
import { notFound } from "next/navigation";
import { origin } from "@/lib/seo";
import articles from "../guides.json";
import { slugFor } from "../../store/slugs";
import plans from "../../store/plans.json";

type Route={params:{slug:string}};
export const dynamicParams=false;
export function generateStaticParams(){return articles.map(({slug})=>({slug}));}
function findArticle({params}:Route){
  const article=articles.find(a=>a.slug===params.slug);
  if(!article)notFound();
  return article;
}
export function generateMetadata(route:Route){
  const {title,summary:description,slug}=findArticle(route);
  const url=origin+"/insights/"+slug;
  return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"article"}};
}
export default function Guide(route:Route){
  const a=findArticle(route);
  const plan=plans.find(p=>p.id===a.id)!;
  return <article className="mx-auto max-w-3xl px-5 py-12 text-slate-700">
    <Link href="/insights" className="font-bold text-teal-800 underline">Vemars Insights</Link>
    <h1 className="my-5 text-3xl font-bold text-navy">{a.title}</h1>
    <p className="text-lg leading-8">{a.summary}</p>
    <p className="mt-4 rounded-lg bg-teal-50 p-4 text-sm">Vemars Consultancy · 28 December 2026. These figures illustrate the calculation. Replace them with local quotes and your records.</p>
    {a.sections.map(([heading,text])=><section key={heading} className="mt-7">
      <h2 className="mb-2 text-xl font-bold text-navy">{heading}</h2><p className="leading-7">{text}</p>
    </section>)}
    <nav className="mt-8 grid gap-4 rounded-xl bg-navy p-5 font-bold text-white underline">
      <Link href={"/store/"+slugFor(a.id)}>Preview the {plan.plan} business plan</Link>
      <Link href="/store/feasibility">Calculate your break-even sales</Link>
    </nav>
  </article>;
}
