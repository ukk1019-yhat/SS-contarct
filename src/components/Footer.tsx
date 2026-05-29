import Link from "next/link";
import { Building2, Mail, Phone, MapPin, FileDown, ChevronRight } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/engineering-infrastructure", label: "Engineering & Solar" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/clients", label: "Clients" },
  { href: "/quality", label: "Quality & Sourcing" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/contact", label: "Contact" },
];

const productLinks = [
  { href: "/products#laptops", label: "Laptops" },
  { href: "/products#desktops", label: "Desktops" },
  { href: "/products#printers", label: "Printers" },
  { href: "/products#stationery", label: "Stationery" },
  { href: "/products#essentials", label: "Office Essentials" },
];

export default function Footer() {
  return (
    <footer className="gradient-navy text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                <Building2 className="h-5 w-5 text-gold" />
              </div>
              <div>
                <span className="text-xl font-bold">
                  S<span className="text-gold">S</span>contract
                </span>
                <p className="text-[10px] leading-tight tracking-wider text-white/60">
                  GOVERNMENT PROCUREMENT
                </p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Your trusted partner for end-to-end office and IT supply solutions
              for government entities across India.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="/profile/SScontract_Profile.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white hover:text-navy"
              >
                <FileDown className="h-4 w-4" />
                Download Profile
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
                  >
                    <ChevronRight className="h-3 w-3 text-gold/60 transition group-hover:translate-x-0.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Products
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
                  >
                    <ChevronRight className="h-3 w-3 text-gold/60 transition group-hover:translate-x-0.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  Third Floor, Flat No.T3, Sri Sai Surya Enclave, Madhavadhara Main Road, Madhavadhara, Visakhapatanam-530007, Andhra Pradesh India
                </span>
              </li>
              <li>
                <a
                  href="mailto:sscontractors26@gmail.com"
                  className="flex items-center gap-3 text-sm text-white/70 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  sscontractors26@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+917993123664"
                  className="flex items-center gap-3 text-sm text-white/70 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  +91 79931 23664
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-white/50">
              &copy; {new Date().getFullYear()} SScontract. All rights
              reserved. | GST: 37AFXS2901J1ZF
            </p>
            <div className="flex gap-6 text-xs text-white/50">
              <Link href="/" className="hover:text-white/80">
                Privacy Policy
              </Link>
              <Link href="/" className="hover:text-white/80">
                Terms of Service
              </Link>
              <Link href="/" className="hover:text-white/80">
                Compliance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
