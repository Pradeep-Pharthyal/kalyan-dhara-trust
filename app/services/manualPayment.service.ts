import { DonationFormData } from "../types/donation";

export const paymentByGPay = async (
  data: DonationFormData,
  method: "gpay",
) => {
  const res = await fetch("/api/payments/manual", {
    method: "POST",
    headers: { "Content-Type": "application/json" },

    body: JSON.stringify({
      ...data,
      method,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to send donation email");
  }
};
