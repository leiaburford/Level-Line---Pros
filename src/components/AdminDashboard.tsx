"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Contractor, Lead } from "@/lib/types";

export function AdminDashboard({
  contractors,
  leads,
  upgradeRequests,
}: {
  contractors: Contractor[];
  leads: Lead[];
  upgradeRequests: {
    id: string;
    contractor_slug: string;
    contact_email: string;
    tier: string;
    status: string;
    created_at: string;
  }[];
}) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  async function updateFlags(slug: string, field: string, value: boolean) {
    const response = await fetch("/api/admin/contractors", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ slug, [field]: value }),
    });
    if (!response.ok) {
      setMessage("Could not update listing.");
      return;
    }
    router.refresh();
  }

  async function importCsv(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/import", { method: "POST", body: form });
    const data = (await response.json()) as { imported?: number; error?: string };
    setMessage(response.ok ? `Imported ${data.imported} rows.` : data.error || "Import failed.");
    if (response.ok) router.refresh();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl text-slate">Admin dashboard</h1>
          <p className="mt-1 text-sm text-muted">Leads, listings, CSV import, and outreach exports.</p>
        </div>
        <button onClick={logout} className="rounded-md border border-line bg-white px-3 py-2 text-sm">
          Sign out
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href="/api/admin/export?type=leads" className="rounded-md bg-slate px-3 py-2 text-sm !text-white">
          Export leads CSV
        </a>
        <a href="/api/admin/export?type=outreach" className="rounded-md bg-copper px-3 py-2 text-sm !text-white">
          Export outreach list
        </a>
      </div>

      <form onSubmit={importCsv} className="mt-6 rounded-xl border border-line bg-white p-4">
        <p className="font-medium">Import contractors CSV</p>
        <p className="mt-1 text-xs text-muted">
          Headers: slug,name,city,state,state_code,zip,phone,website,email,specialties,problem_types,cost_min,cost_max,warranty_years,verified,featured,exclusive_city_sponsor,about
        </p>
        <input name="file" type="file" accept=".csv,text/csv" required className="mt-3 block text-sm" />
        <button className="mt-3 rounded-md bg-slate px-3 py-2 text-sm text-white">Import CSV</button>
      </form>
      {message ? <p className="mt-3 text-sm">{message}</p> : null}

      <h2 className="mt-10 font-serif text-2xl text-slate">Upgrade requests ({upgradeRequests.length})</h2>
      <p className="mt-1 text-sm text-muted">
        Preview checkout saves these requests. Listing tiers change only after payment is confirmed or an
        admin updates the listing.
      </p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand text-muted">
            <tr>
              <th className="px-3 py-2">When</th>
              <th className="px-3 py-2">Listing</th>
              <th className="px-3 py-2">Tier</th>
              <th className="px-3 py-2">Email</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {upgradeRequests.map((request) => (
              <tr key={request.id} className="border-t border-line">
                <td className="px-3 py-2">{new Date(request.created_at).toLocaleString()}</td>
                <td className="px-3 py-2">{request.contractor_slug}</td>
                <td className="px-3 py-2">{request.tier}</td>
                <td className="px-3 py-2">{request.contact_email}</td>
                <td className="px-3 py-2">{request.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 font-serif text-2xl text-slate">Inspection leads ({leads.length})</h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand text-muted">
            <tr>
              <th className="px-3 py-2">When</th>
              <th className="px-3 py-2">Homeowner</th>
              <th className="px-3 py-2">Contractor</th>
              <th className="px-3 py-2">Problem</th>
              <th className="px-3 py-2">Contact</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-t border-line">
                <td className="px-3 py-2">{new Date(lead.created_at).toLocaleString()}</td>
                <td className="px-3 py-2">{lead.name}</td>
                <td className="px-3 py-2">{lead.contractor_name}</td>
                <td className="px-3 py-2">{lead.problem_type}</td>
                <td className="px-3 py-2">
                  {lead.email} · {lead.phone}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 font-serif text-2xl text-slate">Listings ({contractors.length})</h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand text-muted">
            <tr>
              <th className="px-3 py-2">Company</th>
              <th className="px-3 py-2">Market</th>
              <th className="px-3 py-2">Verified</th>
              <th className="px-3 py-2">Featured</th>
              <th className="px-3 py-2">City sponsor</th>
            </tr>
          </thead>
          <tbody>
            {contractors.map((contractor) => (
              <tr key={contractor.slug} className="border-t border-line">
                <td className="px-3 py-2">
                  {contractor.name}
                  {contractor.sample ? <span className="ml-2 text-xs text-muted">sample</span> : null}
                </td>
                <td className="px-3 py-2">
                  {contractor.city}, {contractor.state_code}
                </td>
                <td className="px-3 py-2">
                  <input
                    type="checkbox"
                    checked={contractor.verified}
                    onChange={(e) => updateFlags(contractor.slug, "verified", e.target.checked)}
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="checkbox"
                    checked={contractor.featured}
                    onChange={(e) => updateFlags(contractor.slug, "featured", e.target.checked)}
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="checkbox"
                    checked={contractor.exclusive_city_sponsor}
                    onChange={(e) => updateFlags(contractor.slug, "exclusive_city_sponsor", e.target.checked)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
