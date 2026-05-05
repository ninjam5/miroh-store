"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import CartSummary from "@/components/cart/CartSummary";
import GradientText from "@/components/ui/GradientText";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";

export default function CheckoutPage() {
  const { items, total, count, isLoading } = useCart();

  if (isLoading) {
    return (
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Skeleton className="h-10 w-48 mb-8" />
          <Skeleton className="h-96" />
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
            Nothing to Checkout
          </GradientText>
          <p className="mt-2 text-white/50">Add some items to your cart first.</p>
          <Link href="/products" className="inline-block mt-6">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <GradientText as="h1" className="text-3xl sm:text-4xl font-heading font-bold mb-8">
          Checkout
        </GradientText>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CheckoutForm />
          </div>
          <CartSummary total={total} count={count} />
        </div>
      </div>
    </section>
  );
}
