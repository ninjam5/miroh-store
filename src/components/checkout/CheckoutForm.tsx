"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatPrice, getSessionId } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import GradientText from "@/components/ui/GradientText";
import GlassCard from "@/components/ui/GlassCard";

const steps = ["Contact", "Shipping", "Review"];

export default function CheckoutForm() {
  const { items, total, count, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const newErrors: Record<string, string> = {};
    if (step === 0) {
      if (!form.name.trim()) newErrors.name = "Name is required";
      if (!form.email.trim()) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    }
    if (step === 1) {
      if (!form.address.trim()) newErrors.address = "Address is required";
      if (!form.city.trim()) newErrors.city = "City is required";
      if (!form.zip.trim()) newErrors.zip = "ZIP code is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function nextStep() {
    if (validate()) setStep(step + 1);
  }

  async function placeOrder() {
    setLoading(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_order",
          sessionId: getSessionId(),
          total,
          customerName: form.name,
          customerEmail: form.email,
          shippingAddress: `${form.address}, ${form.city} ${form.zip}`,
        }),
      });
      const data = await res.json();
      if (data.id) {
        setOrderId(data.id);
        await clearCart();
      }
    } finally {
      setLoading(false);
    }
  }

  if (orderId) {
    return (
      <GlassCard className="text-center py-12">
        <CheckCircle className="h-16 w-16 mx-auto text-green-400 mb-4" />
        <GradientText as="h2" className="text-2xl font-heading font-bold">
          Order Placed!
        </GradientText>
        <p className="mt-2 text-white/50">
          Order ID: <span className="font-mono text-white/70">{orderId}</span>
        </p>
        <p className="mt-1 text-sm text-white/40">
          We&apos;ll send a confirmation to {form.email}
        </p>
      </GlassCard>
    );
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                i <= step
                  ? "bg-white text-black"
                  : "bg-white/5 text-white/30"
              }`}
            >
              {i + 1}
            </div>
            <span
              className={`text-sm hidden sm:block ${
                i <= step ? "text-white" : "text-white/30"
              }`}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <div
                className={`h-px w-8 ${
                  i < step ? "bg-white" : "bg-white/10"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <GlassCard>
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-heading font-semibold text-lg">Contact Information</h2>
            <Input
              label="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={errors.name}
              placeholder="John Doe"
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
              placeholder="john@example.com"
            />
            <Button onClick={nextStep} className="w-full">
              Continue to Shipping
            </Button>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-heading font-semibold text-lg">Shipping Address</h2>
            <Input
              label="Street Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              error={errors.address}
              placeholder="123 Main St"
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                error={errors.city}
                placeholder="New York"
              />
              <Input
                label="ZIP Code"
                value={form.zip}
                onChange={(e) => setForm({ ...form, zip: e.target.value })}
                error={errors.zip}
                placeholder="10001"
              />
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(0)} className="flex-1">
                Back
              </Button>
              <Button onClick={nextStep} className="flex-1">
                Review Order
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-heading font-semibold text-lg">Review Your Order</h2>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Contact</span>
                <span>{form.name} &middot; {form.email}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Shipping</span>
                <span className="text-right">
                  {form.address}, {form.city} {form.zip}
                </span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between text-white/60">
                <span>Items ({count})</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between font-heading font-bold">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(1)} className="flex-1">
                Back
              </Button>
              <Button
                onClick={placeOrder}
                isLoading={loading}
                className="flex-1"
              >
                Place Order
              </Button>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
