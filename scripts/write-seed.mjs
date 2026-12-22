import { writeFile } from "node:fs/promises";

const contractors = [
  c("red-clay-pier-slab-dallas", "Red Clay Pier & Slab Co.", "Dallas", "Texas", "TX", "75201", ["Slab Piering", "Helical/Push Piers", "Mudjacking/PolyLevel"], ["Cracked Slab", "Uneven Floors"], 4200, 18500, 25, true, true, true, 4.8, 214, 18, "Sample listing. North Texas clay soils drive slab movement; this crew focuses on interior and exterior piering plus polyurethane leveling for settled driveways and garage slabs."),
  c("trinity-foundation-works-dallas", "Trinity Foundation Works", "Dallas", "Texas", "TX", "75204", ["Helical/Push Piers", "Crawlspace Encapsulation", "French Drains"], ["Uneven Floors", "Crawlspace Moisture"], 3800, 22000, 20, true, false, false, 4.6, 97, 12, "Sample listing. Serves Dallas infill homes with mixed pier systems and crawlspace moisture control where older pier-and-beam additions meet clay fill."),
  c("gulf-coast-slab-houston", "Gulf Coast Slab Stabilizers", "Houston", "Texas", "TX", "77002", ["Slab Piering", "Mudjacking/PolyLevel", "French Drains"], ["Cracked Slab", "Uneven Floors", "Wet Basement"], 4500, 24000, 15, true, true, false, 4.7, 188, 16, "Sample listing. Houston’s high water table and gumbo clay produce both settlement and hydrostatic pressure; listings here typically combine slab piers with drainage corrections."),
  c("bayou-city-waterproof-houston", "Bayou City Waterproofing Co.", "Houston", "Texas", "TX", "77007", ["Basement Waterproofing", "French Drains", "Crawlspace Encapsulation"], ["Wet Basement", "Crawlspace Moisture"], 3200, 16000, 10, true, false, false, 4.5, 76, 9, "Sample listing. Focuses on interior drain tile, sump systems, and crawlspace liners for Gulf Coast humidity and seasonal flooding."),
  c("hill-country-level-austin", "Hill Country Level & Lift", "Austin", "Texas", "TX", "78701", ["Mudjacking/PolyLevel", "Slab Piering", "Helical/Push Piers"], ["Uneven Floors", "Cracked Slab"], 2800, 14500, 12, true, true, true, 4.9, 163, 14, "Sample listing. Central Texas limestone and expansive clay create differential settlement; polyurethane leveling is common on newer slabs, with piers where movement continues."),
  c("capitol-crawlspace-austin", "Capitol Crawlspace Systems", "Austin", "Texas", "TX", "78704", ["Crawlspace Encapsulation", "French Drains", "Basement Waterproofing"], ["Crawlspace Moisture", "Wet Basement"], 3500, 12500, 15, false, false, false, 4.4, 41, 7, "Sample listing. Encapsulates vented crawlspaces common in older Austin bungalows and adds drainage where hillside lots shed water toward the foundation."),
  c("alamo-pier-san-antonio", "Alamo Pier & Foundation", "San Antonio", "Texas", "TX", "78205", ["Helical/Push Piers", "Slab Piering", "Mudjacking/PolyLevel"], ["Cracked Slab", "Uneven Floors"], 4000, 19800, 25, true, true, false, 4.7, 142, 21, "Sample listing. South Texas expansive clay and drought cycles open slab cracks; this sample contractor lists pressed and helical pier options with transferable warranties."),
  c("mission-drain-san-antonio", "Mission Drain & Encapsulation", "San Antonio", "Texas", "TX", "78212", ["French Drains", "Crawlspace Encapsulation", "Basement Waterproofing"], ["Crawlspace Moisture", "Wet Basement"], 2900, 11800, 10, true, false, false, 4.3, 58, 8, "Sample listing. Addresses poor lot drainage and humid crawlspaces in older San Antonio neighborhoods with clay soils."),
  c("panther-city-foundation-fort-worth", "Panther City Foundation Repair", "Fort Worth", "Texas", "TX", "76102", ["Slab Piering", "Helical/Push Piers", "French Drains"], ["Cracked Slab", "Uneven Floors"], 4100, 17600, 20, true, true, true, 4.8, 121, 15, "Sample listing. Fort Worth’s clay prairie soils produce stair-step brick cracks and sloping floors; piering plus drainage is the typical scope."),
  c("red-river-foundation-okc", "Red River Foundation Co.", "Oklahoma City", "Oklahoma", "OK", "73102", ["Slab Piering", "Helical/Push Piers", "Mudjacking/PolyLevel"], ["Cracked Slab", "Uneven Floors"], 3900, 17200, 20, true, true, false, 4.6, 109, 13, "Sample listing. Oklahoma expansive clay and freeze-thaw cycles drive seasonal slab movement across the metro."),
  c("tulsa-basement-shield", "Tulsa Basement Shield", "Tulsa", "Oklahoma", "OK", "74103", ["Basement Waterproofing", "French Drains", "Crawlspace Encapsulation"], ["Wet Basement", "Bowing Walls", "Crawlspace Moisture"], 4800, 21000, 15, true, true, true, 4.7, 88, 11, "Sample listing. Older Tulsa basements see seepage and occasional wall bowing after heavy plains rainfall."),
  c("wichita-clay-stabilizers", "Wichita Clay Stabilizers", "Wichita", "Kansas", "KS", "67202", ["Helical/Push Piers", "Slab Piering", "Mudjacking/PolyLevel"], ["Uneven Floors", "Cracked Slab"], 3600, 15800, 18, true, false, false, 4.5, 64, 10, "Sample listing. South-central Kansas clay soils shrink and swell with drought and storm cycles."),
  c("kc-heartland-piers", "Heartland Pier Partners", "Kansas City", "Missouri", "MO", "64106", ["Slab Piering", "Helical/Push Piers", "Basement Waterproofing"], ["Cracked Slab", "Wet Basement", "Bowing Walls"], 5200, 26000, 25, true, true, true, 4.8, 201, 19, "Sample listing. Kansas City combines expansive clay with full basements, so listings often mix piering and waterproofing scopes."),
  c("missouri-wall-brace-kc", "Missouri Wall & Drain Co.", "Kansas City", "Missouri", "MO", "64111", ["Basement Waterproofing", "French Drains", "Crawlspace Encapsulation"], ["Bowing Walls", "Wet Basement"], 5500, 28000, 20, true, false, false, 4.6, 93, 14, "Sample listing. Carbon-fiber and steel wall bracing plus interior drainage for clay-loaded basement walls."),
  c("gateway-foundation-stlouis", "Gateway Foundation Repair", "St. Louis", "Missouri", "MO", "63101", ["Helical/Push Piers", "Basement Waterproofing", "Mudjacking/PolyLevel"], ["Uneven Floors", "Wet Basement", "Bowing Walls"], 5000, 24500, 25, true, true, false, 4.7, 176, 22, "Sample listing. St. Louis brick homes on clay and fill frequently need piering, wall stabilization, and basement water control."),
  c("lakeshore-level-chicago", "Lakeshore Level & Drain", "Chicago", "Illinois", "IL", "60601", ["Basement Waterproofing", "French Drains", "Mudjacking/PolyLevel"], ["Wet Basement", "Uneven Floors"], 4700, 23000, 15, true, true, true, 4.6, 154, 17, "Sample listing. Chicago’s high water table and clay till keep basement seepage and settled slabs in steady demand."),
  c("prairie-pier-chicago", "Prairie Pier Chicago", "Chicago", "Illinois", "IL", "60614", ["Helical/Push Piers", "Slab Piering", "Crawlspace Encapsulation"], ["Cracked Slab", "Crawlspace Moisture"], 4300, 20500, 20, false, false, false, 4.4, 52, 8, "Sample listing. Helical piers for tight urban lots and crawlspace encapsulation for older bungalows."),
  c("indy-crossroads-foundation", "Crossroads Foundation Co.", "Indianapolis", "Indiana", "IN", "46204", ["Slab Piering", "Basement Waterproofing", "French Drains"], ["Cracked Slab", "Wet Basement"], 4400, 19800, 18, true, true, false, 4.5, 81, 12, "Sample listing. Central Indiana clay and seasonal groundwater affect both slabs and basements."),
  c("scioto-waterproof-columbus", "Scioto Waterproofing", "Columbus", "Ohio", "OH", "43215", ["Basement Waterproofing", "French Drains", "Crawlspace Encapsulation"], ["Wet Basement", "Bowing Walls", "Crawlspace Moisture"], 4600, 22000, 15, true, true, true, 4.7, 133, 16, "Sample listing. Columbus clay soils and freeze-thaw cycles drive basement leaks and crawlspace humidity."),
  c("cuyahoga-foundation-cleveland", "Cuyahoga Foundation & Drain", "Cleveland", "Ohio", "OH", "44113", ["Helical/Push Piers", "Basement Waterproofing", "French Drains"], ["Uneven Floors", "Wet Basement", "Bowing Walls"], 5100, 25500, 20, true, false, false, 4.6, 118, 20, "Sample listing. Lake-effect moisture and older masonry basements make drainage and wall repair common scopes."),
  c("plains-pier-omaha", "Plains Pier & Level", "Omaha", "Nebraska", "NE", "68102", ["Slab Piering", "Helical/Push Piers", "Mudjacking/PolyLevel"], ["Cracked Slab", "Uneven Floors"], 3700, 16200, 20, true, true, false, 4.5, 70, 11, "Sample listing. Missouri River valley loess and clay produce settlement in Omaha slabs and stoops."),
  c("peachtree-foundation-atlanta", "Peachtree Foundation Repair", "Atlanta", "Georgia", "GA", "30303", ["Crawlspace Encapsulation", "Helical/Push Piers", "French Drains"], ["Crawlspace Moisture", "Uneven Floors", "Cracked Slab"], 3400, 16800, 15, true, true, true, 4.8, 192, 14, "Sample listing. Atlanta’s red clay and humid crawlspaces are the dominant foundation issues in this sample market."),
  c("piedmont-encapsulate-atlanta", "Piedmont Encapsulation Co.", "Atlanta", "Georgia", "GA", "30308", ["Crawlspace Encapsulation", "French Drains", "Basement Waterproofing"], ["Crawlspace Moisture", "Wet Basement"], 3100, 13200, 12, true, false, false, 4.4, 67, 9, "Sample listing. Closed-crawlspace conversions with dehumidification for Piedmont humidity."),
  c("queen-city-piers-charlotte", "Queen City Pier & Level", "Charlotte", "North Carolina", "NC", "28202", ["Helical/Push Piers", "Crawlspace Encapsulation", "Mudjacking/PolyLevel"], ["Uneven Floors", "Crawlspace Moisture"], 3600, 17500, 18, true, true, false, 4.6, 101, 13, "Sample listing. Charlotte’s clay soils and crawlspace housing stock drive piering and encapsulation work."),
  c("raleigh-oak-foundation", "Oak City Foundation Systems", "Raleigh", "North Carolina", "NC", "27601", ["Crawlspace Encapsulation", "French Drains", "Slab Piering"], ["Crawlspace Moisture", "Cracked Slab"], 3300, 15400, 15, true, true, true, 4.7, 90, 10, "Sample listing. Triangle-area crawlspaces stay wet through long humid seasons; drainage and encapsulation are typical first steps."),
  c("music-city-foundation-nashville", "Music City Foundation Repair", "Nashville", "Tennessee", "TN", "37203", ["Helical/Push Piers", "Crawlspace Encapsulation", "Basement Waterproofing"], ["Uneven Floors", "Crawlspace Moisture", "Wet Basement"], 3900, 18800, 20, true, true, false, 4.6, 112, 15, "Sample listing. Nashville limestone and clay create both settlement and wet crawlspaces on sloping lots."),
  c("bluff-city-drain-memphis", "Bluff City Drain & Pier", "Memphis", "Tennessee", "TN", "38103", ["French Drains", "Slab Piering", "Crawlspace Encapsulation"], ["Cracked Slab", "Crawlspace Moisture"], 3500, 14900, 12, false, false, false, 4.3, 39, 6, "Sample listing. Mississippi River humidity and alluvial soils keep drainage and slab repairs in demand."),
  c("birmingham-ridge-foundation", "Ridge Line Foundation Birmingham", "Birmingham", "Alabama", "AL", "35203", ["Crawlspace Encapsulation", "Helical/Push Piers", "French Drains"], ["Crawlspace Moisture", "Uneven Floors"], 3200, 15100, 15, true, true, false, 4.5, 73, 11, "Sample listing. Birmingham’s ridges and clay soils produce wet crawlspaces and settled additions."),
  c("first-coast-level-jacksonville", "First Coast Level & Dry", "Jacksonville", "Florida", "FL", "32202", ["Mudjacking/PolyLevel", "French Drains", "Crawlspace Encapsulation"], ["Uneven Floors", "Crawlspace Moisture", "Wet Basement"], 2800, 12600, 10, true, false, false, 4.4, 61, 8, "Sample listing. High water tables and sandy fill over clay lenses cause settlement and moisture intrusion."),
  c("tampa-bay-waterproof", "Tampa Bay Waterproof Co.", "Tampa", "Florida", "FL", "33602", ["Basement Waterproofing", "French Drains", "Mudjacking/PolyLevel"], ["Wet Basement", "Uneven Floors"], 3000, 13800, 10, true, true, true, 4.6, 84, 9, "Sample listing. Coastal humidity, high water tables, and slab-on-grade homes drive drainage and leveling work."),
  c("lowcountry-encapsulate-charleston", "Lowcountry Encapsulation", "Charleston", "South Carolina", "SC", "29401", ["Crawlspace Encapsulation", "French Drains", "Helical/Push Piers"], ["Crawlspace Moisture", "Uneven Floors"], 3400, 14700, 12, true, true, false, 4.5, 55, 8, "Sample listing. Lowcountry crawlspaces sit near the water table; encapsulation and helical piers are common sample scopes."),
  c("james-river-foundation-richmond", "James River Foundation Co.", "Richmond", "Virginia", "VA", "23219", ["Basement Waterproofing", "Helical/Push Piers", "French Drains"], ["Wet Basement", "Bowing Walls", "Uneven Floors"], 4800, 23200, 20, true, true, true, 4.7, 126, 17, "Sample listing. Richmond’s clay soils and older basements combine seepage, wall movement, and settlement."),
  c("tidewater-crawl-vb", "Tidewater Crawlspace Systems", "Virginia Beach", "Virginia", "VA", "23451", ["Crawlspace Encapsulation", "French Drains", "Mudjacking/PolyLevel"], ["Crawlspace Moisture", "Uneven Floors"], 3100, 12900, 12, true, false, false, 4.4, 48, 7, "Sample listing. Coastal high water tables keep crawlspaces damp even on newer slabs and raised foundations."),
  c("baltimore-harbor-waterproof", "Harbor Waterproof & Brace", "Baltimore", "Maryland", "MD", "21202", ["Basement Waterproofing", "French Drains", "Crawlspace Encapsulation"], ["Wet Basement", "Bowing Walls"], 5000, 24800, 15, true, true, false, 4.6, 99, 14, "Sample listing. Row-home basements in Baltimore frequently need interior drainage and wall stabilization."),
  c("liberty-foundation-philly", "Liberty Foundation & Drain", "Philadelphia", "Pennsylvania", "PA", "19103", ["Basement Waterproofing", "Helical/Push Piers", "French Drains"], ["Wet Basement", "Bowing Walls", "Uneven Floors"], 5300, 27000, 20, true, true, true, 4.7, 147, 21, "Sample listing. Philadelphia masonry basements and clay fill produce leaks, bowing walls, and settled party-wall additions."),
  c("three-rivers-piers-pittsburgh", "Three Rivers Pier Co.", "Pittsburgh", "Pennsylvania", "PA", "15222", ["Helical/Push Piers", "Basement Waterproofing", "French Drains"], ["Uneven Floors", "Wet Basement", "Bowing Walls"], 4900, 24100, 25, true, true, false, 4.6, 108, 16, "Sample listing. Hillside Pittsburgh lots combine slope movement, wet basements, and aging stone foundations."),
  c("falls-city-foundation-louisville", "Falls City Foundation Repair", "Louisville", "Kentucky", "KY", "40202", ["Slab Piering", "Basement Waterproofing", "Crawlspace Encapsulation"], ["Cracked Slab", "Wet Basement", "Crawlspace Moisture"], 4000, 18600, 18, true, false, false, 4.5, 69, 10, "Sample listing. Ohio River humidity and clay soils affect both slabs and basements in Louisville."),
  c("arkansas-clay-piers-littlerock", "Arkansas Clay Pier Co.", "Little Rock", "Arkansas", "AR", "72201", ["Helical/Push Piers", "Slab Piering", "French Drains"], ["Cracked Slab", "Uneven Floors"], 3600, 15900, 15, true, true, false, 4.4, 57, 9, "Sample listing. Central Arkansas expansive clay produces seasonal slab movement similar to neighboring Texas and Oklahoma markets."),
  c("overland-park-level", "Overland Park Level & Dry", "Overland Park", "Kansas", "KS", "66204", ["Mudjacking/PolyLevel", "Basement Waterproofing", "French Drains"], ["Uneven Floors", "Wet Basement"], 3800, 17400, 12, true, false, false, 4.5, 62, 8, "Sample listing. Johnson County clay and full basements create combined leveling and waterproofing demand."),
  c("springfield-capitol-foundation", "Capitol Clay Foundation", "Springfield", "Illinois", "IL", "62701", ["Slab Piering", "Crawlspace Encapsulation", "French Drains"], ["Cracked Slab", "Crawlspace Moisture"], 3400, 14800, 15, false, false, false, 4.2, 28, 5, "Sample listing. Central Illinois clay and older crawlspaces round out the Midwest sample coverage."),
];

