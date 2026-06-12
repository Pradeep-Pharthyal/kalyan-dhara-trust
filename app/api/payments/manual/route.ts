import { sendDonationMail } from "@/lib/mail/sendDonationMail";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();

  await sendDonationMail({
    ...data,
    method: "gpay",
  });

  return NextResponse.json({ success: true });
}
