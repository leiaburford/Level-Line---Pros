type LeadNotice = {
  kind: "inspection" | "application";
  payload: Record<string, unknown>;
};

function env(name: string): string {
  return process.env[name]?.trim() ?? "";
}

function webhookUrl(): string | null {
  const value = env("LEAD_WEBHOOK_URL");
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

async function postWebhook(notice: LeadNotice): Promise<void> {
  const url = webhookUrl();
  if (!url) {
    if (env("LEAD_WEBHOOK_URL")) {
      console.error("Lead webhook URL is set but is not a valid http(s) URL.");
    }
    return;
  }
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      source: "levelline-pros",
      kind: notice.kind,
      submittedAt: new Date().toISOString(),
      ...notice.payload,
    }),
  });
  if (!response.ok) {
    throw new Error(`Lead webhook returned ${response.status}`);
  }
}

async function sendResendEmail(notice: LeadNotice): Promise<void> {
  const apiKey = env("RESEND_API_KEY");
  const from = env("FROM_EMAIL");
  const to = env("LEAD_NOTIFY_EMAIL");
  if (!apiKey || !from || !to) {
    if (apiKey || from || to) {
      console.error("Lead email is partially configured; set RESEND_API_KEY, FROM_EMAIL, and LEAD_NOTIFY_EMAIL.");
    }
    return;
  }

  const subject =
    notice.kind === "inspection" ? "New LevelLine Pros inspection request" : "New LevelLine Pros listing application";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text: JSON.stringify(notice.payload, null, 2),
    }),
  });
  if (!response.ok) {
    throw new Error(`Resend returned ${response.status}`);
  }
}

export async function notifyLead(notice: LeadNotice): Promise<void> {
  const results = await Promise.allSettled([postWebhook(notice), sendResendEmail(notice)]);
  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Lead notification failed:", result.reason instanceof Error ? result.reason.message : "unknown error");
    }
  }
}
