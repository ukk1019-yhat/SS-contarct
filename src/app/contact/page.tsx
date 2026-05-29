"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Building2,
  FileText,
  Send,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="gradient-navy relative overflow-hidden pt-32 pb-20">
        <div className="container-wide px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 1, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
              Contact Us
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-white/70">
              Have a procurement requirement? Our team is ready to assist you
              with a customized solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 1, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                title="Let's Start a Conversation"
                subtitle="Contact Information"
                center={false}
              />
              <p className="mb-8 text-gray-600">
                Reach out to us for product inquiries, quotations, or any
                procurement-related questions. We typically respond within 24
                hours.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy">Office Address</h3>
                    <p className="mt-1 text-sm text-gray-600">
                      Third Floor, Flat No.T3, Sri Sai Surya Enclave,
                      <br />
                      Madhavadhara Main Road, Madhavadhara, Visakhapatanam-530007,
                      <br />
                      Andhra Pradesh India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy">Email</h3>
                    <a
                      href="mailto:sscontractors26@gmail.com"
                      className="mt-1 block text-sm text-navy-light transition hover:text-navy"
                    >
                      sscontractors26@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy">Phone</h3>
                    <a
                      href="tel:+917993123664"
                      className="mt-1 block text-sm text-navy-light transition hover:text-navy"
                    >
                      +91 79931 23664
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy">Business Hours</h3>
                    <p className="mt-1 text-sm text-gray-600">
                      Monday - Saturday: 9:00 AM - 6:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy">GST Details</h3>
                    <p className="mt-1 text-sm text-gray-600">
                      GSTIN: 37AFXS2901J1ZF
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-gradient-to-br from-navy to-navy-light p-6 text-white">
                <Building2 className="mb-2 h-6 w-6 text-gold" />
                <h3 className="font-bold">Download Company Profile</h3>
                <p className="mt-1 text-sm text-white/70">
                  Get a detailed overview of our products, capabilities, and
                  certifications.
                </p>
                <button className="mt-4 flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm transition hover:bg-white hover:text-navy">
                  <FileText className="h-4 w-4" />
                  Download PDF
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 1, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl bg-white p-8 shadow-lg">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 1, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center py-12 text-center"
                  >
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                      <Send className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-navy">
                      Thank You!
                    </h3>
                    <p className="mt-2 text-gray-600">
                      Your inquiry has been submitted successfully. Our team
                      will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-primary mt-6"
                    >
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="mb-6 text-xl font-bold text-navy">
                      Send Us a Message
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <input
                          type="text"
                          placeholder="Full Name *"
                          required
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
                        />
                        <input
                          type="email"
                          placeholder="Email Address *"
                          required
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
                        />
                        <input
                          type="text"
                          placeholder="Organization Name"
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
                        />
                      </div>
                      <select className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10">
                        <option value="">Select Subject</option>
                        <option>Product Inquiry</option>
                        <option>Tender / Quotation Request</option>
                        <option>Partnership Inquiry</option>
                        <option>General Enquiry</option>
                        <option>Complaint / Feedback</option>
                      </select>
                      <textarea
                        placeholder="Your Message *"
                        required
                        rows={5}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
                      />
                      <button
                        type="submit"
                        className="btn-primary w-full justify-center"
                      >
                        <Send className="h-4 w-4" />
                        Send Message
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="gradient-section section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Visit Our Office"
            subtitle="Location"
          />
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl shadow-lg"
          >
            <div className="flex h-[400px] items-center justify-center bg-gradient-to-br from-navy/5 to-navy/10">
              <div className="text-center">
                <MapPin className="mx-auto mb-2 h-10 w-10 text-navy" />
                <p className="text-sm text-gray-500">
                  Google Maps Integration
                </p>
                <p className="text-xs text-gray-400">
                  Madhavadhara, Visakhapatanam-530007
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="gradient-navy py-16">
        <div className="container-wide px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Simplify Your Procurement?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Get in touch with our team for a customized procurement solution
              tailored to your organization.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="tel:+917993123664"
                className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-navy"
              >
                <Phone className="h-4 w-4" />
                Call Us Now
              </a>
              <a
                href="mailto:sscontractors26@gmail.com"
                className="btn-outline-light"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
