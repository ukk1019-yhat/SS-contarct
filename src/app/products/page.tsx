"use client";

import { motion } from "framer-motion";
import {
  Laptop,
  Monitor,
  Printer,
  Mouse,
  Package as PackageIcon,
  FileText,
  Pen,
  Paperclip,
  Briefcase,
  Droplets,
  BookOpen,
  ArrowRight,
  Search,
  HardHat,
  Sun,
} from "lucide-react";
import { useState } from "react";
import InquiryForm from "@/components/InquiryForm";



interface ProductCategory {
  id: string;
  icon: typeof Laptop;
  name: string;
  description: string;
  items: { name: string; specs: string }[];
}

const productCategories: ProductCategory[] = [
  {
    id: "laptops",
    icon: Laptop,
    name: "Laptops",
    description: "Business and government-grade laptops from leading brands.",
    items: [
      { name: "Business Laptops", specs: "Intel i5/i7, 8GB-32GB RAM, SSD" },
      { name: "Notebooks", specs: "Lightweight, portable, long battery" },
      { name: "Workstations", specs: "High-performance, certified for govt use" },
    ],
  },
  {
    id: "desktops",
    icon: Monitor,
    name: "Desktops",
    description: "Pre-configured and custom desktop solutions for offices.",
    items: [
      { name: "Office Desktops", specs: "Intel/AMD, 8GB+ RAM, SSD+HDD" },
      { name: "All-in-One PCs", specs: "Space-saving, integrated design" },
      { name: "Thin Clients", specs: "Centralized management ready" },
    ],
  },
  {
    id: "printers",
    icon: Printer,
    name: "Printers",
    description: "Laser, inkjet, and multifunction printers for every need.",
    items: [
      { name: "Laser Printers", specs: "High-speed, low TCO" },
      { name: "Inkjet Printers", specs: "Color printing, photo quality" },
      { name: "Multifunction", specs: "Print, scan, copy, fax" },
    ],
  },
  {
    id: "mouse-keyboards",
    icon: Mouse,
    name: "Mouse & Keyboards",
    description: "Wired and wireless input devices for office use.",
    items: [
      { name: "Wired Combo", specs: "USB, ergonomic design" },
      { name: "Wireless Combo", specs: "Bluetooth/2.4GHz, long battery" },
      { name: "Specialized", specs: "POS, barcode, medical grade" },
    ],
  },
  {
    id: "cartridges",
    icon: PackageIcon,
    name: "Cartridges",
    description: "Original and high-quality compatible cartridges.",
    items: [
      { name: "Original Toner", specs: "OEM guaranteed quality" },
      { name: "Compatible Toner", specs: "Cost-effective, high yield" },
      { name: "Ink Cartridges", specs: "All major brands supported" },
    ],
  },
  {
    id: "papers",
    icon: FileText,
    name: "Papers",
    description: "Premium quality paper for all official documentation.",
    items: [
      { name: "A4 Sheets", specs: "75-80 GSM, bright white" },
      { name: "Legal Paper", specs: "8.5x14, government standard" },
      { name: "Bond Paper", specs: "Watermarked, security grade" },
    ],
  },
  {
    id: "pens-stationery",
    icon: Pen,
    name: "Pens & Stationery",
    description: "Executive and office-grade writing instruments.",
    items: [
      { name: "Ball Pens", specs: "Smooth writing, long refill" },
      { name: "Gel Pens", specs: "Premium feel, vibrant ink" },
      { name: "Office Kits", specs: "Complete desk stationery set" },
    ],
  },
  {
    id: "staplers",
    icon: Paperclip,
    name: "Staplers",
    description: "Heavy-duty and desktop staplers for office use.",
    items: [
      { name: "Desktop Staplers", specs: "Standard, half-strip" },
      { name: "Heavy Duty", specs: "100+ sheet capacity" },
      { name: "Electric Staplers", specs: "High-volume, automatic" },
    ],
  },
  {
    id: "office-essentials",
    icon: Briefcase,
    name: "Office Essentials",
    description: "Complete range of daily office supplies.",
    items: [
      { name: "Files & Folders", specs: "Lever arch, ring binders" },
      { name: "Desk Organizers", specs: "Premium, space-efficient" },
      { name: "Whiteboard", specs: "Magnetic, mobile stands" },
    ],
  },
  {
    id: "water-tanks",
    icon: Droplets,
    name: "Water Tanks",
    description: "Pure water storage solutions for offices.",
    items: [
      { name: "Storage Tanks", specs: "Food-grade, 20-100L" },
      { name: "Water Dispensers", specs: "Hot/cold/room temp" },
      { name: "Purification Systems", specs: "RO+UV, commercial grade" },
    ],
  },
  {
    id: "books",
    icon: BookOpen,
    name: "Books",
    description: "Registers, ledgers, and official record books.",
    items: [
      { name: "Registers", specs: "200-500 pages, bound" },
      { name: "Ledgers", specs: "Account books, columnar" },
      { name: "Log Books", specs: "Visitor, stock, movement" },
    ],
  },
  {
    id: "engineering-solutions",
    icon: HardHat,
    name: "Engineering Solutions",
    description: "Civil contracts, government works, building construction, and road development.",
    items: [
      { name: "Civil Contracting", specs: "Excavations, structural concrete, foundations" },
      { name: "Govt. Tender Projects", specs: "Compliant A-grade execution, municipal & central works" },
      { name: "Infrastructure Development", specs: "Asphalt roads, drains, retaining structures" },
    ],
  },
  {
    id: "solar-solutions",
    icon: Sun,
    name: "Solar Solutions",
    description: "High-efficiency tier-1 solar panel installations for houses, apartments, and farms.",
    items: [
      { name: "Rooftop Solar", specs: "Net-metering, monocrystalline arrays for homes" },
      { name: "Commercial & Apartment Solar", specs: "Common load offset, shared grid sync" },
      { name: "Agricultural Solar", specs: "Solar water pumps, off-grid microgrids" },
    ],
  },
];

export default function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = productCategories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              Our Products
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              Complete Office &amp; IT Supply Solutions
            </h1>
            <p className="mt-4 text-lg text-white/70">
              From laptops to stationery, we deliver everything your
              organization needs — quality assured, compliant, and on time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="-mt-8 relative z-10">
        <div className="container-wide px-4 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-sm shadow-lg transition focus:border-navy-light focus:outline-none focus:ring-2 focus:ring-navy-light/10"
            />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                id={cat.id}
              >
                <div
                  onClick={() => setSelectedProduct(selectedProduct?.id === cat.id ? null : cat)}
                  className={`card-hover cursor-pointer ${
                    selectedProduct?.id === cat.id ? "ring-2 ring-navy" : ""
                  }`}
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-navy/5 text-navy transition group-hover:bg-navy group-hover:text-white">
                    <cat.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-navy">{cat.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">{cat.description}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-navy-light">
                    View Details
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center text-gray-500">
              No products found matching your search.
            </div>
          )}
        </div>
      </section>

      {/* Selected Product Detail */}
      {selectedProduct && (
        <section className="gradient-section section-padding">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-4xl"
            >
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white">
                  <selectedProduct.icon className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-gray-500">{selectedProduct.description}</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {selectedProduct.items.map((item) => (
                  <div key={item.name} className="card">
                    <h4 className="font-bold text-navy">{item.name}</h4>
                    <p className="mt-1 text-sm text-gray-500">{item.specs}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-bold text-navy">
                  Inquire About {selectedProduct.name}
                </h3>
                <InquiryForm productName={selectedProduct.name} />
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </>
  );
}
