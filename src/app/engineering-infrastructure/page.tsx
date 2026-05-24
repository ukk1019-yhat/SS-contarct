"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  HardHat,
  Briefcase,
  Building2,
  Hammer,
  Sun,
  Home,
  Building,
  Sprout,
  Zap,
  Clock,
  Award,
  Users,
  CheckCircle2,
  Leaf,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Wrench,
  Construction
} from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import InquiryForm from "@/components/InquiryForm";

// 9 Service Cards configuration
const services = [
  {
    id: "civil-works",
    icon: HardHat,
    title: "Civil Contract Works",
    badge: "Contracting",
    description: "End-to-end heavy earthworks, structural concrete casting, standard drainage systems, foundation setting, and reinforcement execution.",
    highlights: ["Excavation & Shoring", "Foundation Concrete Work", "Structural Reinforcement"],
    iconColor: "text-amber-500 bg-amber-500/10",
  },
  {
    id: "government-tenders",
    icon: Briefcase,
    title: "Government Tender Projects",
    badge: "Compliance",
    description: "Professional bid execution and project delivery for state, local, and central government department tenders with meticulous auditing standards.",
    highlights: ["GeM Registered Vendor", "Strict Compliance Auditing", "Robust Documentation"],
    iconColor: "text-blue-500 bg-blue-500/10",
  },
  {
    id: "building-construction",
    icon: Building2,
    title: "Building Construction",
    badge: "Engineering",
    description: "High-integrity structural shell construction, interior layout building, and turn-key masonry for government offices and commercial properties.",
    highlights: ["Office Blocks & Plazas", "Reinforced Masonry Shells", "Custom Fit-Out Layouts"],
    iconColor: "text-amber-500 bg-amber-500/10",
  },
  {
    id: "road-infra",
    icon: Construction,
    title: "Road & Infrastructure",
    badge: "Development",
    description: "Comprehensive asphalt paving, concrete highway development, arterial road network systems, structural retaining walls, and utility canal ducts.",
    highlights: ["Bituminous & Concrete Paving", "Storm Water Drains", "Utility Crossing Laying"],
    iconColor: "text-amber-500 bg-amber-500/10",
  },
  {
    id: "solar-projects",
    icon: Sun,
    title: "Solar Projects (EPC)",
    badge: "Green Energy",
    description: "Utility-scale Engineering, Procurement, and Construction (EPC) services for custom grid-connected and hybrid solar plants.",
    highlights: ["Mega-Watt Scale Layouts", "Grid-Tie Systems Setup", "Yield & Shading Audits"],
    iconColor: "text-orange-500 bg-orange-500/10",
  },
  {
    id: "solar-houses",
    icon: Home,
    title: "Solar Installation for Houses",
    badge: "Residential Solar",
    description: "Premium, custom residential rooftop solar array deployment tailored for villas and private houses with smart net-metering support.",
    highlights: ["Net-Metering Synchronization", "High-Efficiency Monocrystalline Panels", "Zero-Maintenance Lithium Backups"],
    iconColor: "text-orange-500 bg-orange-500/10",
  },
  {
    id: "solar-apartments",
    icon: Building,
    title: "Solar Installation for Apartments",
    badge: "Commercial Solar",
    description: "Optimized collective rooftop solar setups for residential complexes, reducing shared common electricity costs and utility grid dependency.",
    highlights: ["Common Area Load Offsets", "Shared Metering Automation", "Maximum Roof Area Utilization"],
    iconColor: "text-orange-500 bg-orange-500/10",
  },
  {
    id: "solar-farms",
    icon: Sprout,
    title: "Solar Installation for Farms",
    badge: "Agriculture Solar",
    description: "Solar-powered agricultural water pump systems, solar-drip setups, and off-grid micro-grids providing reliable farm electricity.",
    highlights: ["DC & AC Solar Pump Setups", "Off-Grid Battery Storage", "Rugged Field Enclosures"],
    iconColor: "text-orange-500 bg-orange-500/10",
  },
  {
    id: "industrial-electrical",
    icon: Zap,
    title: "Industrial & Electrical Works",
    badge: "Power Solutions",
    description: "Substation installations, wiring networks, industrial panels, high-tension distribution lines, and compliance-perfect earthing grids.",
    highlights: ["HT/LT Panel Installations", "Transformer & Breaker Setups", "Advanced Earthing & Shielding"],
    iconColor: "text-amber-500 bg-amber-500/10",
  },
];

// Highlight Banner 5 Pillars configuration
const pillars = [
  {
    icon: Clock,
    title: "Project Execution Timeline",
    description: "Strict adherence to milestones through detailed PERT/CPM chart tracking and robust supply-chain sync to prevent construction lag.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Rigorous onsite material standard audits, third-party lab concrete cubes compression tests, and tier-1 brand solar module usage.",
  },
  {
    icon: Users,
    title: "Experienced Workforce",
    description: "Dedicated crew led by licensed structural engineers, solar design experts, safety-certified electricians, and responsive field managers.",
  },
  {
    icon: CheckCircle2,
    title: "Government Compliance",
    description: "Complete compliance with PWD codes, CPWD manual norms, National Building Code (NBC), safety guidelines, and direct GeM operations.",
  },
  {
    icon: Leaf,
    title: "Sustainable Energy Focus",
    description: "Carbon footprint reduction with high-efficiency tier-1 monocrystalline panels, optimized inverters, and sustainable sourcing paths.",
  },
];

