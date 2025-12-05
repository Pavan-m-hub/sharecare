"use client"

import { useState } from "react"

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "Is PropShare regulated?",
      answer:
        "Yes, PropShare is fully compliant with SEBI regulations and follows all legal requirements for real estate crowdfunding.",
    },
    {
      question: "What is the minimum investment?",
      answer:
        "You can start investing with just ₹500. This low minimum allows you to diversify your portfolio across multiple properties.",
    },
    {
      question: "How are returns generated?",
      answer:
        "Returns come from rental income and property appreciation. All returns are tracked transparently in your dashboard with detailed breakdowns.",
    },
    {
      question: "How is risk managed?",
      answer:
        "We employ multiple risk management strategies including property evaluation, insurance coverage, and legal due diligence on every asset.",
    },
    {
      question: "Can I exit my investments early?",
      answer:
        "Yes, we offer flexible exit options. While properties have recommended lock-in periods, we facilitate secondary market sales for early exits.",
    },
    {
      question: "How long does KYC verification take?",
      answer:
        "KYC is completely online and typically takes just a few minutes to complete. You can start investing immediately after verification.",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-muted/50 transition-colors"
              >
                <span className="font-semibold text-foreground text-left text-sm md:text-base">{faq.question}</span>
                <span className={`text-primary transform transition-transform ${openIndex === i ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>

              {openIndex === i && (
                <div className="px-6 py-4 bg-muted/30 border-t border-border">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
