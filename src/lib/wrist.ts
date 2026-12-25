// True-scale wrist maths (RESEARCH.md §5). Wrist cross-section = ellipse,
// width:depth ratio r by shape; half-depth b from Ramanujan's approximation.
export type WristShape = "flat" | "average" | "round";
export const SHAPE_RATIO: Record<WristShape, number> = { flat: 1.35, average: 1.2, round: 1.1 };

export function wristWidthMm(circMm: number, shape: WristShape): number {
  const r = SHAPE_RATIO[shape];
  // C ≈ π·b·[3(r+1) − √((3r+1)(r+3))], W = 2·r·b
  const b = circMm / (Math.PI * (3 * (r + 1) - Math.sqrt((3 * r + 1) * (r + 3))));
  return 2 * r * b;
}

export type Verdict = "Compact / classic" | "Balanced" | "Bold" | "Edge" | "Overhang";
export interface Fit { widthMm: number; q: number; verdict: Verdict; overhangPerSideMm: number; meaning: string; cuffCheck: boolean; presence: number }

export function fitFor(lugToLugMm: number, caseMm: number, thicknessMm: number, circMm: number, shape: WristShape): Fit {
  const widthMm = wristWidthMm(circMm, shape);
  const q = lugToLugMm / widthMm;
  const overhangPerSideMm = Math.max(0, (lugToLugMm - widthMm) / 2);
  const verdict: Verdict = q <= 0.78 ? "Compact / classic" : q <= 0.86 ? "Balanced" : q <= 0.92 ? "Bold" : q <= 1.0 ? "Edge" : "Overhang";
  const meaning =
    verdict === "Compact / classic" ? "Lugs sit well inside the wrist; the strap wraps with curve to spare."
    : verdict === "Balanced" ? "Full presence, and the strap still curves down from the lugs."
    : verdict === "Bold" ? "Near the wrist's edge. If you are between sizes, try before committing."
    : verdict === "Edge" ? "Lug tips at the silhouette; the strap drops almost vertically."
    : `Lugs pass the wrist edge by ${overhangPerSideMm.toFixed(1)}mm per side — size down.`;
  return { widthMm, q, verdict, overhangPerSideMm, meaning, cuffCheck: thicknessMm >= 13, presence: caseMm / widthMm };
}

/** Strap pieces needed ≈ C − 0.9·L + 20mm tail overlap → S/M/L bucket. */
export function strapLengthFor(circMm: number, lugToLugMm: number): "S" | "M" | "L" {
  const needed = circMm - 0.9 * lugToLugMm + 20;
  return needed <= 118 ? "S" : needed <= 148 ? "M" : "L";
}
/** Bracelet links to remove from a 210mm nominal bracelet, 9mm link pitch. */
export function linksToRemove(circMm: number): number {
  return Math.max(0, Math.round((210 - circMm) / 9));
}

export interface WristProfile { circMm: number; shape: WristShape; pxPerMm: number | null }
const KEY = "halden-wrist-profile";
export function loadProfile(): WristProfile | null {
  try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); return v && v.circMm >= 140 && v.circMm <= 210 ? v : null; } catch { return null; }
}
export function saveProfile(p: WristProfile | null) {
  try { p ? localStorage.setItem(KEY, JSON.stringify(p)) : localStorage.removeItem(KEY); } catch {}
  window.dispatchEvent(new CustomEvent("halden-wrist", { detail: p }));
}
