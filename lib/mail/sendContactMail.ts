import { transporter } from "./transporter";

export type ContactMailData = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export async function sendContactMail(data: ContactMailData) {
  await transporter.sendMail({
    from: process.env.ADMIN_EMAIL,
    to: process.env.ADMIN_EMAIL,
    replyTo: data.email,
    subject: "New Contact Form Submission",
    html: `
      <h3>New Contact Message</h3>
      <p><b>Name:</b> ${data.name}</p>
      <p><b>Email:</b> ${data.email}</p>
      ${data.phone ? `<p><b>Phone:</b> ${data.phone}</p>` : ""}
      <p><b>Message:</b></p>
      <p>${data.message}</p>
    `,
  });
}
