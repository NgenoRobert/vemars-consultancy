"use client";

import type { ReactNode } from "react";
import { track } from "@vercel/analytics";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type TrackedWhatsAppLinkProps = {
  children: ReactNode;
  className: string;
  location: "floating_button" | "contact_page";
  message: string;
  ariaLabel: string;
};

export function TrackedWhatsAppLink({
  children,
  className,
  location,
  message,
  ariaLabel,
}: TrackedWhatsAppLinkProps) {
  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer"
      aria-label={ariaLabel}
      className={className}
      onClick={() => track("whatsapp_click", { location })}
    >
      {children}
    </a>
  );
}
