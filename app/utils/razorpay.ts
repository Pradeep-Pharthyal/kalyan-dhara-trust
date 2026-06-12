export const loadRazorpay = (): Promise<boolean> => {
  return new Promise((resolve) => {
    // ensure client-side
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    // already loaded
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

type RazorpayOptions = {
  amount: number;
  name: string;
  email: string;
  phone: string;
};

export const openRazorpayCheckout = ({
  amount,
  name,
  email,
  phone,
}: RazorpayOptions) => {
  if (!(window as any).Razorpay) {
    throw new Error("Razorpay SDK not loaded");
  }
  console.log('this is key', process.env.NEXT_PUBLIC_RAZORPAY_KEY)
  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
    amount: amount * 100,
    currency: "INR",
    name: "Kalyan Dhara Trust",
    prefill: {
      name,
      email,
      contact: phone,
    },
    handler: function (response: any) {
      console.log("Payment successful", response);
    },
  };

  const razorpay = new (window as any).Razorpay(options);
  razorpay.open();
};
