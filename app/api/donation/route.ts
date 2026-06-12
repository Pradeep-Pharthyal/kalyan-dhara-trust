import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const data = await req.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.ADMIN_EMAIL,
      pass: process.env.ADMIN_EMAIL_PASS,
    },
  });
  const amountHtml = data.amount ? `<p><b>Amount:</b> ₹${data.amount}</p>` : "";

  await transporter.sendMail({
    from: process.env.ADMIN_EMAIL,
    to: process.env.ADMIN_EMAIL,
    subject: `New Donar Request (${data.method})`,
    html: `
      <h3>Donar Details</h3>
      <p><b>Name:</b> ${data.fullName}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>Phone:</b> ${data.phone}</p>
      ${amountHtml}
      <p><b>Cause:</b> ${data.cause}</p>
      <p><b>Payment Method:</b> ${data.method}</p>
    `,
  });

  return NextResponse.json({ success: true });
}
