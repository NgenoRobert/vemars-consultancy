import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vemars Consultancy | Accounting & Tax Support in Kenya",
    template: "%s | Vemars Consultancy",
  },
  description: "Practical bookkeeping, accounting, KRA tax filing and payroll support for Kenyan SMEs, startups, NGOs and professionals.",
  keywords: ["accountant Kenya", "bookkeeping Nairobi", "KRA tax filing", "payroll services Kenya", "eTIMS support"],
  openGraph: {
    title: "Vemars Consultancy | Accounting & Tax Support in Kenya",
    description: "Get clear books and calm, consistent KRA compliance support for your Kenyan business.",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE">
      <body>
        <div className="page-shell">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </div>
      </body>
    </html>
  );
}
