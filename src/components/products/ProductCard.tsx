"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Package } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types";
import { formatPrice, getSessionId } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  async function addToCart() {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, sessionId: getSessionId() }),
      });
      if (!res.ok) throw new Error("Failed to add");
    } catch {
      // silent fail
    }
  }

  const imageSrc = product.image_url || "/products/placeholder.svg";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group glass overflow-hidden"
    >
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-raised">
          {!imgError ? (
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface-raised">
              <Package className="h-10 w-10 text-white/20" />
              <span className="text-xs text-white/30">{product.name}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-surface/60 via-transparent to-transparent" />
        </div>
      </Link>

      <div className="p-4">
        <Badge className="mb-2">{product.category}</Badge>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-heading font-semibold text-white group-hover:text-brand-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-sm text-white/50 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-heading font-bold text-lg">
            {formatPrice(product.price)}
          </span>
          <Button size="sm" variant="secondary" onClick={addToCart}>
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
