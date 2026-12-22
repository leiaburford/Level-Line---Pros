import { contractorOutreachRows, toCsv } from "@/lib/admin";
import { isAdminRequest } from "@/lib/auth";
import { listContractors, listLeads } from "@/lib/contractors";

export async function GET(request: Request) {
  if (!(await isAdminRequest())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const type = new URL(request.url).searchParams.get("type") || "leads";
  if (type === "outreach") {
    const csv = toCsv(contractorOutreachRows(await listContractors()));
    return new Response(csv, {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": "attachment; filename=levelline-outreach.csv",
      },
    });
  }
  const leads = await listLeads();
  const csv = toCsv(
    leads.map((lead) => ({
      id: lead.id,
      created_at: new Date(lead.created_at).toISOString(),
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      contractor: lead.contractor_name,
      problem_type: lead.problem_type,
      city: lead.city,
      state: lead.state,
      zip: lead.zip,
      details: lead.details,
    })),
  );
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=levelline-leads.csv",
    },
  });
}
