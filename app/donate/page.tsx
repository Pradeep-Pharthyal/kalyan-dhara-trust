"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { bankDetails, qrData } from "../constants/bankDetails";
import Hero from "@/components/common/Hero";
import { donateHeroDetails } from "../constants/heroDetails";
import { DonationFormData } from "../types/donation";
import DonationForm from "@/components/donations/DonationForm";
import { loadRazorpay, openRazorpayCheckout } from "../utils/razorpay";
import { paymentByGPay } from "../services/manualPayment.service";
import Image from "next/image";
import GpayQrModal from "@/components/donations/GPayQrModal";
import TaxBenefitNotice from "@/components/common/TaxBenefitNotice";

// Flip to `true` when Razorpay is ready to go live
const SHOW_RAZORPAY: boolean = false;

export default function DonatePage() {
  const [selectedTab, setSelectedTab] = useState<"razorpay" | "gpay">(
    SHOW_RAZORPAY ? "razorpay" : "gpay"
  );
  const [copied, setCopied] = useState<string | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number>(0);
  const [isPresetSelected, setIsPresetSelected] = useState<boolean>(false);
  const [showGpayQR, setShowGpayQR] = useState<boolean>(false);

  const [formData, setFormData] = useState<DonationFormData>({
    fullName: "",
    email: "",
    phone: "",
    pan: "",
    address: "",
    cause: "",
    dedication: "",
  });

  const handleFormChange = (field: keyof DonationFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSelectAmount = (amount: number) => {
    setSelectedAmount((prev) => {
      if (prev === amount) {
        setIsPresetSelected(false);
        return 0;
      }
      setIsPresetSelected(true);
      return amount;
    });
  };

  const handleCustomAmount = (value: number) => {
    setSelectedAmount(value);
    setIsPresetSelected(false);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleRazorpaySubmit = async () => {
    if (!selectedAmount) {
      alert("Please select donation amount");
      return;
    }
    const loaded = await loadRazorpay();
    if (!loaded) {
      alert("Razorpay SDK failed to load");
      return;
    }
    openRazorpayCheckout({
      amount: selectedAmount,
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
    });
  };

  const handleGpaySubmit = async () => {
    setShowGpayQR(true);
    await paymentByGPay(formData, "gpay");
  };

  return (
    <>
      <div className="pt-30">
        {/* Hero */}
        <Hero data={donateHeroDetails} />

        {/* Tax Benefit Notice */}
        <TaxBenefitNotice className="mb-8 rounded-lg" />

        {/* Donation Methods */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              {/* Tabs — only when both options are available */}
              {SHOW_RAZORPAY && (
                <div className="flex gap-4 mb-12 border-b">
                  <button
                    onClick={() => setSelectedTab("razorpay")}
                    className={`px-6 py-3 font-semibold border-b-2 transition-colors cursor-pointer ${
                      selectedTab === "razorpay"
                        ? "border-[#3eb249] text-[#3eb249]"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Razorpay Donation
                  </button>
                  <button
                    onClick={() => setSelectedTab("gpay")}
                    className={`px-6 py-3 font-semibold border-b-2 transition-colors cursor-pointer ${
                      selectedTab === "gpay"
                        ? "border-[#3eb249] text-[#3eb249]"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    G-Pay Donation
                  </button>
                </div>
              )}

              {/* Razorpay Form */}
              {SHOW_RAZORPAY && selectedTab === "razorpay" && (
                <div className="bg-card p-8 rounded-lg shadow-md mb-12">
                  <h2 className="text-2xl font-bold mb-6">
                    Donate via Razorpay
                  </h2>

                  <form className="space-y-8">
                    {/* Donation Amount */}
                    <div className="space-y-4">
                      <label className="text-base font-semibold block">
                        Select Donation Amount
                      </label>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1000, 2000, 2500, 5000].map((amount) => (
                          <label key={amount} className="cursor-pointer">
                            <input
                              type="radio"
                              name="amount"
                              value={amount}
                              className="peer hidden"
                            />

                            <div
                              onClick={() => handleSelectAmount(Number(amount))}
                              className={`flex items-center justify-center rounded-lg border-2 p-4 cursor-pointer transition-all
                               ${
                                 isPresetSelected && selectedAmount === amount
                                   ? "border-[#3eb249] text-[#3eb249] bg-[#3eb249]/10"
                                   : "border-border hover:border-[#3eb249] hover:text-[#3eb249]"
                               }
                               `}
                            >
                              <span className="font-semibold">₹{amount}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                      <p className="text-center"> Or enter the custom amount</p>
                      <input
                        type="number"
                        disabled={isPresetSelected}
                        value={
                          !isPresetSelected && selectedAmount > 0
                            ? selectedAmount
                            : ""
                        }
                        onChange={(e) =>
                          handleCustomAmount(Number(e.target.value))
                        }
                        placeholder="Custom Amount (₹)"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3eb249]"
                      />
                    </div>
                    <DonationForm
                      formData={formData}
                      onChange={handleFormChange}
                    />
                    <button
                      type="button"
                      onClick={handleRazorpaySubmit}
                      className="w-full bg-[#3eb249] text-white py-3 rounded-lg hover:bg-[#35a042] transition-colors font-semibold cursor-pointer"
                    >
                      Donate Now
                    </button>
                  </form>
                </div>
              )}

              {/* G-Pay Form — always shown when Razorpay hidden, or on G-Pay tab */}
              {(!SHOW_RAZORPAY || selectedTab === "gpay") && (
                <div className="bg-card p-8 rounded-lg shadow-md mb-12">
                  <h2 className="text-2xl font-bold mb-6">Donate via G-Pay</h2>
                  <form className="space-y-8">
                    <DonationForm
                      formData={formData}
                      onChange={handleFormChange}
                    />
                    <button
                      type="button"
                      onClick={handleGpaySubmit}
                      className="w-full bg-[#3eb249] text-white py-3 rounded-lg hover:bg-[#35a042] transition-colors font-semibold cursor-pointer"
                    >
                      Donate via G-Pay
                    </button>
                  </form>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-8">
              {/* Bank Details */}
              <div className="bg-card p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-6">
                  Bank Transfer Details
                </h2>
                <div className="space-y-4">
                  {Object.entries(bankDetails).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-4 bg-background rounded-lg"
                    >
                      <div>
                        <p className="text-sm text-muted-foreground capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </p>
                        <p className="font-semibold">{value}</p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(value, key)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                      >
                        {copied === key ? (
                          <Check className="w-5 h-5 text-[#3eb249]" />
                        ) : (
                          <Copy className="w-5 h-5 text-muted-foreground" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* UPI QR */}
              <div className="bg-card p-8 rounded-lg shadow-md text-center">
                <h2 className="text-2xl font-bold mb-2">Scan & Pay via UPI</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Use any UPI app to scan and donate instantly
                </p>
                <div className="flex justify-center">
                  <Image
                    src="/qr/upi-qr.png"
                    alt="UPI QR for Kalyan Dhara Trust - UCO Bank"
                    width={280}
                    height={280}
                    className="rounded-lg"
                  />
                </div>
                <div className="mt-6 flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="text-left">
                    <p className="text-sm text-muted-foreground">UPI ID</p>
                    <p className="font-semibold break-all">{qrData.UPI_ID}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(qrData.UPI_ID, "upiId")}
                    className="p-2 hover:bg-muted rounded-lg transition-colors shrink-0"
                    aria-label="Copy UPI ID"
                  >
                    {copied === "upiId" ? (
                      <Check className="w-5 h-5 text-[#3eb249]" />
                    ) : (
                      <Copy className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {showGpayQR && (
          <GpayQrModal open={showGpayQR} onClose={() => setShowGpayQR(false)} />
        )}
      </div>
    </>
  );
}
