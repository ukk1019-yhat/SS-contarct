"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

interface InquiryFormProps {
  productName?: string;
}

export default function InquiryForm({ productName }: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: productName
      ? `I am interested in ${productName}. Please share the product details and quotation.`
      : "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 1, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center rounded-2xl bg-green-50 p-8 text-center"
      >
        <CheckCircle className="mb-3 h-12 w-12 text-green-600" />
        <h3 className="text-lg font-bold text-navy">Inquiry Submitted!</h3>
        <p className="mt-1 text-sm text-gray-600">
          Our team will get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {productName && (
        <p className="text-sm font-medium text-navy">
          Product Inquiry: <span className="text-navy-light">{productName}</span>
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Your Name *"
          required
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
        />
        <input
          type="email"
          placeholder="Email Address *"
          required
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="tel"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
        />
        <input
          type="text"
          placeholder="Organization Name"
          value={formData.organization}
          onChange={(e) =>
            setFormData({ ...formData, organization: e.target.value })
          }
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
        />
      </div>
      <textarea
        placeholder="Your Message *"
        required
        rows={4}
        value={formData.message}
        onChange={(e) =>
          setFormData({ ...formData, message: e.target.value })
        }
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
      />
      <button type="submit" className="btn-primary w-full justify-center">
        <Send className="h-4 w-4" />
        Submit Inquiry
      </button>
    </form>
  );
}
