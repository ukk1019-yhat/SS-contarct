"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Landmark,
  Factory,
  Building,
  GraduationCap,
  Banknote,
  Star,
  Quote,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const clientGroups = [
  {
    icon: Landmark,
    title: "State Government Departments",
    items: [
      "Public Works Departments",
      "Health & Family Welfare",
      "Education Departments",
      "Revenue & Registration",
      "Home Departments",
    ],
    color: "from-blue-600 to-blue-800",
  },
  {
    icon: Building2,
    title: "Central Government Departments",
    items: [
      "Ministry of Defence",
      "Ministry of Home Affairs",
      "Railways",
      "Posts & Telecommunications",
      "Central Secretariat",
    ],
    color: "from-navy to-navy-light",
  },
  {
    icon: Factory,
    title: "Public Sector Undertakings",
    items: [
      "Oil & Gas PSUs",
      "Power Generation Companies",
      "Telecom PSUs",
      "Transport Corporations",
      "Mining & Metal PSUs",
    ],
    color: "from-emerald-700 to-emerald-900",
  },
  {
    icon: Building,
    title: "Municipal Corporations",
    items: [
      "Municipal Commissioners' Offices",
      "Urban Development Authorities",
      "Water & Sewerage Boards",
      "Transport Authorities",
      "Solid Waste Management",
    ],
    color: "from-amber-700 to-amber-900",
  },
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    items: [
      "Central Universities",
      "State Universities",
      "IITs / NITs / IIITs",
      "Government Colleges",
      "Research Institutes",
    ],
    color: "from-rose-700 to-rose-900",
  },
  {
    icon: Banknote,
    title: "Public Sector Banks",
    items: [
      "Nationalized Banks",
      "Regional Rural Banks",
      "Insurance Corporations",
      "Financial Institutions",
      "Cooperative Banks",
    ],
    color: "from-cyan-700 to-cyan-900",
  },
];

const testimonials = [
  {
    quote:
      "SScontract has been our reliable procurement partner for over 3 years. Their quality and timely delivery are unmatched.",
    author: "Director, Supplies & Procurement",
    org: "State Government Department",
    rating: 5,
  },
  {
    quote:
      "Exceptional service and competitive pricing. They understand government procurement requirements thoroughly.",
    author: "Chief Materials Manager",
    org: "Major PSU",
    rating: 5,
  },
  {
    quote:
      "From laptops to stationery, SScontract delivers quality products with complete compliance documentation.",
    author: "Head, Administration",
    org: "Central Government Office",
    rating: 5,
  },
];

export default function ClientsPage() {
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
              Our Clients
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              Trusted by Government Institutions Across India
            </h1>
            <p className="mt-4 text-lg text-white/70">
              Serving state and central government departments, PSUs,
              municipalities, educational institutions, and public sector banks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Client Groups */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Industries & Institutions We Serve"
            subtitle="Our Clientele"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clientGroups.map((group, i) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white ${group.color}`}>
                  <group.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-lg font-bold text-navy">
                  {group.title}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-navy-light/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="gradient-section section-padding">
        <div className="container-wide">
          <SectionHeader
            title="What Our Clients Say"
            subtitle="Testimonials"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="card relative"
              >
                <Quote className="absolute top-4 right-4 h-8 w-8 text-navy/5" />
                <div className="mb-3 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <p className="text-sm font-bold text-navy">{t.author}</p>
                  <p className="text-xs text-gray-500">{t.org}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Why Clients Trust Us"
            subtitle="Trust Indicators"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                stat: "500+",
                label: "Government Clients",
              },
              {
                icon: Landmark,
                stat: "1000+",
                label: "Tenders Fulfilled",
              },
              {
                icon: Factory,
                stat: "50+",
                label: "Cities Pan-India",
              },
              {
                icon: Star,
                stat: "98%",
                label: "Client Retention",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy">
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="text-2xl font-bold text-navy">{item.stat}</div>
                <p className="text-sm text-gray-500">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="gradient-navy py-20 text-center">
        <div className="container-wide px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Become Our Partner
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Join 500+ government entities that trust SScontract for their
              procurement needs.
            </p>
            <a href="/contact" className="btn-secondary mt-8 !inline-flex !border-white !text-white hover:!bg-white hover:!text-navy">
              Start Partnership
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
