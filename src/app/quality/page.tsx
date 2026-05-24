"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Award,
  Wrench,
  ClipboardCheck,
  FileCheck,
  Package,
  Truck,
  Building2,
  BadgeCheck,
  Hammer,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import StatsSection from "@/components/StatsSection";

const authorizedBrands = [
  { name: "HP", tag: "Laptops & Printers" },
  { name: "Dell", tag: "Laptops & Desktops" },
  { name: "Lenovo", tag: "Laptops & Workstations" },
  { name: "Canon", tag: "Printers & Cartridges" },
  { name: "Epson", tag: "Printers & Projectors" },
  { name: "Brother", tag: "Printers & Labelers" },
  { name: "Samsung", tag: "Monitors & Storage" },
  { name: "Logitech", tag: "Peripherals" },
];

const qualityChecks = [
  {
    icon: ClipboardCheck,
    title: "Pre-Dispatch Inspection",
    desc: "Every product is inspected for quality, functionality, and packaging integrity before dispatch.",
  },
  {
    icon: ShieldCheck,
    title: "Brand Authentication",
    desc: "We verify serial numbers, manufacturing codes, and authorized dealer markings on all products.",
  },
  {
    icon: Package,
    title: "Secure Packaging",
    desc: "Products are packed in tamper-evident, shock-proof packaging suitable for safe transit.",
  },
  {
    icon: Truck,
    title: "Logistics Monitoring",
    desc: "Real-time tracking and monitoring of all shipments with delivery confirmation protocols.",
  },
  {
    icon: FileCheck,
    title: "Compliance Documentation",
    desc: "All orders include GST invoices, warranty cards, compliance certificates, and delivery challans.",
  },
  {
    icon: Wrench,
    title: "Post-Delivery Support",
    desc: "Installation support, warranty claims handling, and replacement services for all products.",
  },
];

const certifications = [
  {
    icon: Award,
    title: "ISO 9001:2015",
    desc: "Quality Management Systems certified",
  },
  {
    icon: BadgeCheck,
    title: "GeM Registered",
    desc: "Government e-Marketplace registered seller",
  },
  {
    icon: Building2,
    title: "MSME Registered",
    desc: "Udyam Registration certified enterprise",
  },
  {
    icon: FileCheck,
    title: "GST Compliant",
    desc: "Full GST compliance with all statutory requirements",
  },
];

export default function QualityPage() {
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
              Quality & Sourcing
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              Quality Assurance & Authorized Sourcing
            </h1>
            <p className="mt-4 text-lg text-white/70">
              We partner only with authorized manufacturers and brand partners
              to deliver genuine, warrantied products to every client.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Authorized Dealers */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Authorized Brand Partners"
            subtitle="Our Partners"
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {authorizedBrands.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card-hover text-center"
              >
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-navy/5 text-2xl font-bold text-navy">
                  {brand.name.charAt(0)}
                </div>
                <h3 className="font-bold text-navy">{brand.name}</h3>
                <p className="text-xs text-gray-500">{brand.tag}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Checks */}
      <section className="gradient-section section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Our Quality Process"
            subtitle="How We Ensure Quality"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {qualityChecks.map((check, i) => (
              <motion.div
                key={check.title}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover group"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy transition group-hover:bg-navy group-hover:text-white">
                  <check.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-navy">{check.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {check.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Certifications */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Compliance & Certifications"
            subtitle="Certifications"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover text-center"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy/5 text-navy">
                  <cert.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-navy">{cert.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{cert.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Visual */}
      <section className="gradient-navy py-20">
        <div className="container-wide px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 1, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Secure Logistics &amp; Packaging
              </h2>
              <p className="mt-4 text-white/70">
                Our state-of-the-art packaging and logistics ensure that every
                product reaches you in perfect condition. From tamper-evident
                seals to shock-proof cushioning, we leave nothing to chance.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "Tamper-evident packaging on all products",
                  "Real-time tracking for every shipment",
                  "Insurance coverage on high-value items",
                  "Contactless delivery protocols available",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/80"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/20 text-xs text-gold">
                      ✓
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 1, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white/10 p-8 backdrop-blur-sm"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Package, label: "Secure Boxes" },
                  { icon: ShieldCheck, label: "Quality Seals" },
                  { icon: Truck, label: "Tracked Delivery" },
                  { icon: Hammer, label: "Safe Handling" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-2 rounded-xl bg-white/10 p-4 text-center"
                  >
                    <item.icon className="h-8 w-8 text-gold" />
                    <span className="text-xs font-medium text-white">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
