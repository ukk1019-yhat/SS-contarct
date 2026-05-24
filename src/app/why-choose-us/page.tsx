"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  ShieldCheck,
  Truck,
  BadgePercent,
  HeadphonesIcon,
  FileCheck,
  BarChart3,
  Clock,
  Globe,
  ThumbsUp,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import StatsSection from "@/components/StatsSection";

const reasons = [
  {
    icon: ShoppingBag,
    title: "One-Stop Procurement Solution",
    description:
      "From IT hardware to office stationery, we cover every product category your organization needs under one roof — simplifying procurement and reducing vendor management overhead.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Every product undergoes rigorous quality checks before dispatch. We partner only with authorized manufacturers and certified brands to ensure complete reliability.",
  },
  {
    icon: Truck,
    title: "Fast & Reliable Delivery",
    description:
      "Our pan-India logistics network ensures on-time delivery to every location, including remote district headquarters and field offices.",
  },
  {
    icon: BadgePercent,
    title: "Competitive Pricing",
    description:
      "We offer transparent, market-competitive pricing aligned with GeM rates and government procurement policies. No hidden charges, no surprises.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description:
      "A dedicated account manager handles your organization's needs. From order placement to post-delivery support, we are with you every step of the way.",
  },
  {
    icon: FileCheck,
    title: "Government Procurement Compliance",
    description:
      "Fully compliant with GeM, DGS&D, and state procurement guidelines. We provide all necessary documentation for audit and compliance purposes.",
  },
];

const statsBlocks = [
  { icon: BarChart3, value: "15,000+", label: "Products Delivered" },
  { icon: Clock, value: "99%", label: "On-Time Delivery" },
  { icon: Globe, value: "50+", label: "Cities Covered" },
  { icon: ThumbsUp, value: "98%", label: "Client Satisfaction" },
];

export default function WhyChooseUsPage() {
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
              Why Choose Us
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              The SScontract Advantage
            </h1>
            <p className="mt-4 text-lg text-white/70">
              What makes us the preferred procurement partner for government
              entities across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reasons Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 1, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-hover group"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-navy/5 text-navy transition group-hover:bg-navy group-hover:text-white">
                  <reason.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-navy">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Process Flow */}
      <section className="gradient-section section-padding">
        <div className="container-wide">
          <SectionHeader
            title="How We Deliver Excellence"
            subtitle="Our Process"
          />
          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Requirement Analysis",
                desc: "Understand your procurement needs and compliance requirements.",
              },
              {
                step: "02",
                title: "Quotation & Approval",
                desc: "Provide competitive pricing with full documentation.",
              },
              {
                step: "03",
                title: "Quality Check & Dispatch",
                desc: "Rigorous inspection before secure packaging and shipping.",
              },
              {
                step: "04",
                title: "Delivery & Support",
                desc: "On-time delivery with post-purchase support and warranty.",
              },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-2xl font-bold text-white">
                  {step.step}
                </div>
                {i < 3 && (
                  <div className="absolute top-8 left-[60%] hidden h-px w-[calc(100%-4rem)] bg-navy/20 md:block" />
                )}
                <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {statsBlocks.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 1, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-navy">{stat.value}</div>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
