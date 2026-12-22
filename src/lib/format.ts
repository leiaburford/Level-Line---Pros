export function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCostRange(min: number | null | undefined, max: number | null | undefined): string {
  if (min == null && max == null) return "Contact for quote";
  if (min != null && max != null) return `${formatMoney(min)}–${formatMoney(max)}`;
  if (min != null) return `From ${formatMoney(min)}`;
  return `Up to ${formatMoney(max as number)}`;
}

export function nullableNumber(value: unknown): number | null {
  if (value == null || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

export function nullableBoolean(value: unknown): boolean | null {
  if (value == null || value === "") return null;
  if (value === true || value === "true" || value === "t") return true;
  if (value === false || value === "false" || value === "f") return false;
  return null;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function cityPath(stateCode: string, city: string): string {
  return `/states/${stateCode.toLowerCase()}/${slugify(city)}`;
}

export function statePath(stateCode: string): string {
  return `/states/${stateCode.toLowerCase()}`;
}

export function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value) as unknown;
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}
