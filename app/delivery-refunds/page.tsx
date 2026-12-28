import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata=pageMetadata("/delivery-refunds");

export default function Policy(){
  return <LegalPage date="28 December 2026" title="Digital delivery and refunds"
    intro="This policy covers ready-made business plans, financial models, templates and bundles ordered from the Vemars Digital Store. Separate agreements cover custom work."
    sections={[
      ["Before paying", "Check the free preview, package contents, price in Kenyan shillings and delivery email. Submitting the form sends an order request. We email a reference and payment instructions separately. Reply if you need a correction before paying."],
      ["Delivery within one business day", "We email your files within one business day after we verify payment. For this policy, business days are Monday to Friday, excluding Kenyan public holidays, in East Africa Time. For example, if we verify payment on Friday, expect delivery by the end of Monday unless it is a public holiday. Saturday support remains available from 8 am to noon."],
      ["What to expect", "Basic arrives as a PDF. Standard and Premium arrive as ZIP files. Standalone Excel templates include a blank workbook and a worked example in one ZIP. A Premium bundle includes two ZIP files. Extract each into its own folder before opening the documents. No physical shipment is involved."],
      ["Missing, incorrect or damaged files", "Check your spam folder and the email address on your order. If delivery is overdue, an attachment is missing, a file will not open or the product differs from its description, contact us. We will check the order and resend, repair or replace the affected files. We will refund you if we cannot resolve the delivery or product fault."],
      ["Duplicate charges and changes of mind", "We refund confirmed duplicate charges. If you change your mind, contact us as soon as possible. We review each request individually, taking account of delivery status and your circumstances. Projections are illustrative and business outcomes are not guaranteed."],
      ["Request help or a refund", <>Reply to your order email or write to <a href="mailto:info@vemarsconsultancy.co.ke">info@vemarsconsultancy.co.ke</a>. Include your order reference, product, payment date and a short explanation. If you have no reference, give the email used to order. Never send PINs, passwords, verification codes or full card details. We will respond by email with the outcome and any applicable refund arrangements.</>],
      ["Your rights", "Kenyan law applies. Nothing in this policy limits your statutory rights or remedies, including any applicable cancellation or refund rights."],
    ]}/>;
}
