"use client";

import { useState } from "react";
import { PROBLEM_TYPES } from "@/lib/types";

export function LeadForm({
  contractorSlug,
  contractorName,
  defaultCity,
  defaultState,
  defaultZip,
}: {
  contractorSlug: string;
  contractorName: string;
  defaultCity: string;
  defaultState: string;
  defaultZip: string;
}) {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        contractorSlug,
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        address: form.get("address"),
        city: form.get("city"),
        state: form.get("state"),
        zip: form.get("zip"),
        problemType: form.get("problemType"),
        details: form.get("details"),
      }),
    });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setMessage(data.error || "Could not submit the inspection request.");
      return;
    }
    setStatus("done");
    setMessage(`Request received. ${contractorName} can follow up using the contact details you provided.`);
  }

  if (status === "done") {
    return (
      <div className="self-start rounded-xl border border-copper/30 bg-white p-5">
        <h2 className="font-serif text-2xl text-slate">Inspection request sent</h2>
        <p className="mt-2 text-sm text-muted">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="self-start rounded-xl border border-line bg-white p-5 shadow-sm">
      <h2 className="font-serif text-2xl text-slate">Request Free Inspection</h2>
      <p className="mt-1 text-sm text-muted">
        Sent only to this contractor listing. LevelLine Pros does not sell leads to brokers.
      </p>
      <div className="mt-4 grid gap-3">
        <label className="text-sm">
          Full name
          <input name="name" required placeholder="Full name" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>
        <label className="text-sm">
          Email
          <input name="email" type="email" required placeholder="Email" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>
        <label className="text-sm">
          Phone
          <input name="phone" required placeholder="Phone" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>
        <label className="text-sm">
          Street address
          <input name="address" placeholder="Street address" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>
        <div className="grid grid-cols-3 gap-2">
          <label className="text-sm">
            City
            <input name="city" defaultValue={defaultCity} placeholder="City" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
          </label>
          <label className="text-sm">
            State
            <input name="state" defaultValue={defaultState} placeholder="State" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
          </label>
          <label className="text-sm">
            ZIP
            <input name="zip" defaultValue={defaultZip} placeholder="ZIP" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
          </label>
        </div>
        <label className="text-sm">
          Problem type
          <select name="problemType" required className="mt-1 w-full rounded-md border border-line px-3 py-2" defaultValue="">
            <option value="" disabled>
              Problem type
            </option>
            {PROBLEM_TYPES.map((problem) => (
              <option key={problem} value={problem}>
                {problem}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Details
          <textarea name="details" rows={4} placeholder="Describe cracks, moisture, or floor slope" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>
        <button
          disabled={status === "saving"}
          className="rounded-md bg-copper px-4 py-2 font-medium text-white hover:bg-copper-dark disabled:opacity-60"
        >
          {status === "saving" ? "Sending…" : "Request Free Inspection"}
        </button>
        {status === "error" ? <p className="text-sm text-red-700">{message}</p> : null}
      </div>
    </form>
  );
}
