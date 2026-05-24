"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import SectionHeader from "./SectionHeader";

const faqs = [
  {
    q: "How do I place a procurement order?",
    a: "You can contact us through our inquiry form, email, or phone. Our team will respond within 24 hours with a customized quote based on your requirements.",
  },
  {
    q: "Do you supply to all government departments?",
    a: "Yes, we supply to state and central government departments, PSUs, municipal corporations, educational institutions, and public sector banks across India.",
  },
  {
    q: "What is your delivery timeline?",
    a: "Standard delivery is 3–7 business days depending on location and order size. We offer express delivery for urgent requirements.",
  },
  {
    q: "Are your products covered under warranty?",
    a: "All products come with manufacturer warranty. We also provide extended warranty options for IT equipment and office machines.",
  },
  {
    q: "Do you comply with government procurement policies?",
    a: "Yes, we strictly adhere to GeM, DGS&D, and other government procurement guidelines. We are GST registered and provide all necessary compliance documentation.",
  },
  {
    q: "Can I get a demo or sample before ordering?",
    a: "Absolutely. We arrange product demonstrations and samples for bulk orders to ensure complete satisfaction before procurement.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding gradient-section">
      <div className="container-wide">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="FAQ"
        />
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left transition hover:bg-gray-50"
              >
                <span className="text-sm font-semibold text-navy sm:text-base">
                  {faq.q}
                </span>
                {openIndex === i ? (
                  <Minus className="h-4 w-4 shrink-0 text-navy-light" />
                ) : (
                  <Plus className="h-4 w-4 shrink-0 text-navy-light" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="border-t border-gray-100 px-6 py-4">
                      <p className="text-sm leading-relaxed text-gray-600">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
