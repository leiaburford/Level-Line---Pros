export type RankingFaq = {
  question: string;
  answer: string;
};

export type RankingSection = {
  h1: string;
  h2: string;
  paragraphs: string[];
  faq: RankingFaq;
};

export type ContextualLink = {
  href: string;
  anchor: string;
  sentence: string;
};

export const CITY_RANKING: Record<string, RankingSection> = {
  "sc/charleston": {
    h1: "Foundation Repair Companies & Waterproofing in Charleston, SC",
    h2: "Evaluating a Charleston Foundation and Crawl Space Inspection",
    paragraphs: [
      "Before a Charleston foundation inspection, note where you have seen sloping or bouncy floors, sticking doors, cracks, or damp areas, and when those signs first appeared. Photos with dates help show whether a problem is changing. Do not enter a crawl space if there is standing water, exposed wiring, or another hazard.",
      "Charleston's low-lying coastal setting makes moisture an important part of the conversation. Ask the inspector to explain whether the main issue appears to be structural support, groundwater, drainage, plumbing, or a combination. A waterproofing measure alone may not correct settlement, and structural repairs may not stop water from entering.",
      "Request a written report that identifies the affected areas and the proposed work. If piers are recommended, ask how many, where they would go, and why that number was chosen. If crawl space encapsulation is recommended, ask how existing drainage and ventilation problems will be handled.",
      "For homes in a Charleston historic district, check with the city before exterior work begins to see whether additional review applies. Coastal property owners should also ask how the proposed materials suit a damp environment. When the diagnosis is unclear or estimates differ substantially, consider an independent evaluation by a structural engineer.",
    ],
    faq: {
      question: "Should a Charleston crawl space be waterproofed before foundation repair?",
      answer:
        "The order depends on the cause. Ask the contractor or an engineer to assess drainage, moisture, and structural support together, and to put the recommended sequence in writing.",
    },
  },
  "ga/alpharetta": {
    h1: "Foundation Repair in Alpharetta, GA: Cracks, Settlement & Waterproofing",
    h2: "Preparing for Foundation Repair in Alpharetta",
    paragraphs: [
      "Document foundation symptoms before contacting contractors in Alpharetta. Take dated photos of cracks with a ruler beside them, and note doors or windows that have started sticking. If water appears in a basement, record whether it follows heavy rain or occurs during dry weather.",
      "Alpharetta is in the north Atlanta area, where clay soils can expand and shrink as moisture changes. That can contribute to foundation movement, but cracks can have other causes, including drainage or plumbing problems. Ask the contractor to explain the likely cause rather than only proposing a repair.",
      "Walk around the outside of the house after rain if it is safe. Look at clogged gutters, downspouts that discharge near the foundation, and soil that slopes toward the house. These observations are useful even if a larger repair is needed.",
      "When comparing estimates, ask whether the proposed work includes permits, restoration of landscaping or interior finishes, and a written warranty. Check whether the warranty transfers to a future owner and what maintenance the homeowner must perform to keep it valid. If the home is in a subdivision, ask whether exterior excavation or drainage changes require approval under community rules. Get more than one opinion when contractors disagree about the cause.",
    ],
    faq: {
      question: "Are all foundation cracks in Alpharetta homes a sign of settlement?",
      answer:
        "No. Some cracks result from normal concrete shrinkage or finishing issues. Cracks that widen, displacement, sticking doors, or uneven floors justify a closer inspection.",
    },
  },
  "il/chicago": {
    h1: "Concrete Foundation Repair & Waterproofing in Chicago, IL",
    h2: "What Affects Concrete Foundation Repair Costs in Chicago",
    paragraphs: [
      "The cost of repairing a concrete foundation depends on what caused the damage and how much of the structure is affected. Sealing a limited surface crack is a different job from lifting a settled slab, reinforcing a wall, or installing drainage to control basement water. Ask each Chicago contractor to state the diagnosis and separate the proposed repairs by area.",
      "Chicago's freezing winters can affect exposed concrete and surrounding soil. Water that enters cracks and freezes can widen existing damage. Inside, check whether basement moisture appears along the joint between the wall and floor, through a specific crack, or near a sump pump.",
      "Access can also change an estimate. In Chicago, close spacing between buildings, shared walls, finished basements, and limited alley or yard access may affect how equipment reaches the work area. Mention these conditions when requesting a visit.",
      "Compare written quotes for demolition, repair materials, disposal, permits, and restoration. Ask whether temporary relocation of stored belongings is necessary and who is responsible for it. If a sump pump is part of the solution, ask about backup power options and where discharged water will go. Before exterior digging, make sure utility locating is arranged through JULIE, Illinois' utility notification service.",
    ],
    faq: {
      question: "Can a cracked concrete slab be repaired without replacing it?",
      answer:
        "Sometimes. The choice depends on the cause, the amount of movement, and the condition of the concrete. A contractor should explain why sealing, lifting, supporting, or replacing the slab is recommended.",
    },
  },
  "tn/murfreesboro": {
    h1: "Foundation Repair in Murfreesboro, TN",
    h2: "Questions for a Murfreesboro Foundation Inspection",
    paragraphs: [
      "Murfreesboro is in Rutherford County in Middle Tennessee, where limestone and clay are part of the regional ground conditions. The conditions at an individual house still need to be checked on site, so ask any inspector to base the recommendation on observations of your property.",
      "Prepare a brief history before the visit. Include when the house was built if you know it, previous foundation or drainage work, plumbing leaks, and changes such as a new patio, addition, or landscaping. If you recently bought the home, share the relevant parts of the inspection report.",
      "Ask the contractor which measurements will be taken and whether you will receive a copy. Elevation readings, crack locations, and photos make it easier to compare the property over time. If the recommendation involves piers, ask what depth or load criteria determine where installation stops.",
      "For a newer home, check any remaining builder warranty before paying for repairs. For any home, ask whether permits are required from the City of Murfreesboro or Rutherford County, depending on the property's location.",
      "Finally, request separate prices for essential structural work and optional drainage or cosmetic work. This helps you understand which repairs address the cause and which improve appearance or provide additional protection.",
    ],
    faq: {
      question: "Should I get a second opinion on foundation repair in Murfreesboro?",
      answer:
        "A second opinion is useful when the proposed repair is extensive, when contractors give different explanations, or when you are unsure whether movement is ongoing.",
    },
  },
  "md/baltimore": {
    h1: "Foundation Repair & Basement Waterproofing Costs in Baltimore, MD",
    h2: "Reading Foundation Repair Estimates for Baltimore Homes",
    paragraphs: [
      "A foundation repair estimate is easier to compare when it describes both the problem and the finished result. Ask each Baltimore contractor to identify where water enters or where walls and floors have moved, and to connect each line item to one of those findings.",
      "Baltimore has many brick and masonry rowhouses, and some share walls with neighboring homes. If a proposed repair affects a shared wall, a narrow side passage, or a shared drainage arrangement, ask how access will work and whether the neighboring owner needs to be informed. Confirm any permit requirements with Baltimore City or Baltimore County, depending on where the property is located.",
      "Basement water can come from several sources. Rainwater from a leaking downspout, groundwater pressure, plumbing leaks, and sewer or drain backups require different responses. Ask what evidence supports the contractor's conclusion.",
      "Check whether the estimate includes removing and replacing finished basement walls or flooring, disposing of debris, and electrical work for a sump pump. These items may be excluded even when the main repair is covered.",
      "Review warranty documents before signing. Look at what is covered, what is excluded, whether inspections are required, and whether the warranty can transfer when the house is sold.",
    ],
    faq: {
      question: "Why do Baltimore foundation repair estimates vary?",
      answer:
        "Estimates can differ because of the diagnosis, repair method, access, and included restoration work. Compare itemized scopes and ask each contractor to explain exclusions.",
    },
  },
  "tx/deer-park": {
    h1: "Foundation Leak & Foundation Repair in Deer Park, TX",
    h2: "Telling a Plumbing Leak from a Drainage Problem in Deer Park",
    paragraphs: [
      "Moisture around a foundation can come from a leaking pipe beneath or beside the slab, from rainwater collecting near the house, or from groundwater. Identifying the source matters because repairing concrete without fixing an active leak can leave the underlying problem in place.",
      "One simple check is to make sure all water fixtures are off and then look at the water meter. If the meter still indicates usage, there may be a leak somewhere in the plumbing. Other signs can include a continually damp patch, warm flooring, unexplained changes in water use, or the sound of running water, but none of these alone confirms a slab leak.",
      "Note whether the moisture in your Deer Park home appears mainly after heavy rain or remains during dry periods. Deer Park is east of Houston in an area where heavy rainfall and drainage are relevant considerations. Check gutters, downspouts, and the slope of the ground near the house from a safe location.",
      "Ask whether a plumber should test for leaks before foundation work begins. If both plumbing and foundation repairs are needed, request a sequence that explains who opens and restores flooring, concrete, and landscaping.",
      "Contact your insurance company early if you may file a claim, and keep photos of the affected areas. Coverage depends on the policy and the cause of the damage.",
    ],
    faq: {
      question: "Should I call a plumber or a foundation contractor for a suspected slab leak?",
      answer:
        "If a plumbing leak is suspected, start by having the plumbing tested. Foundation repairs should follow once active leaks are addressed, with both contractors aware of the planned work.",
    },
  },
};

