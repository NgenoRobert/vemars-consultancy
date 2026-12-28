import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/terms");

export default function TermsPage() {
  return <LegalPage date="28 December 2026" title="Terms of Service"
    intro="These terms govern use of the Vemars Consultancy website, its free tools and its enquiry forms. A separate agreement sets the terms of any paid consultancy work."
    sections={[
      ["Consultations and appointments", "The initial consultation is free. Sending an enquiry does not create a professional engagement. Appointment times are preferences in East Africa Time and require email confirmation. To change a confirmed meeting, reply to the confirmation email."],
      ["Digital store", <>For ready-made plans and bundles, see our <a href="/delivery-refunds">digital delivery and refund policy</a>.</>],
      ["Consultancy prices and paid work", "Published consultancy starting prices are estimates. Before paid work begins, agree on the scope, fees, deliverables and timing with Vemars. Check your written proposal for payment, cancellation and refund arrangements."],
      ["Calculators, reports and tax deadlines", "Our tools provide planning estimates. PAYE reports are not official payslips or tax assessments. Individual circumstances, fees and rule changes can affect results. Verify figures and deadlines with the relevant authority or adviser before making decisions. Using the tax calendar does not file a return or make a payment."],
      ["Economic data and examples", "Check each indicator’s reporting date and source. Economic snapshots may lag new releases, and exchange rates may differ from bank quotes. Portfolio examples use fictional data. They do not predict your results."],
      ["Applications and submissions", "Provide accurate information and only submit material you have permission to share. An application does not guarantee an interview or employment. Do not upload harmful files, interfere with the website or misuse forms to send unsolicited messages."],
      ["Downloads and external links", "You may save your reports and use sample files for analysis. Respect the rights of Vemars and third-party owners when sharing material. External services have their own terms and availability."],
      ["Applicable law and questions", "Kenyan law applies. These terms do not limit rights or remedies that cannot lawfully be excluded. Contact us if you identify a calculation error or have a concern about a service."],
    ]}/>;
}
