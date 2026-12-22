import { PROBLEM_TYPES } from "@/lib/types";

export function SearchForm({
  defaultQuery = "",
  defaultProblem = "",
  action = "/directory",
}: {
  defaultQuery?: string;
  defaultProblem?: string;
  action?: string;
}) {
  return (
    <form action={action} className="grid gap-3 rounded-xl bg-white p-4 text-ink shadow-lg md:grid-cols-[1fr_220px_auto]">
      <label className="block text-sm">
        <span className="mb-1 block text-muted">City, state, or ZIP</span>
        <input
          name="q"
          defaultValue={defaultQuery}
          placeholder="Dallas, TX, or 75201"
          className="w-full rounded-md border border-line bg-white px-3 py-2 text-ink"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-muted">Problem type</span>
        <select name="problem" defaultValue={defaultProblem} className="w-full rounded-md border border-line bg-white px-3 py-2 text-ink">
          <option value="">Any issue</option>
          {PROBLEM_TYPES.map((problem) => (
            <option key={problem} value={problem}>
              {problem}
            </option>
          ))}
        </select>
      </label>
      <div className="flex items-end">
        <button className="w-full rounded-md bg-copper px-4 py-2 font-medium text-white hover:bg-copper-dark">
          Search contractors
        </button>
      </div>
    </form>
  );
}
