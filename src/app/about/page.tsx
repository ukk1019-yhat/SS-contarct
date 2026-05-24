"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Award,
  Building2,
  FileCheck,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import StatsSection from "@/components/StatsSection";

const milestones = [
  { year: "2015", title: "Company Founded", desc: "SScontract established with a vision to serve government procurement needs." },
  { year: "2017", title: "GeM Registration", desc: "Registered on Government e-Marketplace (GeM) portal." },
  { year: "2019", title: "Pan-India Expansion", desc: "Expanded operations to cover 25+ cities across India." },
  { year: "2021", title: "1000+ Tenders", desc: "Successfully completed 1000+ government tenders." },
  { year: "2023", title: "ISO 9001:2015", desc: "Achieved ISO certification for quality management systems." },
  { year: "2025", title: "500+ Clients", desc: "Trusted by 500+ government entities nationwide." },
];

const values = [
  { icon: ShieldCheck, title: "Integrity", desc: "Uncompromising ethical standards in all dealings." },
  { icon: Award, title: "Excellence", desc: "Commitment to quality in every product and service." },
  { icon: Clock, title: "Reliability", desc: "On-time delivery every single time." },
  { icon: Users, title: "Partnership", desc: "Building long-term relationships with clients." },
];

export default function AboutPage() {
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
              About Us
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              Your Trusted Government Procurement Partner
            </h1>
            <p className="mt-4 text-lg text-white/70">
              With over a decade of experience, SScontract delivers end-to-end
              office and IT supply solutions to government entities across
              India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 1, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                title="Company Overview"
                subtitle="Who We Are"
                center={false}
              />
              <p className="text-base leading-relaxed text-gray-600">
                SScontract is a leading government procurement and supply chain
                solutions provider, specializing in office equipment, IT
                hardware, stationery, and essential supplies for government
                departments, PSUs, and public sector institutions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-gray-600">
                Registered on the Government e-Marketplace (GeM) and compliant
                with DGS&amp;D guidelines, we ensure every procurement meets the
                highest standards of quality, transparency, and value.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-gray-100 bg-gray-light p-4">
                  <p className="text-2xl font-bold text-navy">GST</p>
                  <p className="mt-1 text-xs text-gray-500">
                    37AFXS2901J1ZF
                  </p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-gray-light p-4">
                  <p className="text-2xl font-bold text-navy">GeM</p>
                  <p className="mt-1 text-xs text-gray-500">Registered Seller</p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-gray-light p-4">
                  <p className="text-2xl font-bold text-navy">ISO</p>
                  <p className="mt-1 text-xs text-gray-500">9001:2015 Certified</p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-gray-light p-4">
                  <p className="text-2xl font-bold text-navy">UDYAM</p>
                  <p className="mt-1 text-xs text-gray-500">MSME Registered</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 1, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-gradient-to-br from-navy to-navy-light p-8 text-white"
            >
              <Building2 className="mb-4 h-12 w-12 text-gold" />
              <h3 className="text-2xl font-bold">Our Commitment</h3>
              <p className="mt-3 leading-relaxed text-white/80">
                We believe in strengthening governance through reliable supply
                chains. Every product we deliver supports the critical functions
                of government operations across the nation.
              </p>
              <div className="mt-6 space-y-3">
                {["100% Quality Assurance", "Transparent Pricing", "Pan-India Delivery", "Dedicated Account Management"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-white/80">
                      <FileCheck className="h-4 w-4 text-gold" />
                      {item}
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="gradient-section section-padding">
        <div className="container-wide">
          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 1, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <Target className="mb-4 h-10 w-10 text-navy" />
              <h3 className="text-xl font-bold text-navy">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-gray-600">
                To provide government entities with seamless access to
                high-quality office and IT supplies through transparent,
                efficient, and compliant procurement processes.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 1, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <Eye className="mb-4 h-10 w-10 text-navy" />
              <h3 className="text-xl font-bold text-navy">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-gray-600">
                To be India&apos;s most trusted government procurement partner,
                setting benchmarks in quality, reliability, and service
                excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader
            title="Our Core Values"
            subtitle="What Drives Us"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-navy/5 text-navy">
                  <v.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-navy">{v.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Timeline */}
      <section className="section-padding gradient-section">
        <div className="container-wide">
          <SectionHeader
            title="Our Journey"
            subtitle="Milestones"
          />
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-navy/10" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 1, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex gap-6 pl-16"
                >
                  <div className="absolute left-3.5 top-1 h-5 w-5 rounded-full border-2 border-navy bg-white" />
                  <div>
                    <span className="inline-block rounded-full bg-navy/5 px-3 py-1 text-xs font-bold text-navy">
                      {m.year}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-navy">
                      {m.title}
                    </h3>
                    <p className="text-sm text-gray-600">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
