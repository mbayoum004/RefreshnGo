"use client";

import { useState } from "react";

export default function BuyBox({
  max,
  item = "brush",
  label = "Order now",
}: {
  max: number;
  item?: "brush" | "cloth";
  label?: string;
}) {
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item, quantity: qty }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout is unavailable right now.");
      window.location.assign(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout is unavailable right now.");
      setBusy(false);
    }
  }

  return (
    <div className="buy">
      <div className="buy-row">
        <div className="qty" role="group" aria-label="Quantity">
          <button type="button" aria-label="One fewer" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>
            −
          </button>
          <output aria-live="polite">{qty}</output>
          <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(max, q + 1))} disabled={qty >= max}>
            +
          </button>
        </div>
        <button type="button" className="btn" onClick={checkout} aria-busy={busy} disabled={busy}>
          {busy ? "Opening secure checkout…" : label}
        </button>
      </div>
      {error && (
        <p className="buy-error" role="alert">
          {error}
        </p>
      )}
      <p className="secure">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
        Secure checkout with Stripe. Apple Pay and Google Pay where available.
      </p>
    </div>
  );
}
