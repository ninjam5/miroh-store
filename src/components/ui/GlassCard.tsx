"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  hover?: boolean;
  className?: string;
}

export default function GlassCard({ children, hover = false, className }: GlassCardProps) {
  const Component = hover ? motion.div : "div";
  const motionProps = hover
    ? {
        whileHover: { y: -4, transition: { duration: 0.2 } },
      }
    : {};

  return (
    <Component className={cn("glass p-6", className)} {...motionProps}>
      {children}
    </Component>
  );
}
