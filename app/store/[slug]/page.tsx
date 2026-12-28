import guides from "../../insights/guides.json";
﻿import Link from "next/link";
import { notFound } from "next/navigation";
import { origin } from "@/lib/seo";
import plans from "../plans.json";
import Order from "../Order";
import { slugFor } from "../slugs";

function cover(preview:string){return preview.replace("-preview.pdf","-cover.png");}

type Route = {params:{slug:string}};
export function generateStaticParams(){return plans.map(p=>({slug:slugFor(p.id)}));}
export const dynamicParams=false;

function product(slug:string){
  const item=plans.find(p=>slugFor(p.id)===slug);
  if(!item)notFound();
  return item;
}

export function generateMetadata({params}:Route){
  const item=product(params.slug);
  const title=item.plan+" business plan in Kenya | Vemars Consultancy";
  const description=`Preview the ${item.plan} business plan for Kenya. Compare PDF, editable Word and Premium Excel packages from KES ${item.tiers[0][1]}.`;
  const url=origin+"/store/"+params.slug;
  return {title,description,alternates:{canonical:url},openGraph:{url,title,description,images:[origin+cover(item.preview)]}};
}

export default function ProductPage({params}:Route){
  const item=product(params.slug);
  const url=origin+"/store/"+params.slug;
  const productData={
    "@context":"https://schema.org", "@type":"Product", name:item.plan+" business plan in Kenya",
    image:[origin+cover(item.preview)], description:item.notes[0], url, brand:{"@type":"Brand",name:"Vemars Consultancy"},
    offers:item.tiers.map(([name,price,description])=>({
      "@type":"Offer",name,description,url,price:price.replace(/,/g,""),priceCurrency:"KES",availability:"https://schema.org/InStock",
      seller:{"@type":"Organization",name:"Vemars Consultancy"}
    }))
  };
  return <section className="container-wide py-10">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(productData).replace(/</g,"\\u003c")}}/>
    <Link href={"/store#"+item.id} className="font-bold text-teal-800 underline">All business plans</Link>
    <h1 className="my-5 text-3xl font-bold text-navy">{item.plan} business plan in Kenya</h1>
    <div className="flex flex-col gap-5 sm:flex-row">
    <a className="w-32 shrink-0 self-start sm:w-44" href={item.preview}>
      <img className="w-full rounded-lg shadow-md" src={cover(item.preview)} alt={"Preview the "+item.plan+" business plan PDF"}/>
    </a>
    <div className="max-w-3xl space-y-4 leading-7 text-slate-700">
      {item.notes.map(note=><p key={note}>{note}</p>)}
      <a className="inline-block rounded-lg bg-teal-800 px-4 py-3 font-bold text-white" href={item.preview}>Free three-page preview</a>
    </div>
    </div>
    <h2 className="mb-4 mt-9 text-xl font-bold text-navy">Choose a package</h2>
    <div className="grid gap-4 md:grid-cols-3">{item.tiers.map(([tier,price,contents])=>
      <article key={tier} className="flex flex-col gap-4 rounded-xl border bg-white p-5">
        <h3 className="font-bold text-navy">{tier} · KES {price}</h3>
        <p>{contents}</p><Order plan={item.plan} tier={tier} price={price}/>
      </article>)}</div>
    <p className="mt-5">We email payment instructions and send files within one business day after payment verification. <Link href="/delivery-refunds" className="underline">Delivery and refunds</Link>. The examples are illustrative.</p>
    {guides.filter(g=>g.id===item.id).map(g=><Link key={g.slug} href={"/insights/"+g.slug} className="mt-5 block font-bold text-teal-800 underline">{g.title}</Link>)}
    <aside className="mt-6 rounded-xl bg-teal-50 p-5">
      <h2 className="font-bold text-navy">Have you used this plan?</h2>
      <p className="mt-2">Reply to your delivery email with what helped and what could improve. We check feedback against completed orders and ask permission before publishing a quote.</p>
    </aside>
    <Link href="/store/feasibility" className="mt-5 inline-block font-bold text-teal-800 underline">Calculate your own break-even volume</Link>
  </section>;
}
