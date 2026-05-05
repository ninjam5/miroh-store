"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import GradientText from "@/components/ui/GradientText";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GlassCard from "@/components/ui/GlassCard";

const contactInfo = [
  { icon: Mail, label: "hello@miroh.store", href: "mailto:hello@miroh.store" },
  { icon: Phone, label: "+1 (555) 123-4567", href: "tel:+15551234567" },
  { icon: MapPin, label: "New York, NY" },
];

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="text-center mb-12">
            <GradientText as="h2" className="text-3xl sm:text-4xl font-heading font-bold">
              Get In Touch
            </GradientText>
            <p className="mt-3 text-white/50">
              Have a question? We&apos;d love to hear from you.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Info */}
          <AnimatedSection direction="left">
            <GlassCard className="h-full">
              <h3 className="text-lg font-heading font-semibold mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, href }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm text-white/70 hover:text-white transition-colors"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="text-sm text-white/70">{label}</span>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-white/40">
                We typically respond within 24 hours during business days.
              </p>
            </GlassCard>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection direction="right">
            <GlassCard className="h-full">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Name" name="name" placeholder="Your name" required />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
                <Textarea
                  label="Message"
                  name="message"
                  placeholder="Tell us what's on your mind..."
                  required
                />
                <Button
                  type="submit"
                  isLoading={status === "loading"}
                  className="w-full"
                >
                  Send Message
                </Button>
                {status === "success" && (
                  <p className="text-sm text-green-400 text-center">
                    Message sent successfully!
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm text-red-400 text-center">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            </GlassCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
