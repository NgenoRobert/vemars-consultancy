import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-wide grid gap-12 py-14 md:grid-cols-[1.4fr_.8fr_1fr] md:py-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/vemars-silver.svg" width={238} height={63} alt="Vemars Consultancy" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            Insight. Strategy. Growth.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold">Explore</h2>
          <ul className="space-y-3 text-sm text-slate-300">
            <li><Link className="hover:text-white" href="/store">Digital Store</Link></li>
            <li><Link className="hover:text-white" href="/portfolio">Portfolio</Link></li>
            <li><Link className="hover:text-white" href="/services">Our services</Link></li>
            <li><Link className="hover:text-white" href="/tax-calendar">Tax calendar</Link></li>
            <li><Link className="hover:text-white" href="/about">About Vemars</Link></li>
            <li><Link className="hover:text-white" href="/economy">Kenya economic indicators</Link></li>
            <li><Link className="hover:text-white" href="/faq">FAQs</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact us</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold">Based in Kenya. Here for you.</h2>
          <p className="mb-3 flex items-start gap-2.5 text-sm leading-6 text-slate-300">
            <MapPin className="mt-1 shrink-0 text-emerald" size={16} /> Serving SMEs, professionals and organisations across Kenya.
          </p>
          <p className="flex items-start gap-2.5 text-sm leading-6 text-slate-300">
            <Clock3 className="mt-1 shrink-0 text-emerald" size={16} /> <span>Monday–Friday, 8:00 am–5:00 pm EAT<br />Saturday, 8:00 am–12:00 pm EAT</span>
          </p>
          <a className="mt-3 flex items-start gap-2.5 text-sm leading-6 text-slate-300 transition hover:text-white" href="mailto:info@vemarsconsultancy.co.ke">
            <Mail className="mt-1 shrink-0 text-emerald" size={16} /> info@vemarsconsultancy.co.ke
          </a>
          <Link className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-300 hover:text-white" href="/contact">
            Let&apos;s talk <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vemars Consultancy. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 text-slate-200"><Link href="/privacy" className="hover:underline">Privacy Policy</Link><Link href="/terms" className="hover:underline">Terms of Service</Link><Link href="/delivery-refunds">Delivery and refunds</Link></div>
        </div>
      </div>
    </footer>
  );
}
