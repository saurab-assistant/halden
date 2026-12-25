"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { REFERENCES, CLAIMS, statusLabel, purchasable, strapImage, type Reference } from "../data/halden";
import { fitFor, strapLengthFor, linksToRemove, loadProfile, saveProfile, type WristShape } from "../lib/wrist";
import { money, BASE, useWristProfile, FitBadge, ConfigureSheet } from "./halden";

/* ---------------- reference index table ---------------- */
type SortKey = "caseMm" | "lugToLugMm" | "thicknessMm" | "price";
export function ReferenceTable({ initialFamily = "all", showFilters = true }: { initialFamily?: string; showFilters?: boolean }) {
  const [family, setFamily] = useState(initialFamily);
  const [sizeBand, setSizeBand] = useState("all");
  const [water, setWater] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 } | null>(null);
  const [compare, setCompare] = useState<string[]>([]);
  const [sheetRef, setSheetRef] = useState<Reference | null>(null);
  const profile = useWristProfile();
  const router = useRouter();

  const rows = useMemo(() => {
    let out = REFERENCES.filter((r) =>
      (family === "all" || r.family === family) &&
      (sizeBand === "all" || (sizeBand === "le38" ? r.caseMm <= 38 : sizeBand === "39-40" ? r.caseMm >= 39 && r.caseMm <= 40 : r.caseMm >= 41)) &&
      (water === "all" || r.waterGuidance === water) &&
      (status === "all" || (status === "available" ? purchasable(r) : !purchasable(r))));
    if (sort) out = [...out].sort((a, b) => (a[sort.key] - b[sort.key]) * sort.dir);
    return out;
  }, [family, sizeBand, water, status, sort]);

  const toggleCompare = (ref: string) =>
    setCompare((c) => c.includes(ref) ? c.filter((x) => x !== ref) : c.length >= 3 ? c : [...c, ref]);
  const sortBtn = (key: SortKey, label: string) => (
    <button className="th-sort" onClick={() => setSort((s) => s?.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: 1 })}
      aria-label={`Sort by ${label}`}>{label}{sort?.key === key ? (sort.dir === 1 ? " ↑" : " ↓") : ""}</button>
  );
  const sel = (label: string, value: string, set: (v: string) => void, opts: [string, string][]) => (
    <label className="filter-sel"><span>{label}</span>
      <select value={value} onChange={(e) => set(e.target.value)}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
    </label>
  );

  return (
    <div className="ref-index">
      {showFilters && (
        <div className="table-toolbar" role="group" aria-label="Filter references">
          {sel("Family", family, setFamily, [["all", "All families"], ["automatic", "Automatic"], ["chronograph", "Chronograph"], ["dress", "Dress"]])}
          {sel("Case", sizeBand, setSizeBand, [["all", "All sizes"], ["le38", "≤38mm"], ["39-40", "39–40mm"], ["ge41", "≥41mm"]])}
          {sel("Water", water, setWater, [["all", "Any water"], ["splash", "Splash"], ["swim", "Swim"], ["dive", "Dive"]])}
          {sel("Status", status, setStatus, [["all", "Any status"], ["available", "Available"], ["sold-out", "Sold out"]])}
          <span className="toolbar-count" aria-live="polite">{rows.length === REFERENCES.length ? "Every reference" : `${rows.length} matching`}</span>
        </div>
      )}
      <div className="table-wrap">
        <table className="ref-table" aria-label="Halden reference index — dimensions, calibre, price and status">
          <thead><tr>
            <th scope="col">Ref.</th><th scope="col">Watch</th><th scope="col" className="hide-t">Complication</th>
            <th scope="col">{sortBtn("caseMm", "Ø case")}</th><th scope="col">{sortBtn("lugToLugMm", "Lug-to-lug")}</th>
            <th scope="col" className="hide-t">{sortBtn("thicknessMm", "Thickness")}</th>
            <th scope="col" className="hide-t">Calibre</th><th scope="col">{sortBtn("price", "From")}</th>
            <th scope="col" className="hide-t">Status</th><th scope="col">Compare</th><th scope="col"><span className="sr">Configure</span></th>
          </tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.ref} className={!purchasable(r) ? "row-out" : ""}>
                <td className="mono ref-cell"><Link href={`${BASE}/products/${r.slug}`}>{r.ref}</Link></td>
                <td><Link className="watch-cell" href={`${BASE}/products/${r.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={strapImage(r, r.straps[0].id).src} alt="" loading="lazy" />
                  <span><strong>{r.name}</strong>{profile && <FitBadge r={r} profile={profile} />}</span>
                </Link></td>
                <td className="hide-t">{r.complication}</td>
                <td className="mono" data-label="Ø case">{r.caseMm.toFixed(1)}mm</td>
                <td className="mono strong" data-label="Lug-to-lug">{r.lugToLugMm.toFixed(1)}mm</td>
                <td className="mono hide-t cell-thick" data-label="Thickness">{r.thicknessMm.toFixed(1)}mm</td>
                <td className="mono hide-t">{r.calibre.code}</td>
                <td className="mono cell-price">{money(r.price)}<small> from</small></td>
                <td className="hide-t status-cell cell-status" data-label="Status">{purchasable(r) ? (r.status.kind === "batch" ? `Batch ${r.status.batchDate}` : "In stock") : "Sold out — waitlist"}</td>
                <td><label className="compare-check"><input type="checkbox" checked={compare.includes(r.ref)} disabled={!compare.includes(r.ref) && compare.length >= 3}
                  onChange={() => toggleCompare(r.ref)} aria-label={`Compare ${r.name} ${r.ref}`} /><span className="compare-word" aria-hidden="true">Compare</span></label></td>
                <td><button className="btn btn-small" onClick={() => setSheetRef(r)}>{purchasable(r) ? "Configure" : "Waitlist"}</button></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={11} className="empty-cell">No references match those filters. <button className="link-btn" onClick={() => { setFamily("all"); setSizeBand("all"); setWater("all"); setStatus("all"); }}>Clear filters</button></td></tr>}
          </tbody>
        </table>
      </div>
      <p className="fine table-note">Lug-to-lug decides fit more than diameter — check yours in the wrist explorer below. Prices include the strap named first in Configure; bracelet and other strap prices are shown there, in full.</p>
      {compare.length > 0 && (
        <div className="compare-bar" role="region" aria-label="Compare selection">
          <span>{compare.length} selected{compare.length < 2 ? " — pick one more to compare" : ""}: <span className="mono">{compare.join(" · ")}</span></span>
          <button className="link-btn" onClick={() => setCompare([])}>Clear</button>
          <button className="btn btn-brass" disabled={compare.length < 2}
            onClick={() => router.push(`${BASE}/compare?refs=${compare.join(",")}`)}>Compare side by side</button>
        </div>
      )}
      {sheetRef && <ConfigureSheet r={sheetRef} onClose={() => setSheetRef(null)} />}
    </div>
  );
}

/* ---------------- wrist explorer ---------------- */
export function WristExplorer({ initialRef = "H.40.01", compact = false }: { initialRef?: string; compact?: boolean }) {
  const profile = useWristProfile();
  const [refCode, setRefCode] = useState(initialRef);
  const [circ, setCirc] = useState(170);
  const [shape, setShape] = useState<WristShape>("average");
  const [unit, setUnit] = useState<"mm" | "in">("mm");
  const [calibrating, setCalibrating] = useState(false);
  const [cardPx, setCardPx] = useState(324);
  const [trueScale, setTrueScale] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (profile) { setCirc(profile.circMm); setShape(profile.shape); if (profile.pxPerMm) setCardPx(Math.round(profile.pxPerMm * 85.6)); } }, []); // eslint-disable-line
  const r = REFERENCES.find((x) => x.ref === refCode) || REFERENCES[0];
  const fit = fitFor(r.lugToLugMm, r.caseMm, r.thicknessMm, circ, shape);
  const pxPerMm = profile?.pxPerMm ?? null;
  const scale = trueScale && pxPerMm ? pxPerMm : Math.min(4.4, 290 / Math.max(fit.widthMm, r.lugToLugMm));
  const W = fit.widthMm * scale, L = r.lugToLugMm * scale, D = r.caseMm * scale, SW = r.lugWidthMm * scale;
  const svgW = Math.max(W, D) + 118, svgH = L + 196;
  const cx = svgW / 2 - 14, cy = svgH / 2 - 16;
  const dimY = svgH - 36, l2lX = cx + Math.max(W, D) / 2 + 30;
  const dialFill = /blue/i.test(r.dialColour) ? "#24455E" : /cream/i.test(r.dialColour) ? "#E6DCC2"
    : /silver/i.test(r.dialColour) ? "#D5D5CE" : /grey/i.test(r.dialColour) ? "#45484E" : "#22252A";
  const tickStroke = /cream|silver/i.test(r.dialColour) ? "#4A4234" : "#EDE6D6";
  const strapFill = r.straps[0].kind === "canvas" ? "#55603C" : r.straps[0].kind === "bracelet" ? "#9AA0A6"
    : /black/i.test(r.straps[0].colour) ? "#2B2320" : /tan/i.test(r.straps[0].colour) ? "#B07F45" : "#5B3A24";

  const save = () => { saveProfile({ circMm: circ, shape, pxPerMm }); setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const applyCalibration = () => {
    const ppm = cardPx / 85.6;
    saveProfile({ circMm: circ, shape, pxPerMm: ppm }); setCalibrating(false); setTrueScale(true);
  };
  const downloadTemplate = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120mm" height="90mm" viewBox="0 0 120 90"><rect width="120" height="90" fill="white"/><rect x="5" y="5" width="50" height="50" fill="none" stroke="black"/><text x="5" y="60" font-size="4">Check square: 50mm — print at 100% and verify before cutting.</text><ellipse cx="85" cy="40" rx="${(fit.widthMm / 2).toFixed(1)}" ry="${(fit.widthMm / 2 / (shape === "flat" ? 1.35 : shape === "round" ? 1.1 : 1.2)).toFixed(1)}" fill="none" stroke="#888"/><rect x="${(85 - r.caseMm / 2).toFixed(1)}" y="${(40 - r.lugToLugMm / 2).toFixed(1)}" width="${r.caseMm}" height="${r.lugToLugMm}" fill="none" stroke="black"/><circle cx="85" cy="40" r="${(r.caseMm / 2).toFixed(1)}" fill="none" stroke="black"/><text x="60" y="82" font-size="4">Halden Ref. ${r.ref} — Ø${r.caseMm}mm, lug-to-lug ${r.lugToLugMm}mm on a ${circ}mm wrist</text></svg>`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    a.download = `halden-${r.ref}-wrist-template.svg`; a.click(); URL.revokeObjectURL(a.href);
  };

  return (
    <div className={`explorer ${compact ? "explorer-compact" : ""}`}>
      <label className="field ex-ref"><span>Reference</span>
        <select value={refCode} onChange={(e) => setRefCode(e.target.value)} aria-label="Reference to try">
          {REFERENCES.map((x) => <option key={x.ref} value={x.ref}>Ref. {x.ref} — {x.name} (Ø{x.caseMm}, L2L {x.lugToLugMm.toFixed(1)})</option>)}
        </select>
      </label>
      <div className="field ex-circ">
        <span id="circ-label">Wrist circumference — <strong className="mono">{unit === "mm" ? `${circ}mm` : `${(circ / 25.4).toFixed(2)}in`}</strong></span>
        <input type="range" min={140} max={210} step={1} value={circ} aria-labelledby="circ-label"
          aria-valuetext={`${circ} millimetres`} onChange={(e) => setCirc(+e.target.value)} className="wrist-slider" />
        <div className="circ-row">
          <label className="sr" htmlFor="circ-num">Wrist circumference in millimetres</label>
          <input id="circ-num" type="number" min={140} max={210} value={circ}
            onChange={(e) => setCirc(Math.max(140, Math.min(210, +e.target.value || 140)))} />
          <div className="seg seg-small" role="group" aria-label="Units">
            <button type="button" className={unit === "mm" ? "sel" : ""} aria-pressed={unit === "mm"} onClick={() => setUnit("mm")}>mm</button>
            <button type="button" className={unit === "in" ? "sel" : ""} aria-pressed={unit === "in"} onClick={() => setUnit("in")}>inches</button>
          </div>
        </div>
      </div>
      <fieldset className="field ex-shape"><legend>Wrist shape</legend>
        <div className="seg">
          {([["flat", "Flat"], ["average", "Average"], ["round", "Round"]] as [WristShape, string][]).map(([s, label]) => (
            <button key={s} type="button" className={shape === s ? "sel" : ""} aria-pressed={shape === s} onClick={() => setShape(s)}>{label}</button>
          ))}
        </div>
      </fieldset>
      <div className="explorer-actions ex-actions">
        <button className="btn btn-brass" onClick={save}>{saved ? "Wrist saved ✓" : "Save my wrist"}</button>
        {profile && <button className="link-btn" onClick={() => saveProfile(null)}>Forget saved wrist</button>}
        <Link className="btn btn-ghost" href={`${BASE}/products/${r.slug}`}>Ref. {r.ref} — {money(r.price)} from</Link>
      </div>
      <p className="fine ex-note">{profile ? `Saved wrist ${profile.circMm}mm (${profile.shape}) — fit verdicts now appear on cards and product pages.` : "Save your wrist and a fit verdict appears on every card and product page."}</p>

        <div className="verdict ex-verdict" aria-live="polite">
          <p className="verdict-head"><span className={`fit-badge fit-${fit.verdict.split(" ")[0].toLowerCase()}`}>{fit.verdict}</span>
            <span className="mono">{r.lugToLugMm.toFixed(1)}mm lug-to-lug on a ≈{fit.widthMm.toFixed(1)}mm-wide wrist (ratio {fit.q.toFixed(2)})</span></p>
          <p>{fit.meaning}</p>
          <p className="fine">Case presence Ø{r.caseMm} is {(fit.presence * 100).toFixed(0)}% of wrist width.
            {fit.cuffCheck ? ` At ${r.thicknessMm.toFixed(1)}mm thick, do a cuff check.` : ` Thickness ${r.thicknessMm.toFixed(1)}mm sits under most cuffs.`}
            {" "}Strap length <strong>{strapLengthFor(circ, r.lugToLugMm)}</strong> recommended
            {r.straps.some((s) => s.kind === "bracelet") ? `; bracelet sized before shipping (≈${linksToRemove(circ)} links removed).` : "."}</p>
          <p className="fine">Guidance, not a guarantee: your wrist is modelled as an ellipse ({shape} shape), so width is approximate within a few percent.</p>
        </div>
      <div className="explorer-draw ex-draw">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="wrist-svg" role="img"
          aria-label={`Top view of a ${shape} ${circ} millimetre wrist wearing Ref. ${r.ref}: lug-to-lug ${r.lugToLugMm} millimetres against a wrist about ${fit.widthMm.toFixed(1)} millimetres wide, verdict ${fit.verdict}`}>
          {/* wrist / forearm silhouette, top-down */}
          <path className="wrist-shape" d={`M ${cx - W * 0.42} 16
            C ${cx - W * 0.5} ${cy - L * 0.35}, ${cx - W * 0.52} ${cy + L * 0.35}, ${cx - W * 0.51} ${dimY - 30}
            Q ${cx} ${dimY - 18} ${cx + W * 0.51} ${dimY - 30}
            C ${cx + W * 0.52} ${cy + L * 0.35}, ${cx + W * 0.5} ${cy - L * 0.35}, ${cx + W * 0.42} 16
            Q ${cx} 2 ${cx - W * 0.42} 16 Z`} />
          <path className="wrist-shade" d={`M ${cx - W * 0.42} 16 C ${cx - W * 0.5} ${cy - L * 0.35}, ${cx - W * 0.52} ${cy + L * 0.35}, ${cx - W * 0.51} ${dimY - 30} L ${cx - W * 0.38} ${dimY - 26} C ${cx - W * 0.4} ${cy} ${cx - W * 0.36} ${cy - L * 0.5} ${cx - W * 0.42} 16 Z`} />
          <path className="wrist-shade" d={`M ${cx + W * 0.42} 16 C ${cx + W * 0.5} ${cy - L * 0.35}, ${cx + W * 0.52} ${cy + L * 0.35}, ${cx + W * 0.51} ${dimY - 30} L ${cx + W * 0.38} ${dimY - 26} C ${cx + W * 0.4} ${cy} ${cx + W * 0.36} ${cy - L * 0.5} ${cx + W * 0.42} 16 Z`} />
          {/* strap segments running along the arm from the lugs */}
          <path className="strap-shape" fill={strapFill} d={`M ${cx - SW / 2} ${cy - D / 2 + 4} L ${cx - SW / 2} ${cy - L / 2 - 58}
            Q ${cx} ${cy - L / 2 - 72} ${cx + SW / 2} ${cy - L / 2 - 58} L ${cx + SW / 2} ${cy - D / 2 + 4} Z`} />
          <path className="strap-shape" fill={strapFill} d={`M ${cx - SW / 2} ${cy + D / 2 - 4} L ${cx - SW / 2} ${cy + L / 2 + 58}
            Q ${cx} ${cy + L / 2 + 72} ${cx + SW / 2} ${cy + L / 2 + 58} L ${cx + SW / 2} ${cy + D / 2 - 4} Z`} />
          <line x1={cx - SW / 2 + 6} y1={cy - L / 2 - 52} x2={cx - SW / 2 + 6} y2={cy - D / 2} className="stitch" />
          <line x1={cx + SW / 2 - 6} y1={cy - L / 2 - 52} x2={cx + SW / 2 - 6} y2={cy - D / 2} className="stitch" />
          <line x1={cx - SW / 2 + 6} y1={cy + D / 2} x2={cx - SW / 2 + 6} y2={cy + L / 2 + 52} className="stitch" />
          <line x1={cx + SW / 2 - 6} y1={cy + D / 2} x2={cx + SW / 2 - 6} y2={cy + L / 2 + 52} className="stitch" />
          {[0, 1, 2].map((i) => <circle key={i} cx={cx} cy={cy + L / 2 + 22 + i * 16} r={3} className="strap-hole" />)}
          {/* lugs */}
          {[-1, 1].map((sx) => [-1, 1].map((sy) => (
            <polygon key={`${sx}${sy}`} className="lug-shape"
              points={`${cx + sx * (SW / 2 - 2)},${cy + sy * (D / 2 - 10)} ${cx + sx * (SW / 2 + 7)},${cy + sy * (D / 2 - 16)} ${cx + sx * (SW / 2 + 5)},${cy + sy * L / 2} ${cx + sx * (SW / 2 - 3)},${cy + sy * L / 2}`} />
          )))}
          {/* case, dial, hands, crown */}
          <circle cx={cx} cy={cy} r={D / 2} className="case-ring" />
          <circle cx={cx} cy={cy} r={D / 2 - 6} fill={dialFill} className="dial-face" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 - 90) * Math.PI / 180, r1 = D / 2 - 16, r2 = D / 2 - (i % 3 === 0 ? 26 : 22);
            return <line key={i} x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)}
              x2={cx + r2 * Math.cos(a)} y2={cy + r2 * Math.sin(a)} stroke={tickStroke} strokeWidth={i % 3 === 0 ? 4 : 3} strokeLinecap="round" />;
          })}
          <line x1={cx} y1={cy} x2={cx - D * 0.24} y2={cy - D * 0.2} stroke={tickStroke} strokeWidth={4.5} strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={cx + D * 0.3} y2={cy - D * 0.24} stroke={tickStroke} strokeWidth={3.4} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={4} fill={tickStroke} />
          <rect x={cx + D / 2} y={cy - 7} width={9} height={14} rx={3} className="crown-shape" />
          {/* dimensions: extension lines from the measured edges, labels clear of the lines */}
          <line x1={cx - W / 2} y1={dimY - 30} x2={cx - W / 2} y2={dimY + 5} className="dim-ext-line" />
          <line x1={cx + W / 2} y1={dimY - 30} x2={cx + W / 2} y2={dimY + 5} className="dim-ext-line" />
          <line x1={cx - W / 2} y1={dimY} x2={cx + W / 2} y2={dimY} className="dim-stroke" />
          <line x1={cx - W / 2} y1={dimY - 5} x2={cx - W / 2} y2={dimY + 5} className="dim-stroke" />
          <line x1={cx + W / 2} y1={dimY - 5} x2={cx + W / 2} y2={dimY + 5} className="dim-stroke" />
          <text x={cx} y={dimY + 24} textAnchor="middle" className="svg-label">wrist ≈{fit.widthMm.toFixed(1)}mm wide</text>
          <line x1={cx + SW / 2} y1={cy - L / 2} x2={l2lX + 5} y2={cy - L / 2} className="dim-ext-line" />
          <line x1={cx + SW / 2} y1={cy + L / 2} x2={l2lX + 5} y2={cy + L / 2} className="dim-ext-line" />
          <line x1={l2lX} y1={cy - L / 2} x2={l2lX} y2={cy + L / 2} className="dim-stroke" />
          <line x1={l2lX - 5} y1={cy - L / 2} x2={l2lX + 5} y2={cy - L / 2} className="dim-stroke" />
          <line x1={l2lX - 5} y1={cy + L / 2} x2={l2lX + 5} y2={cy + L / 2} className="dim-stroke" />
          <text x={l2lX + 17} y={cy} textAnchor="middle" transform={`rotate(90 ${l2lX + 17} ${cy})`} className="svg-label">lug-to-lug {r.lugToLugMm.toFixed(1)}mm</text>
        </svg>
      </div>
      <div className="explorer-scale ex-scale">
        <p className="fine scale-note">{trueScale && pxPerMm
          ? `True scale 1:1 on this screen (calibrated at ${pxPerMm.toFixed(2)} px/mm). Hold your wrist to it.`
          : "Drawn in true proportion — wrist, strap and case share one scale, so the verdict holds on any screen. Calibrate for absolute 1:1."}</p>
        <div className="explorer-actions">
          {pxPerMm && <button className="btn btn-small" aria-pressed={trueScale} onClick={() => setTrueScale(!trueScale)}>{trueScale ? "Back to proportion" : "Show 1:1"}</button>}
          <button className="btn btn-small" onClick={() => setCalibrating(!calibrating)} aria-expanded={calibrating}>{pxPerMm ? "Recalibrate screen" : "Calibrate for 1:1"}</button>
          <button className="btn btn-small" onClick={downloadTemplate}>Printable template (SVG)</button>
        </div>
        {calibrating && (
          <div className="calibrate">
            <p className="fine">Hold a bank card to the screen and drag until the outline matches its width (85.60mm exactly).</p>
            <div className="card-outline" style={{ width: cardPx }} aria-hidden="true">85.60mm</div>
            <label className="sr" htmlFor="cal-slider">Card width in pixels</label>
            <input id="cal-slider" type="range" min={220} max={520} value={cardPx} onChange={(e) => setCardPx(+e.target.value)} className="wrist-slider" />
            <button className="btn btn-brass" onClick={applyCalibration}>Save calibration</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- regulation record ---------------- */
export function RegulationRecord({ r }: { r?: Reference }) {
  const positions: [string, string][] = [["Dial up", "+3"], ["Dial down", "+2"], ["Crown up", "−1"], ["Crown down", "+4"], ["Crown left", "0"]];
  return (
    <div className="reg-record">
      <div className="reg-head">
        <strong>Regulation record{r ? ` — Ref. ${r.ref}` : " — sample"}</strong>
        <span className="mono">Cal. {r ? r.calibre.code : "H-101"} · 5 positions</span>
      </div>
      <table className="reg-table" aria-label="Sample measured rates in seconds per day across five positions">
        <thead><tr>{positions.map(([p]) => <th key={p} scope="col">{p}</th>)}<th scope="col">Mean</th></tr></thead>
        <tbody><tr>{positions.map(([p, v]) => <td key={p} className="mono">{v}s</td>)}<td className="mono reg-mean">+1.6s/day</td></tr></tbody>
      </table>
      <div className="reg-scale" aria-hidden="true">
        <div className="reg-scale-track"><span className="reg-band" /><span className="reg-marker" /></div>
        <div className="reg-scale-labels mono"><span>−10s</span><span>−4s</span><span>mean +1.6s</span><span>+4s</span><span>+10s</span></div>
      </div>
      <p>{CLAIMS.accuracy}</p>
      <p className="fine">{CLAIMS.accuracyOnWrist} Tolerance mark: <span className="tol mono">±4s</span> is the mean, not a promise for every position.</p>
      <div className="reg-foot">
        <div><strong className="mono">5</strong><span>positions timed</span></div>
        <div><strong className="mono">±4s</strong><span>mean daily rate</span></div>
        <div><strong className="mono">−6/+10s</strong><span>expected on wrist</span></div>
      </div>
      <p className="reg-sign">Regulated and signed by the watchmaker who timed it — the card in your box carries your watch's own five numbers.</p>
    </div>
  );
}
