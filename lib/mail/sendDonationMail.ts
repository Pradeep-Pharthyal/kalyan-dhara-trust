import { transporter } from "@/lib/mail/transporter";

export type DonationMailData = {
  fullName: string;
  email: string;
  phone: string;
  cause: string;
  method: "razorpay" | "gpay";
  amount?: number;
};

export async function sendDonationMail(data: DonationMailData) {
  const amountHtml = data.amount
    ? `<p><b>Amount:</b> ₹${data.amount}</p>`
    : "";

  await transporter.sendMail({
    from: process.env.ADMIN_EMAIL,
    to: process.env.ADMIN_EMAIL,
    subject: `New Donor Request (${data.method})`,
    html: `
      <h3>Donor Details</h3>
      <p><b>Name:</b> ${data.fullName}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>Phone:</b> ${data.phone}</p>
      ${amountHtml}
      <p><b>Cause:</b> ${data.cause}</p>
      <p><b>Payment Method:</b> ${data.method}</p>
    `,
  });
}
