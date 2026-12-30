import { AdminLoginForm } from "@/components/AdminLoginForm";
import { adminConfigured, getAdminToken } from "@/lib/auth";

export const metadata = {
  title: "Admin login",
  description: "Token-protected LevelLine Pros admin sign-in.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/admin/login" },
};

export default async function AdminLoginPage() {
  const configured = await adminConfigured();
  const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
  const envToken = process.env.LEVELLINE_ADMIN_TOKEN?.trim() ?? "";
  const localHint = !published && !envToken ? await getAdminToken() : null;

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-serif text-4xl text-slate">Admin</h1>
      <p className="mt-2 text-sm text-muted">
        Token-protected dashboard for inspection leads, listings, and outreach exports.
      </p>
      {configured ? (
        <div className="mt-6">
          <AdminLoginForm />
          {localHint ? (
            <p className="mt-4 rounded-md bg-white p-3 text-xs text-muted">
              Local development token: <code>{localHint}</code>
            </p>
          ) : null}
        </div>
      ) : (
        <p className="mt-6 rounded-xl border border-line bg-white p-4 text-sm">
          Admin access is locked until LEVELLINE_ADMIN_TOKEN is configured for this published app.
        </p>
      )}
    </div>
  );
}
