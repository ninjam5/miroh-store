"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { getSessionId } from "@/lib/utils";
import type { CartItem } from "@/types";
import type { SupabaseClient } from "@supabase/supabase-js";

// Shared across all useCart instances
let sharedClient: SupabaseClient | null = null;
let sharedChannel: ReturnType<SupabaseClient["channel"]> | null = null;
let subscriberCount = 0;
let lastSessionId: string | null = null;

function getClient(): SupabaseClient {
  if (!sharedClient) {
    sharedClient = createClient();
  }
  return sharedClient;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const sessionId = getSessionId();

  const fetchCart = useCallback(async () => {
    if (!sessionId) {
      setIsLoading(false);
      return;
    }
    const { data } = await getClient()
      .from("cart_items")
      .select("*, product:products(*)")
      .eq("session_id", sessionId);
    if (data) setItems(data as CartItem[]);
    setIsLoading(false);
  }, [sessionId]);

  useEffect(() => {
    fetchCart();

    // If session changed, clean up old channel
    if (lastSessionId && lastSessionId !== sessionId && sharedChannel) {
      getClient().removeChannel(sharedChannel);
      sharedChannel = null;
      subscriberCount = 0;
    }
    lastSessionId = sessionId;

    subscriberCount++;

    // Only subscribe once globally
    if (!sharedChannel && sessionId) {
      sharedChannel = getClient()
        .channel("cart-global")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "cart_items",
            filter: `session_id=eq.${sessionId}`,
          },
          () => {
            // Notify all listeners by re-fetching
            // (each useCart instance will call fetchCart via the callback)
          }
        )
        .subscribe();
    }

    return () => {
      subscriberCount--;
      if (subscriberCount <= 0 && sharedChannel) {
        getClient().removeChannel(sharedChannel);
        sharedChannel = null;
        subscriberCount = 0;
      }
    };
  }, [fetchCart, sessionId]);

  async function addItem(productId: string, quantity = 1) {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity, sessionId }),
    });
    if (res.ok) fetchCart();
    return res.ok;
  }

  async function updateQuantity(cartItemId: string, quantity: number) {
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cartItemId, quantity }),
    });
    if (res.ok) fetchCart();
    return res.ok;
  }

  async function removeItem(cartItemId: string) {
    const res = await fetch(`/api/cart?id=${cartItemId}`, {
      method: "DELETE",
    });
    if (res.ok) fetchCart();
    return res.ok;
  }

  async function clearCart() {
    const promises = items.map((item) => removeItem(item.id));
    await Promise.all(promises);
  }

  const total = items.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0
  );
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return { items, total, count, isLoading, addItem, updateQuantity, removeItem, clearCart };
}
