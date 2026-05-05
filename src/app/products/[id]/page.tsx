"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Minus, Plus, ShoppingCart, Package } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatPrice, getSessionId } from "@/lib/utils";
import type { Product } from "@/types";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import GradientText from "@/components/ui/GradientText";
import GlassCard from "@/components/ui/GlassCard";
import Skeleton from "@/components/ui/Skeleton";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data }) => {
        if (data) setProduct(data);
        setLoading(false);
      });
  }, [id]);

  async function addToCart() {
    if (!product) return;
    setAdding(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, quantity, sessionId: getSessionId() }),
      });
      if (res.ok) {
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
      }
    } finally {
      setAdding(false);
    }
  }

  if (loading) {
    return (
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="aspect-square" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-1/2" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-white/50">Product not found.</p>
        <Button variant="secondary" onClick={() => router.push("/products")} className="mt-4">
          Back to Products
        </Button>
      </section>
    );
  }

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <GlassCard className="overflow-hidden p-0">
            <div className="relative aspect-square bg-surface-raised">
              {!imgError ? (
                <Image
                  src={product.image_url || "/products/placeholder.svg"}
                  alt={product.name}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface-raised">
                  <Package className="h-16 w-16 text-white/20" />
                  <span className="text-sm text-white/30">{product.name}</span>
                </div>
              )}
            </div>
          </GlassCard>

          {/* Info */}
          <div>
            <Badge className="mb-3">{product.category}</Badge>
            <GradientText as="h1" className="text-3xl sm:text-4xl font-heading font-bold">
              {product.name}
            </GradientText>
            <p className="mt-2 text-2xl font-heading font-bold">
              {formatPrice(product.price)}
            </p>
            <p className="mt-4 text-white/60 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm text-white/50">Quantity</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg glass text-white/70 hover:text-white transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg glass text-white/70 hover:text-white transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-6">
              <Button
                size="lg"
                onClick={addToCart}
                isLoading={adding}
                className="w-full sm:w-auto"
              >
                <ShoppingCart className="h-5 w-5" />
                {added ? "Added!" : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
