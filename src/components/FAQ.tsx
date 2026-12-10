import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What services does Editable Creative Studio provide?",
    answer:
      "We focus exclusively on three core services: Social Media solutions, smart Software solutions, and modern responsive Website design and development.",
  },
  {
    question: "Are domain charges included in the Website package?",
    answer:
      "No. Domain registration and renewal charges are excluded from the Website package (₹2,999/month or ₹13,999/year). We help guide you through domain connection during launch.",
  },
  {
    question: "Can I choose between Monthly and Yearly billing?",
    answer:
      "Yes. Social Media, Software, and Website plans all offer both Monthly and Yearly billing periods. Selecting any plan automatically pre-fills your choice on the Contact page.",
  },
  {
    question: "How do we start working together?",
    answer:
      "Submit your requirements through our Contact form or reach out via email or WhatsApp. We review your brief and follow up promptly with clear next steps.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div id="faq-section">
      <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
        <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-3">
          Questions
        </p>
        <h2 className="font-display font-medium text-ink tracking-[-0.026em] text-2xl sm:text-4xl">
          Frequently asked questions
        </h2>
      </div>

      <div className="divide-y xr-divider border-y xr-divider">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left font-display font-medium text-base sm:text-lg text-ink hover:text-[#0071e3] dark:hover:text-[#2997ff] transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-muted">
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-sm sm:text-[15px] text-muted leading-relaxed max-w-[66ch]">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FAQ;
