import Link from "next/link";

export const metadata = {
  title: "Page not found",
  description: "That directory page is not in the LevelLine Pros index.",
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-serif text-4xl text-slate">Page not found</h1>
      <p className="mt-3 text-muted">That directory page is not in the LevelLine Pros index.</p>
      <Link href="/directory" className="mt-6 inline-block rounded-md bg-copper px-4 py-2 text-white">
        Browse contractors
      </Link>
    </div>
  );
}
