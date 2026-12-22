"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function SandboxPayButton({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function complete() {
    setSaving(true);
    const response = await fetch("/api/sandbox/complete", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setSaving(false);
      setError(data.error || "Could not complete preview checkout.");
      return;
    }
    router.push(`/for-contractors/success?session=${sessionId}`);
  }

  return (
    <div>
      <button
        onClick={complete}
        disabled={saving}
        className="w-full rounded-md bg-copper px-4 py-2 font-medium text-white hover:bg-copper-dark disabled:opacity-60"
      >
        {saving ? "Activating…" : "Complete preview checkout"}
      </button>
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
    </div>
  );
}
