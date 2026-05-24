"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Building2, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/engineering-infrastructure", label: "Engineering & Solar" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/clients", label: "Clients" },
  { href: "/quality", label: "Quality & Sourcing" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/contact", label: "Contact" },
];

const visibleLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/engineering-infrastructure", label: "Engineering & Solar" },
];

const companyLinks = [
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/clients", label: "Clients" },
  { href: "/quality", label: "Quality & Sourcing" },
  { href: "/capabilities", label: "Capabilities" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-md backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-white">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <span className={`text-xl font-bold transition-colors ${
                scrolled ? "text-navy" : "text-white"
              }`}>
                S<span className="text-gold">S</span>contract
              </span>
              <p className={`text-[10px] leading-tight tracking-wider transition-colors ${
                scrolled ? "text-gray-500" : "text-white/80"
              }`}>
                GOVERNMENT PROCUREMENT
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  pathname === link.href
                    ? scrolled
                      ? "bg-navy/10 text-navy"
                      : "bg-white/20 text-white"
                    : scrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-navy"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Company Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 focus:outline-none cursor-pointer ${
                  companyLinks.some((link) => pathname === link.href)
                    ? scrolled
                      ? "bg-navy/10 text-navy"
                      : "bg-white/20 text-white"
                    : scrolled
                    ? "text-gray-600 hover:bg-gray-100 hover:text-navy"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                Company
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180 text-gold" : ""}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-2 w-56 rounded-xl border border-gray-100 bg-white p-2 shadow-xl ring-1 ring-black/5"
                  >
                    {companyLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-150 ${
                          pathname === link.href
                            ? "bg-navy/10 text-navy"
                            : "text-gray-600 hover:bg-gray-50 hover:text-navy"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                pathname === "/contact"
                  ? scrolled
                    ? "bg-navy/10 text-navy"
                    : "bg-white/20 text-white"
                  : scrolled
                  ? "text-gray-600 hover:bg-gray-100 hover:text-navy"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              Contact
            </Link>

            <Link
              href="/contact"
              className={`ml-3 rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
                scrolled
                  ? "bg-navy text-white hover:bg-navy-light"
                  : "bg-white text-navy hover:bg-white/90"
              }`}
            >
              Get a Quote
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`rounded-lg p-2 transition lg:hidden ${
              scrolled ? "text-navy" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 1, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t bg-white shadow-lg"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${
                    pathname === link.href
                      ? "bg-navy/10 text-navy"
                      : "text-gray-600 hover:bg-gray-50 hover:text-navy"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
