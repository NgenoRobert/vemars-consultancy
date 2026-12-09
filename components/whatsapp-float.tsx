import { MessageCircle } from "lucide-react";

const message = encodeURIComponent("Hello Vemars Consultancy, I would like to ask about your accounting services.");

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Start a WhatsApp chat with Vemars Consultancy"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(37,211,102,.35)] transition hover:-translate-y-1 hover:bg-[#1fb957] sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={19} aria-hidden="true" />
      <span>WhatsApp <span className="ml-1 text-white/85">+254</span></span>
    </a>
  );
}
