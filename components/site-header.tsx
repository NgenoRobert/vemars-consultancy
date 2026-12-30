"use client";

import { categories } from "@/lib/categories";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, Mail, X } from "lucide-react";

const storeLinks = [
  ["Business Plans", "/store"],
  ["Free Business Break-Even Calculator", "/store/feasibility"],
];

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/store", label: "Digital Store" },
  { href: "/tools", label: "Free Tools" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/insights", label: "Insights" },
  { href: "/careers", label: "Careers" },
];

export function SiteHeader() {
  const [dropdown,setDropdown] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
    <div className="bg-navy text-white">
      <div className="container-wide flex flex-wrap items-center justify-between gap-2 py-2 text-[11px] sm:justify-start sm:gap-7 sm:text-sm">
        <a className="flex items-center gap-1 hover:underline" href="mailto:info@vemarsconsultancy.co.ke"><Mail size={14}/>info@vemarsconsultancy.co.ke</a>
        <Link className="ml-auto hidden text-emerald-300 hover:underline sm:block" href="/tax-calendar">Tax calendar</Link>
      </div>
    </div>
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="container-wide flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Vemars Consultancy home" onClick={() => setMenuOpen(false)}>
            <Image src="/vemars-navy.svg" width={187} height={50} alt="Vemars Consultancy" priority />
        </Link>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Main navigation">
          {links.map((link) => ["/services","/tools","/store"].includes(link.href) ? (
            <div key={link.href} className="relative" onBlur={event=>{
              if(!event.currentTarget.contains(event.relatedTarget)) setDropdown("");
            }} onKeyDown={event=>{if(event.key==="Escape"){setDropdown("");event.currentTarget.querySelector("button")?.focus();}}}>
              <button className="text-sm font-semibold text-slate-600 hover:text-teal-800" aria-expanded={dropdown===link.href}
                onClick={()=>setDropdown(dropdown===link.href?"":link.href)}>{link.label}</button>
              {dropdown===link.href && <div className="absolute left-0 top-full mt-3 w-64 rounded-xl border bg-white p-2 shadow-lg">
                {(link.href==="/services" ? [["All services","/services"], ...categories.map((group,i)=>[group.title,"/services#category-"+i])] :
                  link.href==="/store" ? storeLinks :
                  [["Calculators","/tools"],["Credit Monitor","/credit-monitor"],["Tax calendar","/tax-calendar"]]).map(([label,href])=>(
                    <Link key={href} href={href} onClick={()=>setDropdown("")} className="block rounded-lg p-3 text-sm font-semibold text-navy hover:bg-teal-50">{label}</Link>
                  ))}
              </div>}
            </div>
          ) : (
            <Link key={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-emerald" href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="button-primary !min-h-11 !rounded-lg !px-4 !py-2 !text-[.82rem]" href="/contact">
            Contact us <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          ref={menuButtonRef}
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-navy xl:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="max-h-[75vh] overflow-y-auto border-t border-slate-100 bg-white px-5 pb-5 pt-3 xl:hidden" aria-label="Mobile navigation"
          onKeyDown={event => { if (event.key === "Escape") { setMenuOpen(false); menuButtonRef.current?.focus(); } }}>
          {[...links, {href:"/tax-calendar", label:"Tax calendar"}].map((link) => link.href === "/store" ? (
            <details key={link.href} className="border-b border-slate-100 text-sm font-semibold text-slate-700">
              <summary className="cursor-pointer py-3.5">{link.label}</summary>
              {storeLinks.map(([label,href]) => (
                <Link key={href} className="block px-4 py-3 text-navy" href={href} onClick={() => setMenuOpen(false)}>{label}</Link>
              ))}
            </details>
          ) : (
            <Link key={link.href} className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700" href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link className="button-primary mt-4 w-full" href="/contact" onClick={() => setMenuOpen(false)}>
            Contact us <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
    </>
  );
}
