"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: form.get("token") }),
    });
    if (response.status === 429) {
      setError("Too many login attempts. Try again later.");
      return;
    }
    if (!response.ok) {
      setError("That token was not accepted.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-white p-5">
      <label className="block text-sm">
        Admin token
        <input name="token" type="password" required className="mt-1 w-full rounded-md border border-line px-3 py-2" />
      </label>
      <button className="mt-4 w-full rounded-md bg-slate px-4 py-2 text-white">Open dashboard</button>
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
    </form>
  );
}
