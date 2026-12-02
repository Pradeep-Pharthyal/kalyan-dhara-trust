"use client"

import { faqType } from "@/app/types/faq";
import { faqSubheading } from "@/lib/content";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

type faqSectionProp = {
  data: faqType[];
};

const FaqSection = ({ data }: faqSectionProp) => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          {faqSubheading}
        </p>

        <div className="space-y-4">
          {data.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedFaq(expandedFaq === index ? null : index)
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted-foreground/5 transition-colors text-left font-semibold"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#3eb249] transition-transform ${
                    expandedFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {expandedFaq === index && (
                <div className="px-6 py-4 border-t border-border bg-background text-muted-foreground">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
