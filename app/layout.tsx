import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vemars Consultancy | Accounting & Tax Support in Kenya",
    template: "%s | Vemars Consultancy",
  },
  verification: {
    google: "googlef5474c6f4a68b508",
  },
  description: "Practical bookkeeping, accounting, KRA tax filing, payroll, business planning and website development for Kenyan SMEs, startups, NGOs and professionals.",
  keywords: ["accountant Kenya", "bookkeeping Nairobi", "KRA tax filing", "payroll services Kenya", "business planning Kenya", "website development Kenya", "eTIMS support"],
  openGraph: {
    title: "Vemars Consultancy | Accounting & Tax Support in Kenya",
    description: "Get clear books, calm KRA compliance, business planning and website support for your Kenyan business.",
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
        <Analytics />
      </body>
    </html>
  );
}