function c(slug, name, city, state, stateCode, zip, specialties, problemTypes, costMin, costMax, warranty, verified, featured, exclusive, rating, reviews, years, about) {
  const phone = `(555) ${String(100 + (slug.length % 800)).padStart(3, "0")}-${String(1000 + (name.length * 17) % 9000).padStart(4, "0")}`;
  return {
    slug,
    name,
    city,
    state,
    state_code: stateCode,
    zip,
    phone,
    website: `https://example.com/${slug}`,
    email: `hello@${slug}.example`,
    specialties,
    problem_types: problemTypes,
    cost_min: costMin,
    cost_max: costMax,
    warranty_years: warranty,
    licensed: true,
    insured: true,
    verified,
    featured,
    exclusive_city_sponsor: exclusive,
    rating,
    review_count: reviews,
    years_in_business: years,
    about,
    sample: true,
  };
}

function sqlString(value) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

const values = contractors
  .map((row) => {
    return `(${[
      sqlString(row.slug),
      sqlString(row.name),
      sqlString(row.city),
      sqlString(row.state),
      sqlString(row.state_code),
      sqlString(row.zip),
      sqlString(row.phone),
      sqlString(row.website),
      sqlString(row.email),
      sqlString(JSON.stringify(row.specialties)) + "::jsonb",
      sqlString(JSON.stringify(row.problem_types)) + "::jsonb",
      row.cost_min,
      row.cost_max,
      row.warranty_years,
      row.licensed,
      row.insured,
      row.verified,
      row.featured,
      row.exclusive_city_sponsor,
      row.rating,
      row.review_count,
      row.years_in_business,
      sqlString(row.about),
      row.sample,
    ].join(", ")})`;
  })
  .join(",\n");

const sql = `-- Sample contractor listings for LevelLine Pros. All rows are fictional sample data.
insert into contractors (
  slug, name, city, state, state_code, zip, phone, website, email,
  specialties, problem_types, cost_min, cost_max, warranty_years,
  licensed, insured, verified, featured, exclusive_city_sponsor,
  rating, review_count, years_in_business, about, sample
) values
${values}
on conflict (slug) do nothing;
`;

await writeFile("migrations/002_seed.sql", sql);
await writeFile("src/data/contractors.sample.json", JSON.stringify(contractors, null, 2));
console.log(`wrote ${contractors.length} sample contractors`);
