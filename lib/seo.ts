import type { Metadata } from "next";

export const origin = "https://www.vemarsconsultancy.co.ke";

export const pages = {
  "/": ["Accounting, Economics & Research in Kenya", "Get bookkeeping, KRA tax, payroll, economic research and data analysis support for your Kenyan business, NGO or research project."],
  "/about": ["About Our Consultancy in Kenya", "Learn how Vemars works with clients across Kenya and download our company profile covering accounting, research, advisory, technology and creative services."],
  "/store": ["Vemars Digital Store | Business Plans and Excel Templates in Kenya", "Compare Kenyan business plans for retail, farming, finance and services. Preview each plan free and order PDF, Word or Excel packages."],
  "/services": ["Accounting, Tax & Business Advisory in Kenya", "Explore our services across accounting and tax, economic research, business advisory, data analytics, websites, training and graphic design in Kenya."],
  "/credit-monitor": ["Vemars Credit Monitor | Loan Portfolio Demo", "Explore fictional Kenyan loan portfolios, compare branches, review PAR30 and PAR90 and see what drives each loan risk score."],
  "/tools": ["Kenya PAYE, VAT, Loan & Currency Calculators", "Estimate take-home pay, convert currencies and calculate loan payments, VAT, break-even sales, investment returns and survey sample sizes."],
  "/tax-calendar": ["Kenya Tax Calendar & Filing Deadlines", "Track HELB loan deductions, statutory payroll deadlines, VAT and annual returns with a filterable checklist for Kenyan businesses."],
  "/portfolio": ["Sample Projects in Accounting & Research", "Explore a sales reconciliation, survey dashboard, tax planning checklist and cash flow forecast. Download a sample dataset for practice."],
  "/economy": ["Kenya Economic Indicators & Exchange Rates", "Check dated figures for Kenyan inflation, real GDP growth, policy and bank lending rates. Convert six currencies to Kenyan shillings."],
  "/insights": ["Economics & Research Insights", "Use worked examples to adjust sales for inflation, estimate survey sample sizes and assess how a price cut changes break-even sales."],
  "/careers": ["Careers & Open Applications", "Submit an open application to Vemars Consultancy in Kenya. Share your background and attach your CV in PDF or DOCX format."],
  "/contact": ["Contact Us for a Free Consultation", "Request a consultation about accounting, tax, business advisory or research. Find our working hours and contact options in Kenya."],
  "/privacy": ["Privacy Policy", "How Vemars Consultancy handles enquiries, CVs, appointments and website data, and how to exercise your privacy rights in Kenya."],
  "/delivery-refunds": ["Digital Delivery and Refunds", "Email delivery within one business day of payment verification. Get help with duplicate charges, missing files, faulty products and refund requests."],
  "/terms": ["Terms of Service", "Read the terms for Vemars Consultancy tools, appointment requests, online applications and published information."],
  "/faq": ["Frequently Asked Questions", "Find answers about Vemars accounting fees, project quotes, remote consultations and how to discuss sensitive business records."],
} as const;

export function pageMetadata(path: keyof typeof pages): Metadata {
  const [title, description] = pages[path];
  const url = origin + path;
  const full = title + " | Vemars Consultancy";
  return {
    title: { absolute: full }, description,
    alternates: { canonical: url },
    openGraph: { title: full, description, url, siteName: "Vemars Consultancy", locale: "en_KE", type: "website" },
    twitter: { card: "summary", title: full, description },
  };
}
