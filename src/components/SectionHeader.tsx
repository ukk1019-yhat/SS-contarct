"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  light = false,
  center = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}
    >
      <div className={`mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${
        light
          ? "bg-white/10 text-gold"
          : "bg-navy/5 text-navy"
      }`}>
        {subtitle || "Our Expertise"}
      </div>
      <h2 className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
        light ? "text-white" : "text-navy"
      }`}>
        {title}
      </h2>
    </motion.div>
  );
}
