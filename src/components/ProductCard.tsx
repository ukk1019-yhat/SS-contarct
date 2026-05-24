"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ProductCardProps {
  icon: LucideIcon;
  title: string;
  items: string[];
  index?: number;
}

export default function ProductCard({
  icon: Icon,
  title,
  items,
  index = 0,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card-hover group"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-white transition group-hover:bg-navy-light">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mb-3 text-lg font-bold text-navy">{title}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 text-sm text-gray-600"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-navy-light/60" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