export default function EngineeringInfrastructurePage() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleInquiryScroll = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const formElement = document.getElementById("inquiry-section");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative flex min-h-[60vh] items-center overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-[#0d3b7d] to-navy" />
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        
        {/* Abstract design blobs mimicking solar and building shapes */}
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />

        <div className="container-wide relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400 backdrop-blur-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Corporate Contracting &amp; Solar Solutions
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
            >
              Engineering &amp;
              <br />
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent drop-shadow-sm">
                Infrastructure Solutions
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80"
            >
              We undertake civil contracts, government works, infrastructure development, and solar energy projects with reliable execution and quality assurance.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#services-section"
                className="btn-primary !bg-amber-500 !text-navy hover:!bg-amber-400 hover:shadow-amber-500/20 active:scale-[0.98] border border-amber-500/50"
              >
                Explore Services
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#inquiry-section"
                className="btn-outline-light hover:!bg-white/10"
              >
                Request Consultation
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Service Cards Grid */}
      <section id="services-section" className="section-padding gradient-section">
        <div className="container-wide">
          <SectionHeader
            title="Comprehensive Engineering Offerings"
            subtitle="Core Services"
          />
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const IconComp = service.icon;
              const isSolar = service.id.startsWith("solar");
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-gray-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-amber-400/40 hover:shadow-xl hover:shadow-navy/5"
                >
                  {/* Absolute top glowing bar on hover */}
                  <div className={`absolute top-0 left-0 right-0 h-[3px] transition-all duration-300 ${isSolar ? 'bg-amber-400 scale-x-0 group-hover:scale-x-100' : 'bg-navy-light scale-x-0 group-hover:scale-x-100'}`} />

                  <div>
                    {/* Header: Icon & Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${service.iconColor}`}>
                        <IconComp className="h-6 w-6" />
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${isSolar ? 'text-amber-700 bg-amber-50' : 'text-blue-700 bg-blue-50'}`}>
                        {service.badge}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-xl font-bold text-navy group-hover:text-navy-light transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Highlights bullets */}
                    <ul className="mt-4 space-y-2 border-t border-gray-50 pt-4">
                      {service.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2 text-xs text-gray-500">
                          <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer button inside card */}
                  <div className="mt-6 pt-4">
                    <button
                      onClick={() => handleInquiryScroll(service.title)}
                      className="group/btn flex items-center gap-1.5 text-xs font-bold text-navy-light hover:text-amber-600 transition-colors"
                    >
                      Inquire Details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Highlight Banner: Complete End-to-End Contracting & Solar Solutions */}
      <section className="relative overflow-hidden py-24 bg-navy">
        {/* Subtle orange-amber glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-[#0c2f66] to-[#0a2040]" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-amber-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-400/20 to-transparent" />
        
        <div className="container-wide relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-400 backdrop-blur-sm"
            >
              Why Partner with Us
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-3xl font-bold text-white sm:text-4xl"
            >
              Complete End-to-End Contracting &amp; Solar Solutions
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "80px" }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="h-1 bg-amber-400 mx-auto mt-4 rounded-full"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {pillars.map((pillar, i) => {
              const PillarIcon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative rounded-2xl bg-white/5 border border-white/10 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-amber-400/40 hover:-translate-y-1"
                >
                  {/* Decorative glowing background behind icon */}
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 text-navy shadow-lg transition-transform duration-300 group-hover:rotate-6">
                    <PillarIcon className="h-7 w-7" />
                  </div>
                  
                  <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                    {pillar.title}
                  </h3>
                  
                  <p className="mt-3 text-xs leading-relaxed text-white/70">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Inquiry Form Section */}
      <section id="inquiry-section" className="section-padding bg-gray-light">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy">Submit a Project Inquiry</h2>
              <p className="mt-2 text-sm text-gray-500">
                Interested in civil execution, tenders, or rooftop/utility solar panels? Let us know. Our estimating and engineering team will reach out.
              </p>
            </div>
            
            <div className="rounded-3xl bg-white p-8 shadow-md border border-gray-100/50">
              <h3 className="mb-6 text-lg font-bold text-navy border-b border-gray-100 pb-3 flex items-center gap-2">
                <Wrench className="h-5 w-5 text-amber-500" />
                <span>
                  {selectedService 
                    ? `Requesting: ${selectedService}`
                    : "SScontract Engineering Project Brief"
                  }
                </span>
                {selectedService && (
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="ml-auto text-xs text-red-500 font-semibold hover:underline"
                  >
                    Clear Selection
                  </button>
                )}
              </h3>
              
              <InquiryForm productName={selectedService || "Engineering & Infrastructure Services"} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
