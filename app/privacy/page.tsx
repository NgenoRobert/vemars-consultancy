import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy"
    intro="Vemars Consultancy is the data controller for personal information collected through this website. This notice explains how we handle that information under Kenya’s Data Protection Act, 2019."
    sections={[
      ["Enquiries and appointment requests", "We use your name, phone number, selected service and any email address, business name or message you provide to respond and discuss work you request. For appointments we also need an email address, meeting format and preferred date and time. Without the required details we cannot process the request through the form."],
      ["Job applications", "We use your name, phone number, email, position of interest, message and CV to review your application and contact you about it. Only include relevant details. Leave out identity documents, health information and other people’s details unless necessary and authorised."],
      ["Why we process personal data", "We process requests to take steps you ask us to take before entering a contract. Our legitimate interests include answering general enquiries, assessing applications, protecting the website and understanding how visitors use it, subject to your rights. Legal obligations may require us to preserve certain records. Where consent is required, you can withdraw it at any time without affecting earlier lawful processing."],
      ["Email, hosting and international processing", "Resend delivers form submissions to Vemars by email, including CV attachments. Our hosting and email providers process requests and messages. Providers may process data outside Kenya. International transfers are subject to Kenyan law, including requirements for appropriate safeguards or another lawful transfer basis. Contact us for information about the arrangements applicable to your data."],
      ["Website usage", "Vercel hosts the site and provides web analytics. Technical requests may include an IP address, browser information and the page visited. We record events such as successful submissions and WhatsApp clicks. These events do not include form answers or CV contents."],
      ["Tools and external services", "Calculator inputs and PAYE reports are processed on your device. ExchangeRate-API receives a browser request for currency rates without the amount you enter. If you open a WhatsApp link, the provider receives the link, which may include prefilled enquiry details even before you send the message. External providers apply their own privacy policies."],
      ["Retention and security", "The website does not maintain a separate archive of CV uploads. Copies can remain in email, service logs and backups. Retention depends on the time needed to handle the enquiry, recruitment process or engagement, resolve disputes and meet legal duties. The site uses HTTPS. Do not send passwords, PINs or confidential financial records through the initial enquiry form."],
      ["Your rights and complaints", <>You can ask to be informed about processing, access your information, object to its use, request correction or deletion and, where applicable, request restriction or a portable copy. Email us with enough detail to locate your request. We may need to verify your identity. You can also <a href="https://www.odpc.go.ke/file-a-complaint/">file a complaint with the Office of the Data Protection Commissioner</a>.</>],
    ]}/>;
}
