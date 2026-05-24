"use client";

import { motion } from "framer-motion";
import {
  Warehouse,
  Globe,
  Package,
  Users,
  FileSearch,
  GitBranch,
  BarChart3,
  HeadphonesIcon,
  ArrowRight,
  CheckCircle2,
  Truck,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import StatsSection from "@/components/StatsSection";

const capabilities = [
  {
    icon: Warehouse,
    title: "Inventory Management",
    description:
      "Real-time inventory tracking across multiple warehouses ensures accurate stock levels and quick order fulfillment for all product categories.",
  },
  {
    icon: Globe,
    title: "Pan-India Delivery",
    description:
      "Logistics network covering 50+ cities including remote district headquarters and field offices across all states and union territories.",
  },
  {
    icon: Package,
    title: "Warehousing",
    description:
      "Strategically located warehouses with climate-controlled storage for sensitive IT equipment and bulk stationery inventory.",
  },
  {
    icon: Users,
    title: "Team Expertise",
    description:
      "Experienced procurement professionals, quality assurance teams, and account managers dedicated to government client requirements.",
  },
  {
    icon: FileSearch,
    title: "Custom Procurement Solutions",
    description:
      "Tailored procurement programs designed to meet unique organizational needs, budget cycles, and compliance frameworks.",
  },
  {
    icon: GitBranch,
    title: "Supply Chain Process",
    description:
      "End-to-end supply chain management from vendor sourcing to final delivery with complete transparency and audit trails.",
  },
];

const processSteps = [
  {
    icon: FileSearch,
    title: "Requirement Gathering",
    desc: "Understand specifications, quantities, and compliance needs.",
    color: "from-navy to-navy-light",
  },
  {
    icon: BarChart3,
    title: "Sourcing & Pricing",
    desc: "Competitive quotes from authorized partners with price validation.",
    color: "from-navy-light to-blue-600",
  },
  {
    icon: Package,
    title: "Order Processing",
    desc: "Procurement, quality checks, and secure packaging.",
    color: "from-blue-600 to-blue-700",
  },
  {
    icon: Truck,
    title: "Logistics & Dispatch",
    desc: "Scheduled dispatch with real-time tracking and updates.",
    color: "from-blue-700 to-navy",
  },
  {
    icon: HeadphonesIcon,
    title: "Post-Delivery Support",
    desc: "Installation, warranty handling, and ongoing account management.",
    color: "from-navy to-navy-light",
  },
];

const infographics = [
  { icon: Warehouse, label: "3+ Warehouses", value: "Pan-India" },
  { icon: Globe, label: "50+ Cities", value: "Delivery Network" },
  { icon: Users, label: "50+ Team Members", value: "Experienced" },
  { icon: Package, label: "5,000+ SKUs", value: "In Stock" },
];

export default function CapabilitiesPage() {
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
              Capabilities
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              Infrastructure &amp; Capabilities
            </h1>
            <p className="mt-4 text-lg text-white/70">
              Our robust infrastructure, experienced team, and streamlined
              processes ensure seamless procurement delivery at scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader
            title="What We Bring to the Table"
            subtitle="Our Capabilities"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 1, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-hover group"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-navy/5 text-navy transition group-hover:bg-navy group-hover:text-white">
                  <cap.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-navy">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {cap.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infographic Stats */}
      <section className="gradient-section section-padding">
        <div className="container-wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {infographics.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover text-center"
              >
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white">
                  <item.icon className="h-7 w-7" />
                </div>
                <div className="text-lg font-bold text-navy">{item.value}</div>
                <p className="text-sm text-gray-500">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Supply Chain Process */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Our Supply Chain Process"
            subtitle="End-to-End Workflow"
          />
          <div className="relative">
            <div className="hidden h-1 rounded-full bg-navy/10 md:block" />
            <div className="mt-8 grid gap-6 md:grid-cols-5">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 1, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative text-center"
                >
                  <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${step.color}`}>
                    <step.icon className="h-7 w-7" />
                  </div>
                  <div className="relative">
                    <span className="mb-2 inline-block rounded-full bg-navy/5 px-3 py-0.5 text-xs font-bold text-navy">
                      Step {i + 1}
                    </span>
                    <h3 className="text-sm font-bold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">{step.desc}</p>
                  </div>
                  {i < 4 && (
                    <div className="hidden md:block">
                      <ArrowRight className="absolute -right-3 top-8 h-5 w-5 text-navy/20" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team & Expertise */}
      <section className="gradient-navy py-20">
        <div className="container-wide px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 1, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Our Team &amp; Expertise
              </h2>
              <p className="mt-4 text-white/70">
                Our team comprises experienced procurement specialists, quality
                assurance professionals, and dedicated account managers who
                understand the unique requirements of government procurement.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "50+ trained professionals across departments",
                  "Dedicated account managers for each client",
                  "Quality assurance team for every shipment",
                  "24/7 customer support for urgent requirements",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/80"
                  >
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 1, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: "Procurement Specialists", value: "15+" },
                { label: "Quality Auditors", value: "10+" },
                { label: "Logistics Staff", value: "20+" },
                { label: "Account Managers", value: "8+" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm"
                >
                  <div className="text-3xl font-bold text-gold">
                    {item.value}
                  </div>
                  <div className="mt-1 text-sm text-white/70">
                    {item.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
