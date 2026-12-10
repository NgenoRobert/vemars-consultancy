import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageCircle } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { WHATSAPP_DISPLAY_NUMBER } from "@/lib/whatsapp";
import { TrackedWhatsAppLink } from "@/components/tracked-whatsapp-link";

export const metadata: Metadata = {
  title: "Contact Vemars Consultancy | Book a Free Consultation",
  description: "Request a free accounting, bookkeeping or tax consultation with Vemars Consultancy. Serving businesses across Kenya, Monday to Friday EAT.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy px-5 py-16 text-white sm:py-20">
        <div className="container-wide">
          <span className="eyebrow !text-emerald-300">A conversation, not a commitment</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-[-.05em] sm:text-5xl">Let’s talk about what your business needs.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">Share a few details and we’ll arrange a free, no-obligation conversation with our team.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide grid gap-9 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_12px_42px_rgba(15,23,42,.05)] sm:p-9">
            <div className="mb-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy">Request your free consultation</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Tell us what you’re looking for, and we’ll take it from there.</p>
            </div>
            <LeadForm />
          </div>
          <aside className="space-y-5">
            <div className="rounded-[1.75rem] bg-paper p-6 sm:p-8">
              <h2 className="text-lg font-extrabold text-navy">Here when you need us.</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Serving organisations and professionals throughout Kenya, with remote support and in-person meetings by arrangement.</p>
              <div className="mt-6 space-y-5">
                <div className="flex gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-emerald"><Clock3 size={19} /></span>
                  <div><h3 className="text-sm font-bold text-navy">Business hours (EAT)</h3><p className="mt-1 text-sm text-slate-600">Monday–Friday, 8:00 am–5:00 pm</p></div>
                </div>
                <div className="flex gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-emerald"><MapPin size={19} /></span>
                  <div><h3 className="text-sm font-bold text-navy">Service area</h3><p className="mt-1 text-sm text-slate-600">Nairobi and organisations across Kenya</p></div>
                </div>
                <TrackedWhatsAppLink
                  className="flex gap-3 rounded-xl transition hover:bg-white/70"
                  message="Hello Vemars Consultancy, I would like to ask about your accounting services."
                  location="contact_page"
                  ariaLabel={`Start a WhatsApp chat with Vemars Consultancy at ${WHATSAPP_DISPLAY_NUMBER}`}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-emerald"><MessageCircle size={19} /></span>
                  <span><span className="block text-sm font-bold text-navy">WhatsApp us</span><span className="mt-1 block text-sm text-slate-600">{WHATSAPP_DISPLAY_NUMBER}</span></span>
                </TrackedWhatsAppLink>
                <div className="flex gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-emerald"><Mail size={19} /></span>
                  <div><h3 className="text-sm font-bold text-navy">Email us</h3><a className="mt-1 inline-block text-sm text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-emerald" href="mailto:info@vemarsconsultancy.co.ke">info@vemarsconsultancy.co.ke</a></div>
                </div>
                <div className="flex gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-emerald"><Clock3 size={19} /></span>
                  <div><h3 className="text-sm font-bold text-navy">A quick response</h3><p className="mt-1 text-sm text-slate-600">We aim to get back to you within one business day.</p></div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <p className="text-sm font-bold text-emerald-900">No pressure, just a useful first conversation.</p>
              <p className="mt-1.5 text-sm leading-6 text-emerald-900/80">We’ll listen, answer your questions and let you know if we’re the right fit.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
