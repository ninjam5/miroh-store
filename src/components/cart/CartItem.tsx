"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus, X, Package } from "lucide-react";
import type { CartItem as CartItemType } from "@/types";
import { formatPrice } from "@/lib/utils";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const product = item.product;
  const [imgError, setImgError] = useState(false);
  if (!product) return null;

  return (
    <div className="flex gap-4 glass p-4">
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-surface-raised">
        {!imgError ? (
          <Image
            src={product.image_url || "/products/placeholder.svg"}
            alt={product.name}
            fill
            unoptimized
            sizes="80px"
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-surface-raised">
            <Package className="h-6 w-6 text-white/20" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between min-w-0">
        <div>
          <h3 className="font-heading font-semibold text-sm truncate">
            {product.name}
          </h3>
          <p className="text-sm text-white/50">{formatPrice(product.price)}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-8 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-heading font-semibold text-sm">
              {formatPrice(product.price * item.quantity)}
            </span>
            <button
              onClick={() => onRemove(item.id)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              aria-label="Remove item"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
