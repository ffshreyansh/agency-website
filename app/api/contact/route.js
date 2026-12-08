import { SendMailClient } from "zeptomail";

const ZEPTOMAIL_URL = "https://cpaas.zoho.in/v1.1/email";
const RECIPIENT = "info@whytechdigital.com";
const SENDER = { address: "noreply@whytechdigital.com", name: "Whytech Website" };
const FIXED_SUBJECT = "New Enquiry | Whytech Digital Website";

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const clean = (value, max) => String(value ?? "").trim().slice(0, max);

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

function buildHtml(fields) {
  const rows = [
    ["Name", fields.name],
    ["Email", fields.email],
    ["Phone", fields.phone],
    ["Company / website", fields.website],
    ["Service interested in", fields.service],
    ["Country / region", fields.region],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e4e7eb;background:#f5f6f8;font-weight:600;width:200px">${label}</td><td style="padding:8px 12px;border:1px solid #e4e7eb">${escapeHtml(value || "Not provided")}</td></tr>`
    )
    .join("");

  return `<div style="font-family:Arial,Helvetica,sans-serif;color:#2b2f36;max-width:640px">
<h2 style="margin:0 0 4px;color:#0a0a0a">New enquiry received</h2>
<p style="margin:0 0 16px;color:#5d646f">Submitted via the Whytech Digital Solutions website contact form.</p>
<table style="border-collapse:collapse;width:100%;font-size:14px">${rows}</table>
<h3 style="margin:20px 0 8px;color:#0a0a0a">Message</h3>
<div style="padding:12px;border:1px solid #e4e7eb;white-space:pre-wrap;font-size:14px">${escapeHtml(fields.message)}</div>
</div>`;
}

export async function POST(request) {
  const token = process.env.ZEPTOMAIL_API;
  if (!token) {
    console.error("ZEPTOMAIL_API is not configured");
    return Response.json({ error: "Email service is not configured." }, { status: 500 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (body.company_fax) {
    return Response.json({ ok: true });
  }

  const fields = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    website: clean(body.website, 300),
    service: clean(body.service, 120),
    region: clean(body.region, 120),
    message: clean(body.message, 5000),
  };

  if (!fields.name || !isEmail(fields.email) || !fields.service || !fields.message) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  const client = new SendMailClient({ url: ZEPTOMAIL_URL, token });

  try {
    await client.sendMail({
      from: SENDER,
      to: [{ email_address: { address: RECIPIENT, name: "Whytech Digital" } }],
      reply_to: [{ address: fields.email, name: fields.name }],
      subject: FIXED_SUBJECT,
      htmlbody: buildHtml(fields),
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("ZeptoMail send failed", error);
    return Response.json(
      { error: "We couldn't send your enquiry. Please try again or email us directly." },
      { status: 502 }
    );
  }
}