export const PAGE_LINKS: Record<string, ContextualLink[]> = {
  "/": [
    {
      href: "/states/sc/charleston",
      anchor: "foundation repair company in Charleston, SC",
      sentence: "Compare a {link} for crawl space moisture, waterproofing, and uneven floors.",
    },
    {
      href: "/states/ga/alpharetta",
      anchor: "foundation repair in Alpharetta, GA",
      sentence: "Review {link} for cracks, settlement, and basement moisture.",
    },
    {
      href: "/states/il/chicago",
      anchor: "concrete foundation repair in Chicago",
      sentence: "See {link} for cracked or settled slabs and wet basements.",
    },
    {
      href: "/states/tn/murfreesboro",
      anchor: "foundation repair Murfreesboro TN",
      sentence: "Read {link} notes before scheduling an inspection.",
    },
    {
      href: "/states/md/baltimore",
      anchor: "foundation repair cost in Baltimore",
      sentence: "Compare {link} and what estimates should include.",
    },
    {
      href: "/states/tx/deer-park",
      anchor: "Deer Park, TX foundation repair",
      sentence: "Check {link} guidance for leak and drainage questions.",
    },
  ],
  "/directory": [
    {
      href: "/states/sc/charleston",
      anchor: "Charleston foundation and crawl space repair",
      sentence: "Browse {link} contractors after you filter the directory.",
    },
    {
      href: "/states/ga/alpharetta",
      anchor: "Alpharetta foundation repair contractors",
      sentence: "See {link} and local inspection notes.",
    },
    {
      href: "/states/il/chicago",
      anchor: "Chicago concrete foundation contractors",
      sentence: "Review {link} for slab and basement work.",
    },
    {
      href: "/states/tn/murfreesboro",
      anchor: "Murfreesboro foundation repair contractors",
      sentence: "Compare {link} listed in the directory.",
    },
    {
      href: "/states/md/baltimore",
      anchor: "Baltimore foundation repair estimates",
      sentence: "Read {link} guidance before requesting quotes.",
    },
    {
      href: "/states/tx/deer-park",
      anchor: "foundation leak repair in Deer Park, TX",
      sentence: "Look up {link} if moisture may be coming from plumbing or drainage.",
    },
  ],
  "/states/fl/jacksonville": [
    {
      href: "/states/sc/charleston",
      anchor: "compare Charleston, SC foundation repair",
      sentence: "Coastal homeowners can also {link} for crawl space and moisture issues.",
    },
  ],
  "/states/nc/charlotte": [
    {
      href: "/states/sc/charleston",
      anchor: "Charleston crawl space and foundation contractors",
      sentence: "If you are comparing Carolina markets, review {link}.",
    },
  ],
  "/states/ga/marietta": [
    {
      href: "/states/ga/alpharetta",
      anchor: "foundation repair in nearby Alpharetta",
      sentence: "Atlanta-area homeowners can also review {link}.",
    },
  ],
  "/states/ga/atlanta": [
    {
      href: "/states/ga/alpharetta",
      anchor: "Alpharetta foundation and basement problems",
      sentence: "North metro homeowners can compare {link}.",
    },
  ],
  "/states/il/springfield": [
    {
      href: "/states/il/chicago",
      anchor: "Chicago foundation repair costs and options",
      sentence: "For a larger Illinois market, review {link}.",
    },
  ],
  "/states/in/indianapolis": [
    {
      href: "/states/il/chicago",
      anchor: "compare Chicago concrete foundation repair",
      sentence: "Midwest homeowners can also {link} for slab and basement issues.",
    },
  ],
  "/states/tn/nashville": [
    {
      href: "/states/tn/murfreesboro",
      anchor: "foundation repair in nearby Murfreesboro",
      sentence: "Middle Tennessee homeowners can also review {link}.",
    },
  ],
  "/states/tn/mt-juliet": [
    {
      href: "/states/tn/murfreesboro",
      anchor: "Murfreesboro, TN foundation repair",
      sentence: "Nearby homeowners can compare {link} notes.",
    },
  ],
  "/states/pa/philadelphia": [
    {
      href: "/states/md/baltimore",
      anchor: "compare Baltimore foundation repair",
      sentence: "Rowhouse owners can also {link} costs and estimate details.",
    },
  ],
  "/states/md": [
    {
      href: "/states/md/baltimore",
      anchor: "Baltimore basement and foundation repairs",
      sentence: "Maryland homeowners can review {link} before comparing estimates.",
    },
  ],
  "/states/tx/houston": [
    {
      href: "/states/tx/deer-park",
      anchor: "Deer Park foundation leak and slab repair",
      sentence: "East of Houston, review {link} if moisture may be a plumbing or drainage issue.",
    },
  ],
  "/states/tx": [
    {
      href: "/states/tx/deer-park",
      anchor: "foundation leaks in Deer Park",
      sentence: "Gulf Coast homeowners can read about {link} and how to separate plumbing issues from drainage.",
    },
  ],
};

export function getCityRanking(stateSlug: string, citySlug: string): RankingSection | undefined {
  return CITY_RANKING[`${stateSlug}/${citySlug}`];
}

export function getPageLinks(path: string): ContextualLink[] {
  return PAGE_LINKS[path] ?? [];
}

export function faqJsonLd(faq: RankingFaq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      },
    ],
  };
}
