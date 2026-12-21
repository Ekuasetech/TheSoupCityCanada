"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/services/biqbaq.types";
import { ProductCard } from "./ProductCard";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProductGrid({ products, headingLevel = "h3" }: { products: Product[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((product, i) => (
          <motion.li
            key={product.id}
            layout
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
            transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.08 }}
          >
            <ProductCard product={product} headingLevel={headingLevel} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
