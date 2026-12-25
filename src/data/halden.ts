// Halden Bench Book — single source of truth.
// Every number rendered anywhere (entrance, table, compare, PDP, explorer,
// cart, FAQ) reads from these records. Copy never restates a field.
// Decisions (resolving RESEARCH.md §9):
//  - Calibres: Halden codes with the bought-in base movement disclosed.
//  - Accuracy defined ONCE in CLAIMS: mean of five positions within ±4 s/day,
//    with a separate, wider expected on-wrist range.
//  - Reference scheme H.<caseØ>.<family seq>, stable forever. Case size is
//    not a variant — each diameter is its own reference.
//  - Strap is the only variant axis (type + length S/M/L) with explicit
//    price deltas; base price = cheapest strap. No compare-at, no promo.
//  - Service price published; Apex is a numbered edition, sold out/waitlist.

export type Family = "automatic" | "chronograph" | "dress";
export type WaterGuidance = "splash" | "swim" | "dive";

export interface StrapOption {
  id: string; label: string; material: string; colour: string;
  kind: "leather" | "bracelet" | "canvas" | "rubber";
  delta: number; // USD added to base price
  lugWidthMm: number; taperMm: number; buckle: string;
  lengths: { S: string; M: string; L: string }; // wrist circumference range served
}
export interface Reference {
  ref: string; name: string; slug: string; family: Family; complication: string;
  blurb: string; description: string;
  caseMm: number; lugToLugMm: number; thicknessMm: number; thicknessNoGlassMm: number;
  lugWidthMm: number; weightG: number; caseMaterial: string; caseFinish: string;
  crystalFront: string; crystalBack: string; crown: string;
  dialColour: string; dialFinish: string; indices: string; lume: string;
  calibre: { code: string; base: string; type: string; jewels: number; frequencyVph: number; hacking: boolean; reserveH: number };
  waterM: number; waterGuidance: WaterGuidance; waterNote: string;
  straps: StrapOption[]; price: number; // base = included strap
  strapImages?: Record<string, { src: string; caption: string }>; // photographed strap, or honest detail
  focus?: string; // object-position for card crops
  status: { kind: "in-stock" | "batch" | "sold-out"; qty?: number; batchDate?: string; editionSize?: number };
  warrantyYears: number; serviceInterval: string; servicePrice: number;
  image: string; imageAlt: string; rating: number; reviews: number;
  gallery: { src: string; caption: string }[];
}

export const CLAIMS = {
  regulationPositions: 5,
  accuracy: "Mean daily rate within ±4 seconds a day, averaged across five positions on the timing machine before casing.",
  accuracyOnWrist: "On the wrist, expect roughly −6 to +10 seconds a day depending on position, temperature and state of wind. The signed regulation record in the box shows your watch's five measured rates.",
  warrantyYears: 5,
  returnsDays: 60,
  shipNote: "Insured shipping included worldwide, duties prepaid in the US, UK and EU. Ships in 2 working days from the bench.",
  serviceFrom: 290,
  factLine: "Regulated in five positions · 5-year warranty · Insured shipping included",
  contact: { email: "bench@halden.example", phone: "+44 20 7946 0018", address: "Halden Watch Co., Unit 4, Foundry Yard, Clerkenwell, London EC1", hours: "Mon–Fri, 9:00–17:30 GMT" },
};

const L = (S: string, M: string, L: string) => ({ S, M, L });
const leather = (id: string, colour: string, delta: number, lug: number, taper: number, material = "Vegetable-tanned calf leather"): StrapOption =>
  ({ id, label: `${colour} leather`, material, colour, kind: "leather", delta, lugWidthMm: lug, taperMm: taper, buckle: "Brushed steel pin buckle", lengths: L("140–160mm wrist", "155–185mm wrist", "180–210mm wrist") });
const bracelet = (delta: number, lug: number): StrapOption =>
  ({ id: "bracelet", label: "Steel bracelet", material: "316L stainless steel, solid links, screw pins", colour: "Brushed steel", kind: "bracelet", delta, lugWidthMm: lug, taperMm: lug - 4, buckle: "Milled folding clasp, 3 micro-adjust holes", lengths: L("Sized to 140–160mm", "Sized to 155–185mm", "Sized to 180–210mm") });
const canvas = (id: string, colour: string, delta: number, lug: number): StrapOption =>
  ({ id, label: `${colour} canvas`, material: "Waxed cotton canvas, leather-lined", colour, kind: "canvas", delta, lugWidthMm: lug, taperMm: lug - 2, buckle: "Brushed steel pin buckle", lengths: L("140–165mm wrist", "160–190mm wrist", "185–210mm wrist") });
