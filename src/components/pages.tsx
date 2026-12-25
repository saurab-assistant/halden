"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { REFERENCES, COLLECTIONS, ARTICLES, CLAIMS, bySlug, byRef, statusLabel, purchasable, strapImage, type Reference } from "../data/halden";
import { useCart } from "../lib/cart";
import { fitFor, strapLengthFor } from "../lib/wrist";
import { money, BASE, useWristProfile, FitBadge, DimensionOverlay, hasCalibration, RefCard } from "./halden";
import { ReferenceTable, WristExplorer, RegulationRecord } from "./halden2";

const hero = REFERENCES[0];

export function HomePage() {
  return (
    <>
      <section className="entrance">
        <div className="entrance-copy">
          <p className="ref-kicker mono">Ref. {hero.ref} · {hero.complication}</p>
          <h1>{hero.name}, measured.</h1>
          <p className="lede entrance-lede">{hero.blurb}</p>
          <p className="entrance-price"><strong>{money(hero.price)} from</strong><span>{statusLabel(hero)}</span></p>
          <p className="spec-strip mono" aria-label="Key dimensions">
            <span>Ø {hero.caseMm.toFixed(1)}mm</span><span>Lug-to-lug {hero.lugToLugMm.toFixed(1)}mm</span>
            <span>{hero.thicknessMm.toFixed(1)}mm thick</span><span className="spec-extra">{hero.waterM}m · {hero.waterGuidance}</span>
            <span className="spec-extra">Cal. {hero.calibre.code} · {hero.calibre.reserveH}h</span>
          </p>
          <div className="cta-row">
            <Link className="btn btn-brass btn-lg" href={`${BASE}/products/${hero.slug}`}>Configure<span className="cta-extra"> yours</span></Link>
            <a className="btn btn-ghost btn-lg" href="#wrist-explorer">Check<span className="cta-extra"> it on your</span> wrist</a>
          </div>
          <p className="fine entrance-fine">{CLAIMS.accuracy} {hero.warrantyYears}-year warranty, service from {money(CLAIMS.serviceFrom)} published.</p>
        </div>
        <figure className="entrance-draw">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hd-hero.webp" alt="Halden Meridian H.40.01, blue lacquer dial on brown calf leather, on a blueprint drawing" />
          <DimensionOverlay r={hero} src="/img/hd-hero.webp" />
          <figcaption className="mono">Ref. {hero.ref} on brown calf — dimension lines mark case diameter and lug-to-lug; thickness is in the specification. Lug-to-lug decides fit.</figcaption>
          <div className="entrance-details" aria-hidden="true">
            <img src="/img/hd-detail-dial.webp" alt="" loading="lazy" />
            <img src="/img/hd-detail-case.webp" alt="" loading="lazy" />
            <img src="/img/hd-wrist-journal.webp" alt="" loading="lazy" />
          </div>
        </figure>
      </section>

      <section className="section" id="reference-index">
        <div className="section-head">
          <h2>The reference index</h2>
          <p>Ten references, every dimension published. Sort by lug-to-lug, filter by water, compare up to three side by side.</p>
        </div>
        <ReferenceTable />
      </section>

      <section className="section section-panel" id="wrist-explorer">
        <div className="section-head">
          <h2>True-scale wrist explorer</h2>
          <p>Diameter misleads; lug-to-lug decides. Enter your wrist and get a plain verdict — compact, balanced, bold, edge or overhang — before you spend anything.</p>
        </div>
        <WristExplorer initialRef={hero.ref} />
      </section>

      <section className="section reg-section">
        <div className="section-head">
          <h2>The regulation record</h2>
          <p>Every watch is timed in five positions before casing, and the signed card with its five measured rates travels in the box.</p>
        </div>
        <div className="reg-grid">
          <RegulationRecord />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="reg-img" src="/img/hd-movement-reg.webp" alt="Calibre H-101 movement macro — gears, jewels and balance" loading="lazy" />
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Ownership, priced in the open</h2></div>
        <div className="own-grid">
          <article><h3>{CLAIMS.warrantyYears}-year warranty</h3><p>Movement, case and water resistance as rated, for five years. Regulation outside the published on-wrist range is corrected free in year one.</p><Link href={`${BASE}/service`}>Warranty terms →</Link></article>
          <article><h3>Service from {money(CLAIMS.serviceFrom)}</h3><p>Full service prices are published per reference before you buy — chronographs {money(460)}, H-101 automatics {money(320)}. Named calibres mean any good independent can service a Halden too.</p><Link href={`${BASE}/service`}>Service prices →</Link></article>
          <article><h3>{CLAIMS.returnsDays} days, worn</h3><p>Wear it for up to {CLAIMS.returnsDays} days. If the fit verdict was wrong, return it for a full refund — we would rather learn than argue.</p><Link href={`${BASE}/faq`}>Returns &amp; sizing →</Link></article>
        </div>
        <figure className="wide-fig">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hd-workshop-home.webp" alt="Watchmaker regulating a movement at the Halden bench in Clerkenwell" loading="lazy" />
          <figcaption>Two benches in Clerkenwell. Regulated by hand, signed by the watchmaker.</figcaption>
        </figure>
      </section>

      <section className="section">
        <div className="section-head"><h2>Bench notes</h2><Link href={`${BASE}/journal`}>All notes →</Link></div>
        <div className="journal-grid">
          {ARTICLES.map((a) => (
            <article key={a.slug} className="journal-card">
              <Link href={`${BASE}/journal/${a.slug}`}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={a.image} alt="" loading="lazy" /></Link>
              <p className="fine mono">{a.date} · {a.readMins} min</p>
              <h3><Link href={`${BASE}/journal/${a.slug}`}>{a.title}</Link></h3>
              <p>{a.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function ShopPage() {
  return (
    <section className="section page-top">
      <div className="section-head">
        <h1>All references</h1>
        <p>Every dimension published, every strap priced in the open. No strikethroughs, no promo codes — the price is the price.</p>
      </div>
      <ReferenceTable />
      <div className="section-head" style={{ marginTop: 48 }}><h2>Not sure of your size?</h2>
        <p>Save your wrist once and a fit verdict appears beside every reference.</p></div>
      <WristExplorer compact />
    </section>
  );
}

export function CollectionPage({ slug }: { slug: string }) {
  const col = COLLECTIONS.find((c) => c.slug === slug);
  const refs = REFERENCES.filter((r) => r.family === slug);
  if (!col) return <section className="section page-top"><h1>Collection not found</h1><Link className="btn btn-brass" href={`${BASE}/shop`}>All references</Link></section>;
  return (
    <>
      <section className="collection-hero">
        <div>
          <p className="ref-kicker mono">{refs.length} references · lug-to-lug published</p>
          <h1>{col.name}</h1><p className="lede">{col.tagline}</p>
          <p className="fine">From {money(Math.min(...refs.map((r) => r.price)))} · {CLAIMS.factLine}</p>
          <ul className="collection-refs">
            {refs.map((r) => <li key={r.ref}><Link href={`${BASE}/products/${r.slug}`}><span className="mono">Ref. {r.ref}</span> {r.name} <span className="mono">Ø{r.caseMm} · L2L {r.lugToLugMm.toFixed(1)}</span></Link></li>)}
          </ul>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={col.image} alt={`${col.name} collection — Halden watch photograph`} />
      </section>
      <section className="section">
        <ReferenceTable key={slug} initialFamily={slug} />
      </section>
    </>
  );
}

export function ComparePage() {
  const params = useSearchParams();
  const profile = useWristProfile();
  const [picked, setPicked] = useState<string[]>(() => (params.get("refs") || "H.40.01,H.36.01").split(",").filter((c) => byRef(c)).slice(0, 3));
  const refs = picked.map((c) => byRef(c)!).filter(Boolean);
  const toggle = (code: string) => setPicked((p) => p.includes(code) ? p.filter((x) => x !== code) : p.length >= 3 ? p : [...p, code]);
  // Only decision rows highlight; highlighting every difference highlights nothing.
  const rows: [string, (r: Reference) => string, boolean][] = [
    ["From price", (r) => money(r.price), true], ["Case Ø", (r) => `${r.caseMm.toFixed(1)}mm`, true],
    ["Lug-to-lug", (r) => `${r.lugToLugMm.toFixed(1)}mm`, true], ["Thickness", (r) => `${r.thicknessMm.toFixed(1)}mm (${r.thicknessNoGlassMm.toFixed(1)} without glass)`, true],
    ["Lug width", (r) => `${r.lugWidthMm}mm`, false], ["Weight (head)", (r) => `${r.weightG}g`, false],
    ["Complication", (r) => r.complication, false], ["Calibre", (r) => `${r.calibre.code} — ${r.calibre.base}`, false],
    ["Reserve", (r) => `${r.calibre.reserveH}h`, false], ["Frequency", (r) => `${r.calibre.frequencyVph.toLocaleString()} vph`, false],
    ["Water", (r) => `${r.waterM}m — ${r.waterNote}`, true], ["Dial", (r) => `${r.dialColour}, ${r.dialFinish.toLowerCase()}`, false],
    ["Status", (r) => statusLabel(r), true], ["Warranty / service", (r) => `${r.warrantyYears} years · service ${money(r.servicePrice)}`, false],
  ];
  return (
    <section className="section page-top">
      <div className="section-head"><h1>Compare references</h1>
        <p>Pick two or three. The rows that decide fit and cost are highlighted where they differ; the fit row uses your saved wrist when you have one.</p></div>
      <div className="compare-picker" role="group" aria-label="Choose references to compare">
        {REFERENCES.map((r) => (
          <button key={r.ref} className={picked.includes(r.ref) ? "sel" : ""} aria-pressed={picked.includes(r.ref)} onClick={() => toggle(r.ref)}>
            <span className="mono">{r.ref}</span> {r.name}
          </button>
        ))}
      </div>
      {refs.length < 2 ? <p className="empty-note">Pick at least two references above.</p> : (<>
        <p className="compare-hint fine">Swipe sideways to see every reference →</p>
        <div className="table-wrap sheet-inset compare-wrap">
          <table className="compare-table" aria-label="Side-by-side specification comparison">
            <thead><tr><th scope="col"><span className="sr">Specification</span></th>
              {refs.map((r) => <th key={r.ref} scope="col">
                <Link href={`${BASE}/products/${r.slug}`}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={strapImage(r, r.straps[0].id).src} alt={r.imageAlt} /><span className="mono">Ref. {r.ref}</span><strong>{r.name}</strong></Link>
              </th>)}
            </tr></thead>
            <tbody>
              {profile && <tr className="diff"><th scope="row">On your {profile.circMm}mm wrist</th>
                {refs.map((r) => { const f = fitFor(r.lugToLugMm, r.caseMm, r.thicknessMm, profile.circMm, profile.shape);
                  return <td key={r.ref}><FitBadge r={r} profile={profile} /><span className="fine"> ratio {f.q.toFixed(2)}</span></td>; })}
              </tr>}
              {rows.map(([label, get, key]) => {
                const vals = refs.map(get); const differs = new Set(vals).size > 1;
                return <tr key={label} className={key && differs ? "diff" : ""}><th scope="row">{label}</th>{refs.map((r, i) => <td key={r.ref}>{vals[i]}</td>)}</tr>;
              })}
            </tbody>
          </table>
        </div>
      </>)}
      {!profile && <p className="fine" style={{ marginTop: 16 }}>Save your wrist in the <Link href={`${BASE}/#wrist-explorer`}>explorer</Link> to add a fit-verdict row here.</p>}
    </section>
  );
}

/* ---------------- PDP ---------------- */
export function ProductPage({ slug }: { slug: string }) {
  const r = bySlug(slug);
  const { add, toggleWish, isWished, showToast } = useCart();
  const profile = useWristProfile();
  const [imgIdx, setImgIdx] = useState(0);
  const [showDims, setShowDims] = useState(true);
  const [strapId, setStrapId] = useState(r?.straps[0].id || "");
  const [len, setLen] = useState<"S" | "M" | "L">("M");
  const [qty, setQty] = useState(1);
  const [sticky, setSticky] = useState(false);
  const [waitEmail, setWaitEmail] = useState(""); const [waitMsg, setWaitMsg] = useState("");
  const buyRef = useRef<HTMLElement | null>(null);

  useEffect(() => { if (r && profile) setLen(strapLengthFor(profile.circMm, r.lugToLugMm)); }, [r, profile]);
  useEffect(() => {
    const check = () => { const el = buyRef.current; if (!el) return; const r = el.getBoundingClientRect();
      setSticky(window.scrollY > 650 && (r.bottom < 0 || r.top > window.innerHeight)); };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); };
  }, [r]);

  if (!r) return <section className="section page-top"><h1>Reference not found</h1><p>That reference does not exist in the index.</p><Link className="btn btn-brass" href={`${BASE}/shop`}>All references</Link></section>;
  const strap = r.straps.find((s) => s.id === strapId) || r.straps[0];
  const price = r.price + strap.delta;
  const fit = profile ? fitFor(r.lugToLugMm, r.caseMm, r.thicknessMm, profile.circMm, profile.shape) : null;
  const wished = isWished(r.slug);
  const addToBag = () => add({ slug: r.slug, name: `${r.name} ${r.ref}`, price, image: strapImage(r, strapId).src, variant: `${strap.label} · Length ${len}` }, qty);
  const joinWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(waitEmail)) { setWaitMsg("Enter a valid email address."); return; }
    setWaitMsg(`You're on the waitlist for Ref. ${r.ref}. We email in order when the next edition opens — no deposit, no pressure.`);
    setWaitEmail("");
  };
  const gallery = [strapImage(r, strapId), ...r.gallery.slice(1)];
  const specGroups: [string, [string, string][]][] = [
    ["Case", [["Material", r.caseMaterial], ["Finish", r.caseFinish], ["Diameter", `Ø ${r.caseMm.toFixed(1)}mm`], ["Lug-to-lug", `${r.lugToLugMm.toFixed(1)}mm`], ["Thickness", `${r.thicknessMm.toFixed(1)}mm (${r.thicknessNoGlassMm.toFixed(1)}mm without glass)`], ["Lug width", `${r.lugWidthMm}mm`], ["Weight (head only)", `${r.weightG}g`], ["Crown", r.crown]]],
    ["Dial & glass", [["Dial", `${r.dialColour} — ${r.dialFinish.toLowerCase()}`], ["Indices", r.indices], ["Lume", r.lume], ["Front crystal", r.crystalFront], ["Caseback", r.crystalBack]]],
    ["Movement", [["Calibre", `${r.calibre.code} (${r.calibre.base})`], ["Type", r.calibre.type], ["Jewels", `${r.calibre.jewels}`], ["Frequency", `${r.calibre.frequencyVph.toLocaleString()} vibrations/hour`], ["Hacking seconds", r.calibre.hacking ? "Yes" : "No"], ["Power reserve", `${r.calibre.reserveH} hours`], ["Accuracy", CLAIMS.accuracy]]],
    ["Strap", [["Fitted strap", `${strap.label} — ${strap.material}`], ["Taper", `${r.lugWidthMm}mm → ${strap.taperMm}mm`], ["Buckle / clasp", strap.buckle], ["Lengths", `S ${strap.lengths.S} · M ${strap.lengths.M} · L ${strap.lengths.L}`]]],
    ["Water", [["Rating", `${r.waterM}m`], ["In plain language", r.waterNote]]],
    ["Warranty & service", [["Warranty", `${r.warrantyYears} years, movement, case and rated water resistance`], ["Service interval", r.serviceInterval], ["Full service price", `${money(r.servicePrice)} — published, fixed`]]],
  ];

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href={`${BASE}/shop`}>References</Link> <span aria-hidden="true">/</span>
        <Link href={`${BASE}/collections/${r.family}`}>{COLLECTIONS.find((c) => c.slug === r.family)?.name}</Link> <span aria-hidden="true">/</span>
        <span aria-current="page" className="mono">Ref. {r.ref}</span>
      </nav>
      <section className="pdp">
        <div className="pdp-gallery">
          <figure className="pdp-main">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={gallery[imgIdx].src} alt={gallery[imgIdx].caption} />
            {showDims && hasCalibration(gallery[imgIdx].src) && <DimensionOverlay r={r} src={gallery[imgIdx].src} />}
            <figcaption>{gallery[imgIdx].caption}</figcaption>
          </figure>
          <div className="pdp-thumbs" role="group" aria-label="Product photographs">
            {gallery.map((g, i) => (
              <button key={g.src + i} className={i === imgIdx ? "sel" : ""} aria-pressed={i === imgIdx} aria-label={`Photo ${i + 1}: ${g.caption}`} onClick={() => setImgIdx(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}<img src={g.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <button className="btn btn-small" aria-pressed={showDims} onClick={() => setShowDims(!showDims)}>
            {showDims ? "Hide dimension lines" : "Show dimension lines"}
          </button>
        </div>

        <div className="pdp-head">
          <p className="ref-kicker mono">Ref. {r.ref} · {r.complication}</p>
          <h1>{r.name}</h1>
          <p className="pdp-rating" aria-label={`Rated ${r.rating} out of 5 from ${r.reviews} reviews`}>★★★★★ {r.rating.toFixed(1)} · {r.reviews} owner reviews</p>
          <p className="lede">{r.blurb}</p>
          <p className="spec-strip mono">
            <span>Ø {r.caseMm.toFixed(1)}mm</span><span>L2L {r.lugToLugMm.toFixed(1)}mm</span>
            <span>{r.thicknessMm.toFixed(1)}mm</span><span className="spec-extra">{r.waterM}m</span><span className="spec-extra">Cal. {r.calibre.code}</span>
          </p>
          <p className="pdp-price"><strong>{money(price)}</strong>
            {strap.delta > 0 && <span className="fine"> ({money(r.price)} + {money(strap.delta)} {strap.label.toLowerCase()})</span>}
          </p>
          <p className={`status-line ${purchasable(r) ? "" : "status-out"}`}>{statusLabel(r)}</p>
        </div>
        <div className="pdp-rest">
          <fieldset className="field"><legend>Strap — {r.lugWidthMm}mm fitting</legend>
            {r.straps.map((s) => (
              <label key={s.id} className={`opt ${strapId === s.id ? "sel" : ""}`}>
                <input type="radio" name="pdp-strap" checked={strapId === s.id} onChange={() => { setStrapId(s.id); setImgIdx(0); }} />
                <span>{s.label}<small>{s.material}</small></span>
                <span className="mono">{s.delta === 0 ? "Included" : `+${money(s.delta)}`}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="field"><legend>Length{profile ? ` — preselected for your ${profile.circMm}mm wrist` : ""}</legend>
            <div className="seg">
              {(["S", "M", "L"] as const).map((l) => (
                <button key={l} type="button" className={len === l ? "sel" : ""} aria-pressed={len === l} onClick={() => setLen(l)}>{l}<small>{strap.lengths[l]}</small></button>
              ))}
            </div>
            {strap.kind === "bracelet" && <p className="fine">We size the bracelet before shipping and include the removed links.</p>}
          </fieldset>

          <div className="pdp-fit">
            {fit && profile ? (
              <p><FitBadge r={r} profile={profile} /> <span>{r.lugToLugMm.toFixed(1)}mm lug-to-lug on your {profile.circMm}mm ({profile.shape}) wrist — {fit.meaning}</span></p>
            ) : (
              <p>No saved wrist yet. <a href="#pdp-explorer">Check this reference on your wrist</a> — it takes ten seconds.</p>
            )}
          </div>

          {purchasable(r) ? (
            <div className="buy-row" ref={buyRef as React.RefObject<HTMLDivElement>}>
              <div className="qty qty-lg" aria-label="Quantity">
                <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span aria-live="polite">{qty}</span>
                <button aria-label="Increase quantity" onClick={() => setQty(Math.min(9, qty + 1))}>+</button>
              </div>
              <button className="btn btn-brass btn-lg buy-btn" onClick={addToBag}>Add to bag — {money(price * qty)}</button>
              <button className={`wish-btn wish-inline ${wished ? "on" : ""}`} aria-pressed={wished}
                aria-label={`${wished ? "Remove" : "Save"} ${r.name} ${wished ? "from" : "to"} wishlist`}
                onClick={() => { toggleWish(r.slug); showToast(wished ? `${r.name} removed from wishlist` : `${r.name} saved to wishlist`); }}>{wished ? "♥" : "♡"}</button>
            </div>
          ) : (
            <form id="waitlist" className="waitlist" ref={buyRef as React.RefObject<HTMLFormElement>} onSubmit={joinWaitlist} noValidate>
              <p><strong>Sold out.</strong> Edition of {r.status.editionSize}, numbered. Join the waitlist for the second run — in order, no deposit.</p>
              <label className="sr" htmlFor="wait-email">Email for waitlist</label>
              <div className="nl-row">
                <input id="wait-email" type="email" value={waitEmail} onChange={(e) => setWaitEmail(e.target.value)} placeholder="you@example.com" />
                <button className="btn btn-brass" type="submit">Join waitlist</button>
              </div>
              {waitMsg && <p className="form-msg" role="status">{waitMsg}</p>}
            </form>
          )}
          <p className="fine">{CLAIMS.shipNote} {CLAIMS.returnsDays}-day worn returns. In the box: the watch on your chosen strap, signed regulation record, warranty card, strap tool.</p>
        </div>
      </section>

      <section className="section pdp-story">
        <div className="section-head"><h2>About Ref. {r.ref}</h2></div>
        <p className="story-p">{r.description}</p>
      </section>

      <section className="section" id="pdp-explorer">
        <div className="section-head"><h2>On your wrist</h2>
          <p>Ref. {r.ref} is loaded. Save your wrist and a fit verdict appears on every card, table row and product page.</p></div>
        <WristExplorer initialRef={r.ref} compact />
      </section>

      <section className="section">
        <div className="section-head"><h2>Specification</h2><p>Every dimension, calibre and ownership cost for Ref. {r.ref}, in one place.</p></div>
        <div className="ledger sheet-inset">
          {specGroups.map(([group, rows]) => (
            <div key={group} className="ledger-group">
              <h3>{group}</h3>
              <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28 }}><RegulationRecord r={r} /></div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Neighbouring references</h2><Link href={`${BASE}/compare?refs=${r.ref},${REFERENCES.find((x) => x.ref !== r.ref)?.ref}`}>Compare →</Link></div>
        <div className="card-grid">
          {REFERENCES.filter((x) => x.family === r.family && x.ref !== r.ref).concat(REFERENCES.filter((x) => x.family !== r.family)).slice(0, 3).map((x) => <RefCard key={x.ref} r={x} />)}
        </div>
      </section>

      {sticky && (
        <div className="sticky-ref" role="region" aria-label="Quick buy">
          <span className="mono">Ref. {r.ref}</span><strong>{r.name}</strong>
          <span className="mono">{money(price)}</span>
          {fit && <FitBadge r={r} profile={profile} />}
          {purchasable(r)
            ? <button className="btn btn-brass" onClick={addToBag}>Add to bag</button>
            : <a className="btn btn-brass" href="#waitlist">Join waitlist</a>}
        </div>
      )}
    </>
  );
}
