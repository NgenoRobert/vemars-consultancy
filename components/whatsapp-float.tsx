import { MessageCircle } from "lucide-react";
import { WHATSAPP_DISPLAY_NUMBER } from "@/lib/whatsapp";
import { TrackedWhatsAppLink } from "@/components/tracked-whatsapp-link";

const message = "Hello Vemars Consultancy, I would like to ask about your accounting services.";

export function WhatsAppFloat() {
  return (
    <TrackedWhatsAppLink
      message={message}
      location="floating_button"
      ariaLabel={`Start a WhatsApp chat with Vemars Consultancy at ${WHATSAPP_DISPLAY_NUMBER}`}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(37,211,102,.35)] transition hover:-translate-y-1 hover:bg-[#1fb957] sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={19} aria-hidden="true" />
      <span>WhatsApp <span className="ml-1 text-white/85">{WHATSAPP_DISPLAY_NUMBER}</span></span>
    </TrackedWhatsAppLink>
  );
}