const rubber = (delta: number, lug: number): StrapOption =>
  ({ id: "rubber", label: "Black rubber", material: "FKM rubber, fitted end-links", colour: "Black", kind: "rubber", delta, lugWidthMm: lug, taperMm: lug - 2, buckle: "Brushed steel pin buckle", lengths: L("140–165mm wrist", "160–190mm wrist", "185–210mm wrist") });

const blueGallery = (front: string, frontCap: string) => [
  { src: front, caption: frontCap },
  { src: "/img/hd-detail-dial.webp", caption: "Dial macro — blue lacquer, applied indices" },
  { src: "/img/hd-detail-case.webp", caption: "Case side — brushed flank, polished bezel edge" },
  { src: "/img/hd-wrist.webp", caption: "On wrist — 170mm circumference" },
  { src: "/img/hd-movement-reg.webp", caption: "Movement macro — balance, jewels and gear train" },
  { src: "/img/hd-strap.webp", caption: "Brown calf strap, saddle-stitched" },
];
const soloGallery = (front: string, frontCap: string, strapCap: string) => [
  { src: front, caption: frontCap },
  { src: "/img/hd-strap-detail2.webp", caption: strapCap },
  { src: "/img/hd-workshop.webp", caption: "Regulated by hand at the Clerkenwell bench" },
];

