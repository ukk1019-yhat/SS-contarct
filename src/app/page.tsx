"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  BadgePercent,
  Handshake,
  ArrowRight,
  ChevronRight,
  Laptop,
  Printer,
  Mouse,
  Package,
  Pen,
  BookOpen,

  ClipboardList,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import FeatureCard from "@/components/FeatureCard";
import StatsSection from "@/components/StatsSection";
import FAQ from "@/components/FAQ";

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Products",
    description:
      "All products sourced from authorized manufacturers and brand partners with full warranty coverage.",
  },
  {
    icon: Truck,
    title: "Timely Delivery",
    description:
      "Pan-India logistics network ensuring on-time delivery to every government department and office.",
  },
  {
    icon: BadgePercent,
    title: "Competitive Pricing",
    description:
      "Transparent pricing aligned with GeM rates and government procurement policies for best value.",
  },
  {
    icon: Handshake,
    title: "Trusted Partner",
    description:
      "500+ government clients trust us for reliable supply chain management and dedicated support.",
  },
];

const categories = [
  { icon: Laptop, name: "Laptops", items: "Business & Government Grade" },
  { icon: Laptop, name: "Desktops", items: "Pre-configured & Custom" },
  { icon: Printer, name: "Printers", items: "Laser, Inkjet & Multifunction" },
  { icon: Mouse, name: "Mouse & Keyboards", items: "Wired & Wireless" },
  { icon: Package, name: "Cartridges", items: "Original & Compatible" },
  { icon: ClipboardList, name: "Papers", items: "A4, Legal & Bond" },
  { icon: Pen, name: "Pens & Stationery", items: "Office & Executive" },
  { icon: BookOpen, name: "Office Essentials", items: "Complete Office Kit" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0 gradient-navy" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />

        <div className="container-wide relative z-10 px-4 pt-32 pb-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 1, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-sm">
                Government Procurement Partner
              </div>
              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Reliable Supplies.
                <br />
                <span className="text-gold">Stronger Governance.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                End-to-End Office &amp; IT Supply Solutions for Government
                Entities. Quality assured, timely delivered, competitively
                priced.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-navy">
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/products" className="btn-outline-light">
                  View Products
                </Link>
              </div>
              <div className="mt-12 flex items-center gap-8">
                {["GeM Registered", "ISO Certified", "GST Compliant"].map(
                  (badge) => (
                    <div
                      key={badge}
                      className="flex items-center gap-2 text-xs text-white/60"
                    >
                      <ShieldCheck className="h-4 w-4 text-gold" />
                      {badge}
                    </div>
                  )
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-sm">
                  <div className="grid grid-cols-2 gap-4">
                    {categories.slice(0, 8).map((cat) => (
                      <div
                        key={cat.name}
                        className="flex items-center gap-3 rounded-xl bg-white/10 p-4 transition hover:bg-white/20"
                      >
                        <cat.icon className="h-6 w-6 text-gold" />
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {cat.name}
                          </p>
                          <p className="text-xs text-white/50">{cat.items}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 h-24 w-24 rounded-2xl bg-gold/20 blur-xl" />
                <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-2xl bg-white/10 blur-xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding gradient-section">
        <div className="container-wide">
          <SectionHeader
            title="Why Government Entities Choose Us"
            subtitle="Our Strengths"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Product Categories Preview */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Our Product Range"
            subtitle="Categories"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={`/products#${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="card-hover group flex items-center gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy transition group-hover:bg-navy group-hover:text-white">
                    <cat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy">{cat.name}</h3>
                    <p className="text-xs text-gray-500">{cat.items}</p>
                  </div>
                  <ChevronRight className="ml-auto h-4 w-4 text-gray-300 transition group-hover:text-navy" />
                </Link>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 text-center"
          >
            <Link href="/products" className="btn-primary">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-navy relative overflow-hidden py-20">
        <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />
        <div className="container-wide relative px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 1, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Partner with Us?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
              Let us simplify your procurement process with quality products,
              competitive pricing, and reliable delivery.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-navy">
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className="btn-outline-light">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />
    </>
  );
}
