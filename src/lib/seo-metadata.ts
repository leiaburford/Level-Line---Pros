import type { Metadata } from "next";
import type { CityGuide, StateGuide } from "@/lib/regions";
import type { Contractor } from "@/lib/types";

export const BRAND = "LevelLine Pros";
const BRAND_SUFFIX = ` | ${BRAND}`;

type PageCopy = {
  title: string;
  description: string;
};

const STATE_OVERRIDES: Record<string, PageCopy> = {
  sc: {
    title: "Basement Repair in South Carolina | LevelLine Pros",
    description:
      "Find basement repair and crawl space help in South Carolina, including Charleston. Review foundation and waterproofing contractors and compare free quotes.",
  },
  tx: {
    title: "Foundation Repair Contractors in Texas | LevelLine Pros",
    description:
      "Find foundation repair contractors in Texas, including Austin and Dallas, for settlement, cracks, and drainage issues. Compare free quotes from local pros.",
  },
};

const CITY_OVERRIDES: Record<string, PageCopy> = {
  "ga/alpharetta": {
    title: "Foundation Repair in Alpharetta, GA | Compare Pros",
    description:
      "Foundation repair in Alpharetta, GA for cracks, settlement, and wet basements. See what to check before hiring and compare quotes from local pros.",
  },
  "sc/charleston": {
    title: "Foundation Repair Company in Charleston, SC",
    description:
      "Find a foundation repair company in Charleston, SC for uneven floors, crawl space moisture, and waterproofing. Compare inspection findings and quotes.",
  },
  "tn/murfreesboro": {
    title: "Foundation Repair Murfreesboro TN | Compare Contractors",
    description:
      "Foundation repair in Murfreesboro, TN for settlement, cracks, and uneven floors. Learn what to ask during an inspection and compare contractor quotes.",
  },
  "il/chicago": {
    title: "Concrete Foundation Repair in Chicago, IL",
    description:
      "Concrete foundation repair in Chicago, IL for cracked or settled slabs and wet basements. Compare repair options, costs, and contractor quotes.",
  },
  "md/baltimore": {
    title: "Foundation Repair Cost in Baltimore, MD | Compare Bids",
    description:
      "Compare foundation repair costs in Baltimore, MD for basement leaks, cracks, and bowing walls. See what estimates should include and request quotes.",
  },
  "tx/deer-park": {
    title: "Foundation Leak Repair in Deer Park, TX",
    description:
      "Foundation leak repair in Deer Park, TX: learn how to distinguish plumbing leaks from drainage problems and compare repair quotes from local pros.",
  },
  "tx/austin": {
    title: "Foundation Repair in Austin, TX | LevelLine Pros",
    description:
      "Need foundation repair in Austin, TX? Find local contractors for settlement and foundation problems on Austin homes. Compare free quotes from local pros.",
  },
};

const CONTRACTOR_OVERRIDES: Record<string, PageCopy> = {
  "quality-foundation-repair-austin": {
    title: "Quality Foundation Repair in Austin, TX | LevelLine Pros",
    description:
      "Learn about Quality Foundation Repair in Austin, TX for foundation repair and house leveling, with free inspections. Request a quote from this local pro.",
  },
  "the-basement-doctor-reynoldsburg": {
    title: "The Basement Doctor in Reynoldsburg, OH | LevelLine Pros",
    description:
      "Looking for The Basement Doctor near Columbus? Explore its Reynoldsburg, OH basement waterproofing and foundation repair services. Request a quote online.",
  },
  "bats-foundation-repair-austin": {
    title: "Bats Foundation Repair in Austin, TX | LevelLine Pros",
    description:
      "Learn about Bats Foundation Repair in Austin, TX, offering push piers, concrete leveling, and crawl space repair. Request a quote and compare local pros.",
  },
  "church-foundation-repair-dallas": {
    title: "Church Foundation Repair in Dallas, TX | LevelLine Pros",
    description:
      "Learn about Church Foundation Repair in Dallas, TX, offering push piers, house leveling, and drainage services. Request a quote and compare local pros.",
  },
  "rs-foundations-fort-worth": {
    title: "RS Foundations in Fort Worth, TX | LevelLine Pros",
    description:
      "Learn about RS Foundations in Fort Worth, TX, a foundation repair company serving Dallas-Fort Worth. Review its details and request a quote online.",
  },
};

export const DIRECTORY_METADATA: PageCopy = {
  title: "Foundation Repair Contractor Directory | LevelLine Pros",
  description:
    "Find a foundation repair or waterproofing contractor by state and city, such as Austin, TX or Charleston, SC. Compare free quotes from local contractors.",
};

export function absoluteTitle(core: string): string {
  const trimmed = core.trim();
  if (trimmed.endsWith(BRAND_SUFFIX) || trimmed === BRAND) {
    return trimmed.length <= 60 ? trimmed : trimmed.replace(BRAND_SUFFIX, "");
  }
  const withBrand = `${trimmed}${BRAND_SUFFIX}`;
  return withBrand.length <= 60 ? withBrand : trimmed;
}

export function clipDescription(value: string): string {
  const text = value.replace(/\s+/g, " ").trim();
  if (text.length <= 155) return text;
  const sliced = text.slice(0, 152);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}...`;
}

export function pageMetadata(path: string, copy: PageCopy): Metadata {
  return {
    title: { absolute: absoluteTitle(copy.title) },
    description: clipDescription(copy.description),
    alternates: { canonical: path },
  };
}

function joinServices(specialties: string[]): string {
  const items = specialties
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 3);
  if (items.length === 0) return "foundation repair";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items[0]}, ${items[1]}, and ${items[2]}`;
}

export function stateMetadata(guide: StateGuide): Metadata {
  const override = STATE_OVERRIDES[guide.slug];
  const copy = override ?? {
    title: `Foundation Repair in ${guide.state}`,
    description: `Find Foundation Repair in ${guide.state} for cracks, settlement, and uneven floors. Compare free quotes from local pros.`,
  };
  return pageMetadata(`/states/${guide.slug}`, copy);
}

export function cityMetadata(stateSlug: string, city: CityGuide): Metadata {
  const override = CITY_OVERRIDES[`${stateSlug}/${city.slug}`];
  if (override) {
    return {
      title: { absolute: override.title },
      description: clipDescription(override.description),
      alternates: { canonical: `/states/${stateSlug}/${city.slug}` },
    };
  }
  return pageMetadata(`/states/${stateSlug}/${city.slug}`, {
    title: `Foundation Repair in ${city.city}, ${city.stateCode}`,
    description: `Find Foundation Repair in ${city.city}, ${city.stateCode} for cracks, settlement, and uneven floors. Compare free quotes from local pros.`,
  });
}

export function contractorMetadata(contractor: Contractor): Metadata {
  const override = CONTRACTOR_OVERRIDES[contractor.slug];
  const copy = override ?? {
    title: `${contractor.name} in ${contractor.city}, ${contractor.state_code}`,
    description: `Learn about ${contractor.name} in ${contractor.city}, ${contractor.state_code} for ${joinServices(contractor.specialties)}. Review services and request a quote online.`,
  };
  return pageMetadata(`/contractors/${contractor.slug}`, copy);
}