export const REFERENCES: Reference[] = [
  {
    ref: "H.40.01", name: "Meridian", slug: "meridian-40", family: "automatic", complication: "Three-hand",
    blurb: "The reference the bench is judged by: a 40mm blue-lacquer automatic, regulated in five positions and signed by the watchmaker who timed it.",
    description: "Meridian is Halden's core watch. The case is brushed on the flanks and polished only where light should catch — the bezel edge and the chamfered lugs. The dial is lacquered in layers over a brass blank, which is why the blue deepens rather than flattens in low light. There is no date window — the dial is left unbroken, and the calibre is built in no-date form to match. Inside, calibre H-101 is regulated in five positions before casing; the signed record of those five rates travels in the box.",
    caseMm: 40, lugToLugMm: 47.0, thicknessMm: 11.2, thicknessNoGlassMm: 10.4, lugWidthMm: 20, weightG: 68,
    caseMaterial: "316L stainless steel", caseFinish: "Brushed flanks, polished bezel and lug chamfers",
    crystalFront: "Sapphire, anti-reflective both sides", crystalBack: "Sapphire display back", crown: "Screw-down, signed",
    dialColour: "Deep blue", dialFinish: "Layered lacquer", indices: "Applied, polished", lume: "Swiss Super-LumiNova BGW9 on hands",
    calibre: { code: "H-101", base: "Sellita SW200-1, elaboré grade, Halden-regulated", type: "Automatic, no date", jewels: 26, frequencyVph: 28800, hacking: true, reserveH: 38 },
    waterM: 100, waterGuidance: "swim", waterNote: "100m — swim and shower in it; not a dive watch.",
    straps: [leather("brown-leather", "Brown", 0, 20, 18), bracelet(160, 20), canvas("olive-canvas", "Olive", 20, 20)],
    price: 899, status: { kind: "in-stock", qty: 34 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 320,
    image: "/img/hd-product-meridian.webp", imageAlt: "Halden Meridian H.40.01, blue dial on steel bracelet", rating: 4.9, reviews: 412,
    gallery: blueGallery("/img/hd-product-meridian.webp", "Ref. H.40.01 on the steel bracelet"),
  },
  {
    ref: "H.36.01", name: "Meridian 36", slug: "meridian-36", family: "automatic", complication: "Three-hand",
    blurb: "The same blue lacquer and H-101 calibre in a 36mm case with a 43.5mm lug-to-lug — the classic proportion, not a scaled-down afterthought.",
    description: "Meridian 36 shares its dial, hands and calibre with H.40.01, in a case drawn separately rather than shrunk: shorter lugs, a slimmer bezel, the same 20mm strap fitting so straps move between the two. On wrists under 160mm this is usually the balanced choice — the explorer below will tell you plainly.",
    caseMm: 36, lugToLugMm: 43.5, thicknessMm: 10.8, thicknessNoGlassMm: 10.0, lugWidthMm: 20, weightG: 58,
    caseMaterial: "316L stainless steel", caseFinish: "Brushed flanks, polished bezel and lug chamfers",
    crystalFront: "Sapphire, anti-reflective both sides", crystalBack: "Sapphire display back", crown: "Screw-down, signed",
    dialColour: "Deep blue", dialFinish: "Layered lacquer", indices: "Applied, polished", lume: "Swiss Super-LumiNova BGW9 on hands",
    calibre: { code: "H-101", base: "Sellita SW200-1, elaboré grade, Halden-regulated", type: "Automatic", jewels: 26, frequencyVph: 28800, hacking: true, reserveH: 38 },
    waterM: 100, waterGuidance: "swim", waterNote: "100m — swim and shower in it; not a dive watch.",
    straps: [leather("brown-leather", "Brown", 0, 20, 18), bracelet(160, 20)],
    price: 849, status: { kind: "in-stock", qty: 21 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 320,
    image: "/img/hd-meridian36.webp", imageAlt: "Halden Meridian 36 H.36.01, blue dial on brown leather", rating: 4.9, reviews: 186,
    gallery: blueGallery("/img/hd-meridian36.webp", "Ref. H.36.01 on brown calf leather"),
  },
  {
    ref: "H.36.02", name: "Field", slug: "field-36", family: "automatic", complication: "Three-hand, no date",
    blurb: "A 36mm field watch with a matte black dial, gilt indices and no date window to break the symmetry. 100m, sapphire, canvas as standard.",
    description: "Field is the watch we lend to people who say they don't wear watches. Matte dial, printed gilt indices, a handset you can read at arm's length in poor light, and nothing else competing for attention. The H-102 calibre has no date mechanism at all — fewer parts, a cleaner dial, and a crown position that only does one job.",
    caseMm: 36, lugToLugMm: 44.0, thicknessMm: 10.5, thicknessNoGlassMm: 9.8, lugWidthMm: 18, weightG: 52,
    caseMaterial: "316L stainless steel", caseFinish: "Fully brushed, bead-blasted bezel",
    crystalFront: "Sapphire, anti-reflective underside", crystalBack: "Solid steel, engraved", crown: "Screw-down, oversized",
    dialColour: "Matte black", dialFinish: "Fine-grain matte", indices: "Printed, gilt", lume: "Swiss Super-LumiNova Old Radium tone",
    calibre: { code: "H-102", base: "Miyota 9039, Halden-regulated", type: "Automatic, no date", jewels: 24, frequencyVph: 28800, hacking: true, reserveH: 42 },
    waterM: 100, waterGuidance: "swim", waterNote: "100m — swim and shower in it; not a dive watch.",
    straps: [canvas("olive-canvas", "Olive", 0, 18), leather("tan-leather", "Tan", 40, 18, 16), bracelet(140, 18)],
    price: 649, status: { kind: "in-stock", qty: 47 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 290,
    image: "/img/hd-product-field.webp", imageAlt: "Halden Field H.36.02, black dial on olive canvas", rating: 4.8, reviews: 268,
    gallery: soloGallery("/img/hd-product-field.webp", "Ref. H.36.02 on olive canvas", "Strap detail — waxed canvas, leather-lined"),
  },
  {
    ref: "H.42.02", name: "Atlas", slug: "atlas-42", family: "automatic", complication: "Three-hand, no date",
    blurb: "The Field architecture at 42mm with 200m of water resistance and a fitted rubber option — for larger wrists and actual water.",
    description: "Atlas takes the Field dial and handset into a 42mm case with a thicker crystal, double gaskets and 200m rating. It is the only Halden we will tell you to dive in. Lug-to-lug is 49.5mm, so check the explorer honestly: below a 165mm wrist this will read bold to edge.",
    caseMm: 42, lugToLugMm: 49.5, thicknessMm: 12.6, thicknessNoGlassMm: 11.7, lugWidthMm: 22, weightG: 84,
    caseMaterial: "316L stainless steel", caseFinish: "Fully brushed, bead-blasted bezel",
    crystalFront: "Sapphire 2.2mm, anti-reflective underside", crystalBack: "Solid steel, engraved", crown: "Screw-down, oversized, guarded",
    dialColour: "Matte black", dialFinish: "Fine-grain matte", indices: "Printed, gilt", lume: "Swiss Super-LumiNova Old Radium tone",
    calibre: { code: "H-102", base: "Miyota 9039, Halden-regulated", type: "Automatic, no date", jewels: 24, frequencyVph: 28800, hacking: true, reserveH: 42 },
    waterM: 200, waterGuidance: "dive", waterNote: "200m — recreational diving, snorkelling, everything short of saturation work.",
    straps: [canvas("olive-canvas", "Olive", 0, 22), rubber(60, 22), bracelet(170, 22)],
    price: 999, status: { kind: "in-stock", qty: 18 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 290,
    image: "/img/hd-crop-atlas.webp", imageAlt: "Halden Atlas H.42.02, black dial on olive canvas", rating: 4.7, reviews: 183,
    gallery: soloGallery("/img/hd-crop-atlas.webp", "Ref. H.42.02 on olive canvas", "Strap detail — waxed canvas, leather-lined"),
  },
  {
    ref: "H.40.05", name: "North GMT", slug: "north-gmt-40", family: "automatic", complication: "GMT, second time zone",
    blurb: "A cream-dial traveller with a blued GMT hand and a 56-hour reserve. The second time zone sets independently, in one-hour jumps.",
    description: "North is for people who cross time zones more often than they cross town. The GMT hand is heat-blued steel — coloured by temperature, not paint — and the local hour jumps forwards or backwards without stopping the watch. Cream dial, tan strap, and a case that stays under a cuff at 11.8mm.",
    caseMm: 40, lugToLugMm: 47.5, thicknessMm: 11.8, thicknessNoGlassMm: 11.0, lugWidthMm: 20, weightG: 71,
    caseMaterial: "316L stainless steel", caseFinish: "Brushed flanks, polished bezel",
    crystalFront: "Sapphire, anti-reflective both sides", crystalBack: "Sapphire display back", crown: "Screw-down, signed",
    dialColour: "Warm cream", dialFinish: "Matte lacquer", indices: "Applied, polished", lume: "Swiss Super-LumiNova BGW9",
    calibre: { code: "H-105", base: "Sellita SW330-2, Halden-regulated", type: "Automatic GMT", jewels: 25, frequencyVph: 28800, hacking: true, reserveH: 56 },
    waterM: 100, waterGuidance: "swim", waterNote: "100m — swim and shower in it; not a dive watch.",
    straps: [leather("tan-leather", "Tan", 0, 20, 18), leather("brown-leather", "Brown", 0, 20, 18), bracelet(160, 20)],
    price: 1249, status: { kind: "batch", qty: 9, batchDate: "12 January 2027" }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 380,
    image: "/img/hd-crop-north.webp", imageAlt: "Halden North GMT H.40.05, cream dial, blued GMT hand, tan strap", rating: 4.9, reviews: 97,
    gallery: soloGallery("/img/hd-crop-north.webp", "Ref. H.40.05 on tan calf leather", "Strap detail — saddle-stitched calf"),
  },
  {
    ref: "H.41.03", name: "Vector Chronograph", slug: "vector-chronograph-41", family: "chronograph", complication: "Chronograph",
    blurb: "A 41mm grey-dial chronograph with a column-wheel movement, perforated racing strap and pushers you can feel engage.",
    description: "Vector's calibre H-201 is a column-wheel chronograph: the pushers travel a short, definite distance and the central seconds hand starts without the shudder of a cam-actuated movement. The dial is galvanic grey with recessed sub-dials, so the three registers read as architecture rather than print.",
    caseMm: 41, lugToLugMm: 48.0, thicknessMm: 13.5, thicknessNoGlassMm: 12.6, lugWidthMm: 20, weightG: 92,
    caseMaterial: "316L stainless steel", caseFinish: "Brushed case, polished pusher collars",
    crystalFront: "Sapphire, anti-reflective both sides", crystalBack: "Sapphire display back", crown: "Push-in, signed; pump pushers",
    dialColour: "Galvanic grey", dialFinish: "Recessed snailed sub-dials", indices: "Applied, polished", lume: "Swiss Super-LumiNova BGW9",
    calibre: { code: "H-201", base: "Sellita SW510, column-wheel, Halden-regulated", type: "Automatic chronograph", jewels: 27, frequencyVph: 28800, hacking: true, reserveH: 48 },
    waterM: 100, waterGuidance: "swim", waterNote: "100m — swim in it; do not operate pushers underwater.",
    straps: [leather("black-racing", "Black perforated", 0, 20, 18, "Perforated calf leather"), bracelet(180, 20)],
    price: 1499, status: { kind: "in-stock", qty: 14 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 460,
    image: "/img/hd-product-chronograph.webp", imageAlt: "Halden Vector Chronograph H.41.03, grey dial, perforated black strap", rating: 4.9, reviews: 231,
    gallery: soloGallery("/img/hd-product-chronograph.webp", "Ref. H.41.03 on perforated calf", "Strap detail — saddle-stitched calf"),
  },
  {
    ref: "H.40.03", name: "Apex Chronograph", slug: "apex-chronograph-40", family: "chronograph", complication: "Chronograph, hand-finished",
    blurb: "The Vector architecture at 40mm, hand-finished by the senior watchmaker and capped at 300 numbered pieces. The first edition has sold out.",
    description: "Apex is what happens when one watchmaker is given the chronograph bench for a season: bridges bevelled by hand, screws heat-blued, the regulator index engraved rather than printed. Three hundred numbered pieces; the edition is sold out and the waitlist is the honest route to the second run.",
    caseMm: 40, lugToLugMm: 47.0, thicknessMm: 13.1, thicknessNoGlassMm: 12.2, lugWidthMm: 20, weightG: 88,
    caseMaterial: "316L stainless steel", caseFinish: "Brushed case, hand-polished chamfers",
    crystalFront: "Sapphire, anti-reflective both sides", crystalBack: "Sapphire display back, numbered", crown: "Push-in, signed; pump pushers",
    dialColour: "Galvanic grey", dialFinish: "Recessed snailed sub-dials", indices: "Applied, hand-polished", lume: "Swiss Super-LumiNova BGW9",
    calibre: { code: "H-301", base: "Sellita SW510 base, hand-finished and regulated at Halden", type: "Automatic chronograph", jewels: 27, frequencyVph: 28800, hacking: true, reserveH: 48 },
    waterM: 100, waterGuidance: "swim", waterNote: "100m — swim in it; do not operate pushers underwater.",
    straps: [leather("black-racing", "Black perforated", 0, 20, 18, "Perforated calf leather"), bracelet(180, 20)],
    price: 1899, status: { kind: "sold-out", editionSize: 300 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 460,
    image: "/img/hd-crop-apex.webp", imageAlt: "Halden Apex Chronograph H.40.03, grey dial", rating: 5.0, reviews: 64,
    gallery: soloGallery("/img/hd-crop-apex.webp", "Ref. H.40.03 — edition of 300, sold out", "Strap detail — saddle-stitched calf"),
  },
  {
    ref: "H.38.04", name: "Linea", slug: "linea-38", family: "dress", complication: "Hand-wound",
    blurb: "A 38mm silver-dial dress watch, hand-wound, 9.4mm thin. Winding it each morning is the point, not a compromise.",
    description: "Linea is hand-wound because a rotor would make it thicker and a date window would make it busier. Silver dial, baton indices, no date window to break the symmetry, and a case profile that slides under any cuff made. The H-401 movement is visible through the back — hand-wound movements are the ones worth looking at.",
    caseMm: 38, lugToLugMm: 45.0, thicknessMm: 9.4, thicknessNoGlassMm: 8.6, lugWidthMm: 19, weightG: 49,
    caseMaterial: "316L stainless steel", caseFinish: "Polished bezel, brushed case band",
    crystalFront: "Sapphire, anti-reflective underside", crystalBack: "Sapphire display back", crown: "Push-in, fluted",
    dialColour: "Silver", dialFinish: "Sunray-brushed", indices: "Applied batons, polished", lume: "None — dress reference",
    calibre: { code: "H-401", base: "ETA 7001, Halden-regulated", type: "Hand-wound", jewels: 17, frequencyVph: 21600, hacking: false, reserveH: 42 },
    waterM: 50, waterGuidance: "splash", waterNote: "50m — rain and hand-washing. Take it off to swim.",
    straps: [leather("black-alligator", "Black alligator-grain", 0, 19, 16, "Alligator-grain calf leather"), leather("brown-leather", "Brown", 0, 19, 16)],
    price: 749, status: { kind: "in-stock", qty: 26 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 340,
    image: "/img/hd-product-dress.webp", imageAlt: "Halden Linea H.38.04, silver dial on black strap", rating: 4.8, reviews: 88,
    gallery: soloGallery("/img/hd-product-dress.webp", "Ref. H.38.04 on black alligator-grain calf", "Strap detail — saddle-stitched calf"),
  },
  {
    ref: "H.36.04", name: "Slim", slug: "slim-36", family: "dress", complication: "Hand-wound",
    blurb: "The Linea drawing at 36mm and 8.0mm — the thinnest watch we make, for wrists that find 38mm already generous.",
    description: "Slim is not a smaller Linea so much as the same idea taken to its conclusion: 36mm across, 42.5mm lug-to-lug, 8.0mm thick including a domed sapphire. It disappears on the wrist in the way dress watches are supposed to, and reappears when the light crosses the silver dial.",
    caseMm: 36, lugToLugMm: 42.5, thicknessMm: 8.0, thicknessNoGlassMm: 7.3, lugWidthMm: 18, weightG: 42,
    caseMaterial: "316L stainless steel", caseFinish: "Polished bezel, brushed case band",
    crystalFront: "Domed sapphire, anti-reflective underside", crystalBack: "Sapphire display back", crown: "Push-in, fluted",
    dialColour: "Silver", dialFinish: "Sunray-brushed", indices: "Applied batons, polished", lume: "None — dress reference",
    calibre: { code: "H-401", base: "ETA 7001, Halden-regulated", type: "Hand-wound", jewels: 17, frequencyVph: 21600, hacking: false, reserveH: 42 },
    waterM: 30, waterGuidance: "splash", waterNote: "30m — splash-proof only. Rain is fine; swimming is not.",
    straps: [leather("black-alligator", "Black alligator-grain", 0, 18, 16, "Alligator-grain calf leather"), leather("brown-leather", "Brown", 0, 18, 16)],
    price: 549, status: { kind: "in-stock", qty: 39 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 340,
    image: "/img/hd-slim.webp", imageAlt: "Halden Slim H.36.04, silver dial on black strap", rating: 4.8, reviews: 305,
    gallery: soloGallery("/img/hd-slim.webp", "Ref. H.36.04 on black alligator-grain calf", "Strap detail — saddle-stitched calf"),
  },
  {
    ref: "H.38.05", name: "Heritage", slug: "heritage-38", family: "dress", complication: "Three-hand",
    blurb: "Cream dial, blued hands, tan strap — the warm end of the range, and the easiest Halden to give as a gift that gets worn.",
    description: "Heritage is the watch the bench wears on Fridays. Warm cream dial, heat-blued hands, a tan strap that darkens with use, and the same H-101 automatic as Meridian underneath. It is deliberately the most approachable reference we make — in looks and in price — without giving up the regulation record or the five-year warranty.",
    caseMm: 38, lugToLugMm: 45.5, thicknessMm: 10.8, thicknessNoGlassMm: 10.0, lugWidthMm: 20, weightG: 60,
    caseMaterial: "316L stainless steel", caseFinish: "Brushed flanks, polished bezel",
    crystalFront: "Sapphire, anti-reflective underside", crystalBack: "Solid steel, engraved", crown: "Push-in, signed",
    dialColour: "Warm cream", dialFinish: "Matte lacquer", indices: "Applied, polished", lume: "Swiss Super-LumiNova BGW9 on hands",
    calibre: { code: "H-101", base: "Sellita SW200-1, elaboré grade, Halden-regulated", type: "Automatic", jewels: 26, frequencyVph: 28800, hacking: true, reserveH: 38 },
    waterM: 50, waterGuidance: "splash", waterNote: "50m — rain and hand-washing. Take it off to swim.",
    straps: [leather("tan-leather", "Tan", 0, 20, 18), leather("brown-leather", "Brown", 0, 20, 18), bracelet(150, 20)],
    price: 649, status: { kind: "in-stock", qty: 52 }, warrantyYears: 5, serviceInterval: "Every 5–7 years", servicePrice: 320,
    image: "/img/hd-product-heritage.webp", imageAlt: "Halden Heritage H.38.05, cream dial on tan strap", rating: 4.6, reviews: 521,
    gallery: soloGallery("/img/hd-product-heritage.webp", "Ref. H.38.05 on tan calf leather", "Strap detail — saddle-stitched calf"),
  },
];


// Strap imagery: the photograph follows the selected strap. Where a strap
// has not been photographed on that reference, a labelled material detail
// is shown instead of a photograph of a different strap.
const STRAP_IMAGES: Record<string, Record<string, { src: string; caption: string }>> = {
  "H.40.01": {
    "brown-leather": { src: "/img/hd-hero.webp", caption: "Ref. H.40.01 on brown calf leather" },
    "bracelet": { src: "/img/hd-product-meridian.webp", caption: "Ref. H.40.01 on the steel bracelet" },
    "olive-canvas": { src: "/img/hd-detail-canvas.webp", caption: "Olive canvas detail — waxed cotton, leather-lined (strap detail shown)" },
  },
  "H.36.01": {
    "brown-leather": { src: "/img/hd-meridian36.webp", caption: "Ref. H.36.01 on brown calf leather" },
    "bracelet": { src: "/img/hd-detail-bracelet.webp", caption: "Steel bracelet detail — solid links, screw pins (strap detail shown)" },
  },
  "H.36.02": {
    "olive-canvas": { src: "/img/hd-product-field.webp", caption: "Ref. H.36.02 on olive canvas" },
    "tan-leather": { src: "/img/hd-detail-tan.webp", caption: "Tan calf leather detail — saddle-stitched (strap detail shown)" },
    "bracelet": { src: "/img/hd-detail-bracelet.webp", caption: "Steel bracelet detail — solid links, screw pins (strap detail shown)" },
  },
  "H.42.02": {
    "olive-canvas": { src: "/img/hd-crop-atlas.webp", caption: "Ref. H.42.02 on olive canvas" },
    "rubber": { src: "/img/hd-detail-case.webp", caption: "Case profile shown — black FKM rubber strap fitted to order" },
    "bracelet": { src: "/img/hd-detail-bracelet.webp", caption: "Steel bracelet detail — solid links, screw pins (strap detail shown)" },
  },
  "H.40.05": {
    "tan-leather": { src: "/img/hd-crop-north.webp", caption: "Ref. H.40.05 on tan calf leather" },
    "brown-leather": { src: "/img/hd-strap-detail2.webp", caption: "Brown calf leather detail — saddle-stitched (strap detail shown)" },
    "bracelet": { src: "/img/hd-detail-bracelet.webp", caption: "Steel bracelet detail — solid links, screw pins (strap detail shown)" },
  },
  "H.41.03": {
    "black-racing": { src: "/img/hd-product-chronograph.webp", caption: "Ref. H.41.03 on perforated calf" },
    "bracelet": { src: "/img/hd-detail-bracelet.webp", caption: "Steel bracelet detail — solid links, screw pins (strap detail shown)" },
  },
  "H.40.03": {
    "black-racing": { src: "/img/hd-crop-apex.webp", caption: "Ref. H.40.03 on perforated calf — edition of 300, sold out" },
    "bracelet": { src: "/img/hd-detail-bracelet.webp", caption: "Steel bracelet detail — solid links, screw pins (strap detail shown)" },
  },
  "H.38.04": {
    "black-alligator": { src: "/img/hd-product-dress.webp", caption: "Ref. H.38.04 on black alligator-grain calf" },
    "brown-leather": { src: "/img/hd-strap-detail2.webp", caption: "Brown calf leather detail — saddle-stitched (strap detail shown)" },
  },
  "H.36.04": {
    "black-alligator": { src: "/img/hd-slim.webp", caption: "Ref. H.36.04 on black alligator-grain calf" },
    "brown-leather": { src: "/img/hd-strap-detail2.webp", caption: "Brown calf leather detail — saddle-stitched (strap detail shown)" },
  },
  "H.38.05": {
    "tan-leather": { src: "/img/hd-product-heritage.webp", caption: "Ref. H.38.05 on tan calf leather" },
    "brown-leather": { src: "/img/hd-strap-detail2.webp", caption: "Brown calf leather detail — saddle-stitched (strap detail shown)" },
    "bracelet": { src: "/img/hd-detail-bracelet.webp", caption: "Steel bracelet detail — solid links, screw pins (strap detail shown)" },
  },
};
export const strapImage = (r: Reference, strapId: string) =>
  STRAP_IMAGES[r.ref]?.[strapId] ?? { src: r.image, caption: r.gallery[0].caption };
export const strapIsDetail = (r: Reference, strapId: string) =>
  (STRAP_IMAGES[r.ref]?.[strapId]?.caption ?? "").includes("detail shown") ||
  (STRAP_IMAGES[r.ref]?.[strapId]?.caption ?? "").includes("profile shown");

export const COLLECTIONS: { slug: Family; name: string; tagline: string; image: string }[] = [
  { slug: "automatic", name: "Automatic", tagline: "Three-hand, field and GMT references — the everyday bench.", image: "/img/hd-wrist-collection.webp" },
  { slug: "chronograph", name: "Chronograph", tagline: "Column-wheel timing, measured pushers, recessed registers.", image: "/img/hd-chrono-collection.webp" },
  { slug: "dress", name: "Dress", tagline: "Hand-wound thinness and warm cream — under the cuff, on time.", image: "/img/hd-dress-collection.webp" },
];

export const ARTICLES = [
  { slug: "what-plus-minus-four-means", title: "What ±4 seconds a day actually means", date: "18 December 2026", readMins: 5, image: "/img/hd-movement-journal.webp",
    excerpt: "A rate is a mean, a bound, or a marketing number. Ours is a mean of five positions — here is the difference, and why we print the five numbers.",
    body: [
      "Every Halden leaves the bench with a signed regulation record: five rates, measured on a timing machine in five positions — dial up, dial down, crown up, crown down, crown left — before the movement is cased.",
      CLAIMS.accuracy + " " + CLAIMS.accuracyOnWrist,
      "That second sentence matters more than the first. A watch lives on a moving, warming, cooling wrist, not on a timing machine. Brands that quote only the laboratory number are telling you the best case. We would rather print both and be believed.",
      "If your watch runs outside the on-wrist range in its first year, send it back. Regulation under warranty is free, and the new record goes in the box beside the old one.",
    ] },
  { slug: "lug-to-lug-is-the-number", title: "Lug-to-lug is the number that decides fit", date: "9 December 2026", readMins: 4, image: "/img/hd-wrist-journal.webp",
    excerpt: "Diameter is the number everyone quotes and the one that misleads most. The distance between the lug tips is what your wrist actually feels.",
    body: [
      "Two 40mm watches can wear a full size apart. What decides it is lug-to-lug: the distance from one lug tip to the other, measured across the case. When that distance approaches the width of your wrist, the strap stops curving and starts dropping — and the watch looks borrowed.",
      "That is why every Halden reference publishes its lug-to-lug beside its diameter, and why our wrist explorer is built on lug-to-lug divided by wrist width rather than on diameter alone.",
      "Measure your wrist where the watch will sit, in millimetres, snugly. Then use the explorer. It will tell you 'bold' or 'edge' in plain words, with the shape caveat printed next to the verdict — guidance, not a guarantee, because wrists are ellipses and we model them honestly as such.",
    ] },
  { slug: "service-prices-in-the-open", title: "Service prices, in the open", date: "28 November 2026", readMins: 4, image: "/img/hd-workshop-home.webp",
    excerpt: "A watch is a ten-year cost, not a checkout price. Our full service prices are published per reference — from $290 — before you buy.",
    body: [
      "Ask most brands what a service costs and you will be told to request a quote. We publish ours: a full movement service starts at $290 for the Field and Atlas, $320 for the H-101 automatics, $460 for the chronographs. The price is on every product page, next to the warranty.",
      "A service means full disassembly, cleaning, replacement of worn parts and gaskets, re-regulation in five positions, water-resistance testing, and a new signed record. It takes three to four weeks at the bench.",
      "Because our calibres are named — Halden code and bought-in base both printed — any competent independent watchmaker can service a Halden too. We would rather earn the work than lock you into it.",
    ] },
];

// Build-time validation: a reference missing any Bench Book field fails loudly.
for (const r of REFERENCES) {
  const errs: string[] = [];
  if (!new RegExp(`^H\\.${r.caseMm}\\.\\d{2}$`).test(r.ref)) errs.push("ref scheme");
  if (!(r.lugToLugMm > r.caseMm)) errs.push("lug-to-lug must exceed diameter");
  if (!(r.thicknessNoGlassMm < r.thicknessMm)) errs.push("thickness triad");
  if (!r.calibre.code || !r.calibre.base || !r.calibre.reserveH) errs.push("calibre");
  if (!r.waterNote || !r.waterGuidance) errs.push("water guidance");
  if (!r.straps.length || r.straps.some((s) => s.lugWidthMm !== r.lugWidthMm)) errs.push("strap lug width");
  if (Math.min(...r.straps.map((s) => s.delta)) !== 0) errs.push("base price must be cheapest strap");
  if (!r.servicePrice || !r.warrantyYears) errs.push("ownership");
  if (r.status.kind === "sold-out" && !r.status.editionSize && !r.status.batchDate) errs.push("scarcity rule");
  if (errs.length) throw new Error(`Halden data invalid for ${r.ref}: ${errs.join(", ")}`);
}
if (new Set(REFERENCES.map((r) => r.ref)).size !== REFERENCES.length) throw new Error("Duplicate Halden reference");
if (new Set(REFERENCES.map((r) => r.slug)).size !== REFERENCES.length) throw new Error("Duplicate Halden slug");

export const bySlug = (slug: string) => REFERENCES.find((r) => r.slug === slug);
export const byRef = (ref: string) => REFERENCES.find((r) => r.ref === ref);
export const statusLabel = (r: Reference) =>
  r.status.kind === "sold-out" ? `Sold out — edition of ${r.status.editionSize}, waitlist open`
  : r.status.kind === "batch" ? `In stock (${r.status.qty}) · next batch ${r.status.batchDate}`
  : `In stock · ships in 2 working days`;
export const purchasable = (r: Reference) => r.status.kind !== "sold-out";
