import { NextResponse } from "next/server";
import { Resend } from "resend";

const recipient = "info@vemarsconsultancy.co.ke";
const maxRequestSize = 4_400_000;
const maxCvSize = 4 * 1024 * 1024;
const maxNameLength = 120;
const maxEmailLength = 254;
const maxPhoneLength = 30;
const maxPositionLength = 120;
const maxMessageLength = 2000;

function readField(formData: FormData, name: string, maxLength: number): string | null {
  const value = formData.get(name);
  if (typeof value !== "string") {
    return null;
  }

  const field = value.trim();
  return field.length <= maxLength ? field : null;
}

function isFile(value: FormDataEntryValue | null): value is File {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    "size" in value &&
    "arrayBuffer" in value
  );
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxRequestSize) {
    return NextResponse.json({ error: "The application is too large to upload. Please use a CV under 4 MB." }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Please submit a valid application." }, { status: 400 });
  }

  const website = readField(formData, "website", 200);
  if (website === null || website !== "") {
    return NextResponse.json({ error: "Please check the application fields and try again." }, { status: 400 });
  }

  const name = readField(formData, "fullName", maxNameLength);
  const email = readField(formData, "email", maxEmailLength);
  const phone = readField(formData, "phone", maxPhoneLength);
  const position = readField(formData, "position", maxPositionLength);
  const message = readField(formData, "message", maxMessageLength);
  const cv = formData.get("cv");

  if (
    !name ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone ||
    !/^[+\d\s().-]{7,30}$/.test(phone) ||
    !position ||
    message === null ||
    !isFile(cv) ||
    cv.size === 0 ||
    cv.size > maxCvSize
  ) {
    return NextResponse.json({ error: "Please complete all required fields and attach a CV under 4 MB." }, { status: 400 });
  }

  const originalName = cv.name.split(/[\\/]/).pop() ?? "";
  const extension = originalName.toLowerCase().split(".").pop();
  const isPdf = extension === "pdf";
  const isDocx = extension === "docx";
  if (!isPdf && !isDocx) {
    return NextResponse.json({ error: "Please attach your CV as a PDF or DOCX file." }, { status: 400 });
  }

  const cvContent = Buffer.from(await cv.arrayBuffer());
  const isPdfContent = cvContent.subarray(0, 5).toString("ascii") === "%PDF-";
  const isDocxContent = cvContent.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
  if ((isPdf && !isPdfContent) || (isDocx && !isDocxContent)) {
    return NextResponse.json({ error: "The attached file does not appear to match its file type. Please choose another PDF or DOCX." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json(
      { error: "Email delivery is not configured yet. Please email your application directly to info@vemarsconsultancy.co.ke." },
      { status: 503 },
    );
  }

  const filename = originalName.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120) || `cv.${extension}`;
  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from,
      to: [recipient],
      replyTo: email,
      subject: `Website application: ${position}`,
      text: [
        "A new job application was submitted on the Vemars Consultancy website.",
        "",
        `Position interested in: ${position}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Message: ${message || "Not provided"}`,
        `CV: ${filename}`,
      ].join("\n"),
      attachments: [
        {
          filename,
          content: cvContent,
          contentType: isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        },
      ],
    });

    if (error) {
      console.error("Resend could not deliver a career application.", error);
      return NextResponse.json(
        { error: "We couldn't send your application right now. Please try again or email Vemars directly." },
        { status: 502 },
      );
    }
  } catch (sendError) {
    console.error("Resend could not deliver a career application.", sendError);
    return NextResponse.json(
      { error: "We couldn't send your application right now. Please try again or email Vemars directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
