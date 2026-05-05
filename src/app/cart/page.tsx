"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import GradientText from "@/components/ui/GradientText";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";

export default function CartPage() {
  const { items, total, count, isLoading, updateQuantity, removeItem } = useCart();

  if (isLoading) {
    return (
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-28" />
              ))}
            </div>
            <Skeleton className="h-64" />
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center py-16">
          <ShoppingBag className="h-16 w-16 mx-auto text-white/20 mb-4" />
          <GradientText as="h1" className="text-3xl font-heading font-bold">
            Your Cart is Empty
          </GradientText>
          <p className="mt-2 text-white/50">
            Looks like you haven&apos;t added anything yet.
          </p>
          <Link href="/products" className="inline-block mt-6">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <GradientText as="h1" className="text-3xl sm:text-4xl font-heading font-bold mb-8">
          Shopping Cart
        </GradientText>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>
          <CartSummary total={total} count={count} />
        </div>
      </div>
    </section>
  );
}
