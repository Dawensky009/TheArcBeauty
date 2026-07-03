"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useCart, STORAGE_KEY } from "@/components/providers/cart";

/**
 * After a successful Square checkout, the buyer is redirected back with
 * `?checkout=success`. This clears the cart, shows a confirmation toast,
 * and strips the param from the URL (so a refresh doesn't re-trigger it).
 *
 * Note: we also remove the localStorage key directly. This child effect runs
 * before the CartProvider's hydration effect (React fires effects child→parent
 * on mount), so clearing storage here prevents hydration from re-loading the
 * just-purchased cart. Uses window.location (not useSearchParams) to avoid a
 * Suspense boundary.
 */
export function CheckoutSuccess({ message }: { message: string }) {
  const { clear } = useCart();
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("checkout") === "success") {
      handled.current = true;
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
      clear();
      toast.success(message);
      params.delete("checkout");
      const qs = params.toString();
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (qs ? `?${qs}` : ""),
      );
    }
  }, [clear, message]);

  return null;
}
