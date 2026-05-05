"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Button from "@/components/ui/Button";

function Star({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full bg-white"
      style={{
        width: Math.random() * 3 + 1 + "px",
        height: Math.random() * 3 + 1 + "px",
        animation: `twinkle ${2 + Math.random() * 4}s ease-in-out infinite`,
        animationDelay: `${Math.random() * 5}s`,
        ...style,
      }}
    />
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowCursor(false), 1500);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="inline-flex items-center">
      <span
        style={{
          color: "transparent",
          WebkitTextStroke: "2px white",
          fontSize: "inherit",
          fontWeight: "inherit",
          letterSpacing: "inherit",
        }}
      >
        {displayed}
      </span>
      {showCursor && (
        <span
          className="ml-1 inline-block w-[3px] h-[0.8em] bg-white align-middle"
          style={{ animation: "blink 0.7s step-end infinite" }}
        />
      )}
    </span>
  );
}

export default function HeroSection() {
  const stars = useRef(
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      style: {
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
      },
    }))
  ).current;

  return (
    <section className="relative min-h-dvh flex items-center justify-center overflow-hidden bg-black">
      {/* Space background */}
      <div className="absolute inset-0 space-bg" />

      {/* Stars */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <Star key={star.id} style={star.style} />
        ))}
      </div>

      {/* Moving nebula glow */}
      <motion.div
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-white/[0.02] blur-[150px]"
      />
      <motion.div
        animate={{ x: [0, -40, 20, 0], y: [0, 30, -10, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 right-1/4 h-80 w-80 rounded-full bg-white/[0.015] blur-[120px]"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-8">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/60 tracking-widest uppercase">
            Premium Streetwear
          </span>
        </div>

        <h1 className="font-heading text-7xl sm:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-8">
          <TypewriterText text="MIROH" />
        </h1>

        <p className="text-lg sm:text-xl text-white/40 max-w-xl mx-auto mb-10 font-light">
          Curated streetwear and accessories for the modern era.
          Bold designs, premium quality, unmatched comfort.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/products">
            <Button size="lg" className="glow">
              Shop Now
            </Button>
          </Link>
          <Link href="/#contact">
            <Button size="lg" variant="secondary">
              Get In Touch
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 rounded-full bg-white/40"
          />
        </div>
      </motion.div>
    </section>
  );
}
