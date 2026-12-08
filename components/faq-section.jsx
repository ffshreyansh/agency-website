"use client";

import { useState } from "react";

export default function FaqSection({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section className="bg-soft py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-8">
        <div>
          <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
            <span className="h-[2px] w-[22px] bg-cyan" />
            FAQs
          </div>
          <h2 className="text-[30px] font-semibold text-ink md:text-[40px]">
            Common questions.
          </h2>
          <p className="mt-4 text-[16px] text-muted md:text-[18px]">
            Can’t find your answer? Send us an enquiry and we’ll reply with clear next steps.
          </p>
        </div>

        <div className="border-t border-line">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={item.q} className="border-b border-line py-[22px]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 text-left font-heading text-[17px] font-semibold text-ink"
                >
                  <span>{item.q}</span>
                  {/* Smoothly morphing + / – icon */}
                  <span className="relative flex h-4 w-4 shrink-0 items-center justify-center text-muted">
                    <span className="absolute h-[1.5px] w-3.5 bg-current" />
                    <span
                      className={`absolute h-3.5 w-[1.5px] bg-current transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100"
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 max-w-[640px] text-[15px] text-muted">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}