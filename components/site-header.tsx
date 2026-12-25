"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, Mail, Phone, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/tax-calendar", label: "Tax calendar" },
  { href: "/about", label: "About us" },
  { href: "/careers", label: "Careers" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
    <div className="bg-navy text-white">
      <div className="container-wide flex flex-wrap items-center justify-between gap-2 py-2 text-[11px] sm:justify-start sm:gap-7 sm:text-sm">
        <a className="flex items-center gap-1 hover:underline" href="mailto:info@vemarsconsultancy.co.ke"><Mail size={14}/>info@vemarsconsultancy.co.ke</a>
        <a className="flex items-center gap-1 hover:underline" href="tel:+254788888496"><Phone size={14}/>0788 888 496</a>
        <Link className="ml-auto hidden text-emerald-300 hover:underline sm:block" href="/contact">Contact us</Link>
      </div>
    </div>
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="container-wide flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Vemars Consultancy home" onClick={() => setMenuOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy text-lg font-black tracking-tight text-white">V</span>
          <span className="leading-tight">
            <span className="block text-[1.05rem] font-extrabold tracking-[-.04em] text-navy">vemars</span>
            <span className="block text-[.62rem] font-bold uppercase tracking-[.17em] text-slate-500">consultancy</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-emerald" href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="button-primary !min-h-11 !rounded-lg !px-4 !py-2 !text-[.82rem]" href="/contact">
            Book free consultation <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-navy lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="border-t border-slate-100 bg-white px-5 pb-5 pt-3 lg:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.href} className="block border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700" href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link className="button-primary mt-4 w-full" href="/contact" onClick={() => setMenuOpen(false)}>
            Book free consultation <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
    </>
  );
}
