import { Resend } from "resend";
import { NextResponse } from "next/server";
import { careerRoles } from "@/lib/career-roles";

const recipient = "info@vemarsconsultancy.co.ke";

type ContactSubmission = {
  name: string;
  phone: string;
  email: string;
  business: string;
  service: string;
  details: string;
};

function readField(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const field = value.trim();
  return field.length <= maxLength ? field : null;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return NextResponse.json({ error: "The submitted request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  const name = readField(fields.name, 120);
  const phone = readField(fields.phone, 30);
  const email = fields.email === undefined ? "" : readField(fields.email, 254);
  const business = fields.business === undefined ? "" : readField(fields.business, 160);
  const service = readField(fields.service, 120);
  const details = fields.details === undefined ? "" : readField(fields.details, 2000);
  const website = fields.website === undefined ? "" : readField(fields.website, 200);
  const type = fields.type === undefined ? "contact" : fields.type;

  if (website === null || website !== "") {
    return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }

  let subject: string;
  let text: string;
  let replyTo: string | undefined;

  if (type === "application") {
    const applicantName = readField(fields.name, 120);
    const applicantEmail = readField(fields.email, 254);
    const profileUrl = fields.profileUrl === undefined ? "" : readField(fields.profileUrl, 500);
    const role = readField(fields.role, 120);
    const roles = new Set<string>([...careerRoles.map((item) => item.title), "Open application"]);

    let profileIsValid = profileUrl === "";
    if (profileUrl) {
      try {
        profileIsValid = new URL(profileUrl).protocol === "https:";
      } catch {
        profileIsValid = false;
      }
    }

    if (
      !applicantName ||
      !applicantEmail ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail) ||
      !role ||
      !roles.has(role) ||
      profileUrl === null ||
      !profileIsValid
    ) {
      return NextResponse.json({ error: "Please check the application fields and try again." }, { status: 400 });
    }

    subject = `Career interest: ${role}`;
    replyTo = applicantEmail;
    text = [
      "A new expression of interest was submitted on the Vemars Consultancy website.",
      "",
      "Note: example role cards are not active vacancies.",
      `Name: ${applicantName}`,
      `Email: ${applicantEmail}`,
      `Role of interest: ${role}`,
      `LinkedIn/portfolio: ${profileUrl || "Not provided"}`,
    ].join("\n");
  } else if (type === "contact") {
    if (
      name === null ||
      phone === null ||
      email === null ||
      business === null ||
      service === null ||
      details === null
    ) {
      return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
    }

    const submission: ContactSubmission = {
      name,
      phone,
      email,
      business,
      service,
      details,
    };

    if (
      !submission.name ||
      !submission.phone ||
      !/^[+\d\s().-]{7,30}$/.test(submission.phone) ||
      !submission.service ||
      (submission.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email))
    ) {
      return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
    }

    subject = "New website consultation request";
    replyTo = submission.email || undefined;
    text = [
      "A new consultation request was submitted on the Vemars Consultancy website.",
      "",
      `Name: ${submission.name}`,
      `Phone: ${submission.phone}`,
      `Email: ${submission.email || "Not provided"}`,
      `Business: ${submission.business || "Not provided"}`,
      `Service: ${submission.service}`,
      `Additional details: ${submission.details || "Not provided"}`,
    ].join("\n");
  } else {
    return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json(
      { error: "Email delivery is not configured yet. Please use WhatsApp or email us directly." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from,
      to: [recipient],
      replyTo,
      subject,
      text,
    });

    if (error) {
      console.error("Resend could not deliver a consultation request.", error);
      return NextResponse.json(
        { error: "We couldn't send your request right now. Please try WhatsApp or email us directly." },
        { status: 502 },
      );
    }
  } catch (sendError) {
    console.error("Resend could not deliver a consultation request.", sendError);
    return NextResponse.json(
      { error: "We couldn't send your request right now. Please try WhatsApp or email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
