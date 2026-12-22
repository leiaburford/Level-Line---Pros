export type CityGuide = {
  city: string;
  slug: string;
  state: string;
  stateCode: string;
  zips: string[];
  soilNotes: string;
  riskNotes: string;
  costMin: number;
  costMax: number;
  typicalIssues: string[];
};

export type StateGuide = {
  state: string;
  stateCode: string;
  slug: string;
  region: string;
  summary: string;
  soilNotes: string;
  costMin: number;
  costMax: number;
  cities: CityGuide[];
};

function city(
  cityName: string,
  state: string,
  stateCode: string,
  zips: string[],
  soilNotes: string,
  riskNotes: string,
  costMin: number,
  costMax: number,
  typicalIssues: string[],
): CityGuide {
  return {
    city: cityName,
    slug: cityName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    state,
    stateCode,
    zips,
    soilNotes,
    riskNotes,
    costMin,
    costMax,
    typicalIssues,
  };
}

export const STATE_GUIDES: StateGuide[] = [
  {
    state: "Texas",
    stateCode: "TX",
    slug: "tx",
    region: "South / High clay",
    summary: "Expansive clay and long drought-to-storm cycles make Texas one of the most active foundation repair markets in the country.",
    soilNotes: "Blackland prairie clay and Gulf Coast gumbo swell when wet and shrink during drought, opening slab cracks and dropping corners.",
    costMin: 3500,
    costMax: 22000,
    cities: [
      city("Dallas", "Texas", "TX", ["75201", "75204"], "Blackland clay with high shrink-swell potential.", "Look for stair-step brick cracks, sticking doors, and sloping garage slabs after dry summers.", 4000, 20000, ["Cracked Slab", "Uneven Floors"]),
      city("Houston", "Texas", "TX", ["77002", "77007"], "Gulf Coast clay over a high water table.", "Seasonal saturation plus clay movement can combine settlement with moisture at the slab edge.", 4200, 24000, ["Cracked Slab", "Wet Basement", "Uneven Floors"]),
      city("Austin", "Texas", "TX", ["78701", "78704"], "Limestone shelves mixed with expansive clay pockets.", "Hillside lots and mixed soils often produce differential settlement rather than uniform drop.", 2800, 16000, ["Uneven Floors", "Cracked Slab", "Crawlspace Moisture"]),
      city("San Antonio", "Texas", "TX", ["78205", "78212"], "Expansive clay and drought-prone soils.", "Long dry spells followed by heavy rain are a classic trigger for new slab cracks.", 3800, 19800, ["Cracked Slab", "Uneven Floors"]),
      city("Fort Worth", "Texas", "TX", ["76102", "76112"], "Clay prairie soils similar to Dallas.", "Watch brick veneer cracks and interior floor slope on 1970s–1990s slabs.", 4000, 18000, ["Cracked Slab", "Uneven Floors"]),
      city("Arlington", "Texas", "TX", ["76011"], "Dallas-Fort Worth clay prairie soils.", "Look for slab cracks, sloping floors, and settled driveways after dry summers.", 4000, 18000, ["Cracked Slab", "Uneven Floors"]),
      city("Deer Park", "Texas", "TX", ["77536"], "Gulf Coast clay over a high water table.", "Seasonal saturation plus clay movement can combine settlement with moisture at the slab edge.", 4200, 24000, ["Cracked Slab", "Uneven Floors"]),
    ],
  },
  {
    state: "Oklahoma",
    stateCode: "OK",
    slug: "ok",
    region: "Southern Plains",
    summary: "Oklahoma’s expansive clay and wide temperature swings keep piering and slab repair in steady demand.",
    soilNotes: "Red clay and shale-derived soils shrink in drought and heave after plains storms.",
    costMin: 3600,
    costMax: 21000,
    cities: [
      city("Oklahoma City", "Oklahoma", "OK", ["73102"], "Expansive clay across much of the metro.", "Seasonal movement shows up as drywall cracks and uneven tile.", 3900, 17200, ["Cracked Slab", "Uneven Floors"]),
      city("Tulsa", "Oklahoma", "OK", ["74103"], "Clay soils with older basement housing stock.", "Heavy rain can load basement walls and push water through cove joints.", 4500, 21000, ["Wet Basement", "Bowing Walls"]),
    ],
  },
  {
    state: "Kansas",
    stateCode: "KS",
    slug: "ks",
    region: "Midwest clay",
    summary: "Kansas clay soils and full basements create both settlement and waterproofing work.",
    soilNotes: "Smectite-rich clay expands with moisture and stresses basement walls and slabs.",
    costMin: 3600,
    costMax: 18000,
    cities: [
      city("Wichita", "Kansas", "KS", ["67202"], "South-central Kansas clay.", "Drought cycles drop exterior grades and open slab joints.", 3600, 15800, ["Uneven Floors", "Cracked Slab"]),
      city("Overland Park", "Kansas", "KS", ["66204"], "Kansas City metro clay with many walk-out basements.", "Hydrostatic pressure and settled driveways are common paired issues.", 3800, 17400, ["Wet Basement", "Uneven Floors"]),
      city("Kansas City", "Kansas", "KS", ["66111"], "Kansas City metro clay with many full basements.", "Bowing walls, wet basements, and settlement often appear together after wet springs.", 3800, 18000, ["Basement Water", "Bowed Walls", "Foundation Cracks"]),
    ],
  },
  {
    state: "Missouri",
    stateCode: "MO",
    slug: "mo",
    region: "Midwest clay / basements",
    summary: "Missouri combines expansive clay with a large inventory of full basements.",
    soilNotes: "Clay and fill soils load foundation walls; freeze-thaw adds seasonal movement.",
    costMin: 4800,
    costMax: 28000,
    cities: [
      city("Kansas City", "Missouri", "MO", ["64106", "64111", "64116"], "Clay hills and older basements.", "Bowing walls and wet cove joints often appear together after wet springs.", 5200, 28000, ["Wet Basement", "Bowing Walls", "Cracked Slab"]),
      city("Raytown", "Missouri", "MO", ["64133"], "Kansas City metro clay and older basements.", "Bowing walls, wet basements, and settlement often appear together after wet springs.", 5200, 28000, ["Basement Water", "Bowed Walls", "Foundation Cracks"]),
      city("St. Louis", "Missouri", "MO", ["63101", "63102", "63127", "63129"], "Clay and urban fill under brick housing.", "Settlement, wall movement, and basement seepage are the usual inspection findings.", 5000, 24500, ["Uneven Floors", "Wet Basement", "Bowing Walls"]),
    ],
  },
  {
    state: "Illinois",
    stateCode: "IL",
    slug: "il",
    region: "Midwest / high water table",
    summary: "Illinois clay till and a high water table keep basement waterproofing and slab leveling active.",
    soilNotes: "Glacial clay holds water against foundations; freeze-thaw widens cracks.",
    costMin: 3400,
    costMax: 23000,
    cities: [
      city("Chicago", "Illinois", "IL", ["60601", "60614"], "Clay till and a high water table.", "Basement seepage and settled slabs are the most common homeowner reports.", 4300, 23000, ["Wet Basement", "Uneven Floors"]),
      city("Springfield", "Illinois", "IL", ["62701"], "Central Illinois clay with mixed crawlspace stock.", "Moisture in crawlspaces and cracked slabs show up after wet seasons.", 3400, 14800, ["Cracked Slab", "Crawlspace Moisture"]),
    ],
  },
  {
    state: "Indiana",
    stateCode: "IN",
    slug: "in",
    region: "Midwest",
    summary: "Central Indiana clay and seasonal groundwater affect both slabs and basements.",
    soilNotes: "Clay soils swell against basement walls and settle under poorly compacted fill.",
    costMin: 4000,
    costMax: 20000,
    cities: [
      city("Indianapolis", "Indiana", "IN", ["46202", "46204", "46254"], "Clay and glacial soils.", "Look for cove-joint seepage and sloping floors over additions.", 4400, 19800, ["Cracked Slab", "Wet Basement"]),
      city("Greenwood", "Indiana", "IN", ["46143"], "Central Indiana clay and glacial soils.", "Look for foundation cracks, wet basements, and damp crawlspaces after wet seasons.", 4000, 20000, ["Foundation Cracks", "Basement Water", "Crawlspace Moisture"]),
    ],
  },
  {
    state: "Ohio",
    stateCode: "OH",
    slug: "oh",
    region: "Midwest / freeze-thaw",
    summary: "Ohio clay and freeze-thaw cycles drive basement waterproofing and crawlspace work.",
    soilNotes: "Clay holds water; freeze-thaw opens masonry joints in older foundations.",
    costMin: 4400,
    costMax: 25500,
    cities: [
      city("Columbus", "Ohio", "OH", ["43207", "43215"], "Clay soils and mixed basement/crawlspace stock.", "Wet basements and humid crawlspaces peak after snowmelt.", 4600, 22000, ["Wet Basement", "Crawlspace Moisture", "Bowing Walls"]),
      city("Hilliard", "Ohio", "OH", ["43026"], "Columbus-area clay soils.", "Wet basements and foundation cracks peak after snowmelt.", 4600, 22000, ["Basement Water", "Foundation Cracks"]),
      city("Reynoldsburg", "Ohio", "OH", ["43068"], "Columbus-area clay soils.", "Wet basements and foundation cracks peak after snowmelt.", 4600, 22000, ["Basement Water", "Foundation Cracks"]),
      city("Obetz", "Ohio", "OH", ["43207"], "Columbus-area clay soils.", "Wet basements and foundation cracks peak after snowmelt.", 4600, 22000, ["Basement Water", "Foundation Cracks"]),
      city("Cleveland", "Ohio", "OH", ["44113"], "Lake-effect moisture and older masonry basements.", "Wall seepage and settlement on fill lots are frequent inspection notes.", 5100, 25500, ["Wet Basement", "Bowing Walls", "Uneven Floors"]),
    ],
  },
  {
    state: "Nebraska",
    stateCode: "NE",
    slug: "ne",
    region: "Plains",
    summary: "Omaha’s loess and clay soils produce slab settlement and stoop drop.",
    soilNotes: "Missouri River valley soils compress under load and shift with moisture.",
    costMin: 3500,
    costMax: 16500,
    cities: [
      city("Omaha", "Nebraska", "NE", ["68102"], "Loess and clay.", "Settled slabs, cracked garage floors, and dropped stoops are typical.", 3700, 16200, ["Cracked Slab", "Uneven Floors"]),
    ],
  },
  {
    state: "Georgia",
    stateCode: "GA",
    slug: "ga",
    region: "Southeast clay / crawlspaces",
    summary: "Georgia red clay and humid crawlspaces dominate foundation conversations in the Southeast.",
    soilNotes: "Piedmont clay holds moisture; crawlspaces stay wet through long humid seasons.",
    costMin: 3000,
    costMax: 17000,
    cities: [
      city("Atlanta", "Georgia", "GA", ["30303", "30308", "30345"], "Red clay and vented crawlspaces.", "Musty crawlspaces, sagging floors, and clay-related settlement are the usual findings.", 3100, 16800, ["Crawlspace Moisture", "Uneven Floors", "Cracked Slab"]),
      city("Marietta", "Georgia", "GA", ["30008"], "Atlanta-area red clay.", "Foundation cracks, settlement, and uneven floors are common inspection findings.", 3100, 16800, ["Foundation Cracks", "Settled Foundation", "Uneven Floors"]),
      city("Alpharetta", "Georgia", "GA", ["30004"], "Atlanta-area red clay.", "Foundation cracks, settlement, and bowed walls are common inspection findings.", 3100, 16800, ["Foundation Cracks", "Settled Foundation", "Bowed Walls"]),
    ],
  },
  {
    state: "North Carolina",
    stateCode: "NC",
    slug: "nc",
    region: "Southeast",
    summary: "Carolina clay and crawlspace housing keep encapsulation and piering in demand.",
    soilNotes: "Clay soils plus humid summers keep crawlspaces wet and soils unstable.",
    costMin: 3200,
    costMax: 17500,
    cities: [
      city("Charlotte", "North Carolina", "NC", ["28202", "28212"], "Piedmont clay.", "Uneven floors over crawlspaces and moisture staining on joists are common.", 3600, 17500, ["Uneven Floors", "Crawlspace Moisture"]),
      city("Matthews", "North Carolina", "NC", ["28105"], "Charlotte-area Piedmont clay.", "Foundation cracks, crawlspace moisture, and uneven floors are common.", 3600, 17500, ["Foundation Cracks", "Crawlspace Moisture", "Uneven Floors"]),
      city("Concord", "North Carolina", "NC", ["28027"], "Charlotte-area Piedmont clay.", "Foundation cracks, crawlspace moisture, and settled concrete are common.", 3600, 17500, ["Foundation Cracks", "Crawlspace Moisture", "Settled Concrete"]),
      city("Raleigh", "North Carolina", "NC", ["27601"], "Clay and sandy clay loams.", "Crawlspace humidity and occasional slab cracks after site grading changes.", 3300, 15400, ["Crawlspace Moisture", "Cracked Slab"]),
    ],
  },
  {
    state: "Tennessee",
    stateCode: "TN",
    slug: "tn",
    region: "Southeast / mixed soils",
    summary: "Tennessee mixes limestone, clay, and humid crawlspaces across its major metros.",
    soilNotes: "Clay pockets and slope drainage issues show up as settlement and wet crawlspaces.",
    costMin: 3400,
    costMax: 19000,
    cities: [
      city("Nashville", "Tennessee", "TN", ["37203", "37238"], "Limestone and clay on sloping lots.", "Drainage toward the foundation plus clay movement is a frequent pair.", 3900, 18800, ["Uneven Floors", "Crawlspace Moisture", "Wet Basement"]),
      city("Mt. Juliet", "Tennessee", "TN", ["37122"], "Nashville-area limestone and clay.", "Uneven floors, bowed walls, and foundation cracks are common inspection findings.", 3900, 18800, ["Uneven Floors", "Bowed Walls", "Foundation Cracks"]),
      city("Murfreesboro", "Tennessee", "TN", ["37129"], "Nashville-area limestone and clay.", "Settlement, uneven floors, and foundation cracks are common inspection findings.", 3900, 18800, ["Settled Foundation", "Uneven Floors", "Foundation Cracks"]),
      city("Memphis", "Tennessee", "TN", ["38103"], "Alluvial soils and high humidity.", "Moisture and slab settlement are more common than deep basement issues.", 3500, 14900, ["Cracked Slab", "Crawlspace Moisture"]),
    ],
  },
  {
    state: "Alabama",
    stateCode: "AL",
    slug: "al",
    region: "Southeast",
    summary: "Alabama clay and humid crawlspaces drive encapsulation and piering.",
    soilNotes: "Clay soils and ridge drainage keep crawlspaces wet and additions prone to settlement.",
    costMin: 3100,
    costMax: 15500,
    cities: [
      city("Birmingham", "Alabama", "AL", ["35203"], "Clay ridges and valleys.", "Wet crawlspaces and settled room additions are typical inspection notes.", 3200, 15100, ["Crawlspace Moisture", "Uneven Floors"]),
    ],
  },
  {
    state: "Florida",
    stateCode: "FL",
    slug: "fl",
    region: "Southeast / high water table",
    summary: "Florida’s high water table and sandy fill create moisture and settlement issues even without deep basements.",
    soilNotes: "High groundwater and compressible fill can drop slabs and keep crawlspaces damp.",
    costMin: 2800,
    costMax: 14000,
    cities: [
      city("Jacksonville", "Florida", "FL", ["32202"], "High water table and sandy fill.", "Moisture intrusion and uneven floors are more common than classic basement leaks.", 2800, 12600, ["Uneven Floors", "Crawlspace Moisture"]),
      city("Tampa", "Florida", "FL", ["33602"], "Coastal water table and slab-on-grade housing.", "Drainage, humidity, and settled slabs are the usual scopes.", 3000, 13800, ["Wet Basement", "Uneven Floors"]),
    ],
  },
  {
    state: "South Carolina",
    stateCode: "SC",
    slug: "sc",
    region: "Southeast / coastal",
    summary: "Lowcountry crawlspaces sit close to the water table and stay humid most of the year.",
    soilNotes: "Coastal soils and high groundwater keep crawlspaces wet and soils soft.",
    costMin: 3200,
    costMax: 15000,
    cities: [
      city("Charleston", "South Carolina", "SC", ["29401"], "Lowcountry high water table.", "Encapsulation and helical piers are common sample recommendations.", 3400, 14700, ["Crawlspace Moisture", "Uneven Floors"]),
    ],
  },
  {
    state: "Virginia",
    stateCode: "VA",
    slug: "va",
    region: "Mid-Atlantic",
    summary: "Virginia clay, older basements, and coastal water tables create a mixed repair market.",
    soilNotes: "Clay inland and high water tables on the coast produce both wall pressure and crawlspace moisture.",
    costMin: 3100,
    costMax: 23200,
    cities: [
      city("Richmond", "Virginia", "VA", ["23219", "23230"], "Clay soils and older basements.", "Seepage, wall movement, and settlement often appear on the same inspection.", 4800, 23200, ["Wet Basement", "Bowing Walls", "Uneven Floors"]),
      city("Ashland", "Virginia", "VA", ["23005"], "Richmond-area clay soils.", "Foundation cracks, basement water, and crawlspace moisture are common.", 4800, 23200, ["Foundation Cracks", "Basement Water", "Crawlspace Moisture"]),
      city("Fredericksburg", "Virginia", "VA", ["22407"], "Northern Virginia clay and mixed basement/crawlspace stock.", "Basement water, foundation cracks, and crawlspace moisture are common.", 3100, 23200, ["Basement Water", "Foundation Cracks", "Crawlspace Moisture"]),
      city("Virginia Beach", "Virginia", "VA", ["23451"], "Coastal high water table.", "Crawlspace moisture is the dominant issue even on newer homes.", 3100, 12900, ["Crawlspace Moisture", "Uneven Floors"]),
    ],
  },
  {
    state: "Maryland",
    stateCode: "MD",
    slug: "md",
    region: "Mid-Atlantic",
    summary: "Maryland row-home basements and clay soils keep waterproofing and wall bracing active.",
    soilNotes: "Clay and urban fill load masonry basement walls after heavy rain.",
    costMin: 4800,
    costMax: 25000,
    cities: [
      city("Baltimore", "Maryland", "MD", ["21202"], "Clay and row-home basements.", "Cove-joint leaks and bowing party walls are frequent findings.", 5000, 24800, ["Wet Basement", "Bowing Walls"]),
    ],
  },
  {
    state: "Pennsylvania",
    stateCode: "PA",
    slug: "pa",
    region: "Mid-Atlantic",
    summary: "Pennsylvania masonry basements and hillside lots combine water, wall movement, and settlement.",
    soilNotes: "Clay fill and freeze-thaw stress older stone and block foundations.",
    costMin: 4800,
    costMax: 27000,
    cities: [
      city("Philadelphia", "Pennsylvania", "PA", ["19103"], "Clay fill and masonry basements.", "Leaks, bowing walls, and settled additions are common in older housing.", 5300, 27000, ["Wet Basement", "Bowing Walls", "Uneven Floors"]),
      city("Pittsburgh", "Pennsylvania", "PA", ["15222"], "Hillside lots and aging stone foundations.", "Slope movement and wet basements often show up together.", 4900, 24100, ["Uneven Floors", "Wet Basement", "Bowing Walls"]),
    ],
  },
  {
    state: "Kentucky",
    stateCode: "KY",
    slug: "ky",
    region: "Ohio Valley",
    summary: "Louisville’s river humidity and clay soils affect both slabs and basements.",
    soilNotes: "Clay and river-valley moisture keep waterproofing and piering in demand.",
    costMin: 3800,
    costMax: 19000,
    cities: [
      city("Louisville", "Kentucky", "KY", ["40202"], "Clay and Ohio River humidity.", "Cracked slabs, wet basements, and damp crawlspaces are typical.", 4000, 18600, ["Cracked Slab", "Wet Basement", "Crawlspace Moisture"]),
    ],
  },
  {
    state: "Arkansas",
    stateCode: "AR",
    slug: "ar",
    region: "South / high clay",
    summary: "Central Arkansas expansive clay behaves much like neighboring Texas and Oklahoma soils.",
    soilNotes: "Clay shrink-swell opens slab cracks and drops exterior corners.",
    costMin: 3400,
    costMax: 16000,
    cities: [
      city("Little Rock", "Arkansas", "AR", ["72201"], "Expansive clay.", "Seasonal slab movement and drainage issues are the usual homeowner reports.", 3600, 15900, ["Cracked Slab", "Uneven Floors"]),
    ],
  },
];

export function getStateGuide(slug: string): StateGuide | undefined {
  return STATE_GUIDES.find((s) => s.slug === slug.toLowerCase() || s.stateCode.toLowerCase() === slug.toLowerCase());
}

export function getCityGuide(stateSlug: string, citySlug: string): CityGuide | undefined {
  const state = getStateGuide(stateSlug);
  return state?.cities.find((c) => c.slug === citySlug.toLowerCase());
}

export function findLocationByQuery(query: string): { state?: StateGuide; city?: CityGuide } {
  const q = query.trim().toLowerCase();
  if (!q) return {};
  for (const state of STATE_GUIDES) {
    for (const cityGuide of state.cities) {
      if (cityGuide.zips.includes(q) || cityGuide.city.toLowerCase() === q || cityGuide.slug === q) {
        return { state, city: cityGuide };
      }
    }
    if (state.state.toLowerCase() === q || state.stateCode.toLowerCase() === q) {
      return { state };
    }
  }
  return {};
}
