"use client";

import { useCallback, useEffect, useState } from "react";
import { getQuoteItems, QUOTE_CART_EVENT, type QuoteItem } from "@/lib/quoteCart";

export function useQuoteCart() {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [error, setError] = useState("");

  const refresh = useCallback(() => {
    try {
      setItems(getQuoteItems());
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "견적함을 불러오지 못했습니다.");
    }
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(refresh);
    window.addEventListener(QUOTE_CART_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener(QUOTE_CART_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [refresh]);

  return { items, error, refresh };
}
