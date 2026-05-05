import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

interface CartSummaryProps {
  total: number;
  count: number;
}

export default function CartSummary({ total, count }: CartSummaryProps) {
  return (
    <GlassCard className="sticky top-24">
      <h2 className="font-heading font-semibold text-lg mb-4">Order Summary</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-white/60">
          <span>Items ({count})</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between text-white/60">
          <span>Shipping</span>
          <span className="text-green-400">Free</span>
        </div>
        <div className="border-t border-white/10 pt-3 flex justify-between font-heading font-bold">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>
      </div>

      <Link href="/checkout" className="block mt-6">
        <Button className="w-full">Proceed to Checkout</Button>
      </Link>
    </GlassCard>
  );
}
