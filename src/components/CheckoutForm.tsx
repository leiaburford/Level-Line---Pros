"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function CheckoutForm({ defaultTier = "featured" }: { defaultTier?: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        contractorSlug: form.get("contractorSlug"),
        contactEmail: form.get("contactEmail"),
        tier: form.get("tier"),
      }),
    });
    const data = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !data.url) {
      setStatus("error");
      setMessage(data.error || "Checkout could not start.");
      return;
    }
    if (data.url.startsWith("http")) {
      window.location.assign(data.url);
      return;
    }
    router.push(data.url);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-white p-5 shadow-sm">
      <h2 className="font-serif text-2xl text-slate">Upgrade a listing</h2>
      <p className="mt-1 text-sm text-muted">
        Use a listing slug such as <code>rs-foundations-fort-worth</code> to try the flow. If Stripe keys
        are not configured, checkout continues in preview mode.
      </p>
      <div className="mt-4 grid gap-3">
        <input
          name="contractorSlug"
          required
          placeholder="Contractor slug"
          className="rounded-md border border-line px-3 py-2"
        />
        <input
          name="contactEmail"
          type="email"
          required
          placeholder="Billing email"
          className="rounded-md border border-line px-3 py-2"
        />
        <select name="tier" defaultValue={defaultTier} className="rounded-md border border-line px-3 py-2">
          <option value="featured">Featured Contractor — $149/mo</option>
          <option value="exclusive">Exclusive City Sponsor — $349/mo</option>
        </select>
        <button
          disabled={status === "saving"}
          className="rounded-md bg-copper px-4 py-2 font-medium text-white hover:bg-copper-dark disabled:opacity-60"
        >
          {status === "saving" ? "Starting checkout…" : "Continue to checkout"}
        </button>
        {status === "error" ? <p className="text-sm text-red-700">{message}</p> : null}
      </div>
    </form>
  );
}
