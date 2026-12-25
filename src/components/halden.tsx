"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { REFERENCES, COLLECTIONS, CLAIMS, statusLabel, purchasable, strapImage, type Reference } from "../data/halden";
import { useCart } from "../lib/cart";
import { fitFor, strapLengthFor, linksToRemove, loadProfile, saveProfile, type WristProfile, type WristShape } from "../lib/wrist";

export const money = (n: number) => "$" + n.toLocaleString("en-US");
export const BASE = "/halden";

export function useWristProfile() {
  const [profile, setProfile] = useState<WristProfile | null>(null);
  useEffect(() => {
    setProfile(loadProfile());
    const on = (e: Event) => setProfile((e as CustomEvent).detail);
    window.addEventListener("halden-wrist", on);
    return () => window.removeEventListener("halden-wrist", on);
  }, []);
  return profile;
}
function useScrollLock(on: boolean) {
  useEffect(() => {
    if (!on) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [on]);
}
export function FitBadge({ r, profile }: { r: Reference; profile: WristProfile | null }) {
  if (!profile) return null;
  const f = fitFor(r.lugToLugMm, r.caseMm, r.thicknessMm, profile.circMm, profile.shape);
  return <span className={`fit-badge fit-${f.verdict.split(" ")[0].toLowerCase()}`}>On your {profile.circMm}mm wrist: {f.verdict}</span>;
}

/* ---------------- chrome ---------------- */
const NAV: [string, string][] = [
  ["Automatic", `${BASE}/collections/automatic`], ["Chronograph", `${BASE}/collections/chronograph`],
  ["Dress", `${BASE}/collections/dress`], ["Compare", `${BASE}/compare`],
  ["Regulation", `${BASE}/regulation`], ["Service", `${BASE}/service`], ["Journal", `${BASE}/journal`],
];
export function Header() {
  const { count, setDrawerOpen, wishlist } = useCart();
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter(); const path = usePathname();
  useScrollLock(menu);
  useEffect(() => setMenu(false), [path]);
  const search = (e: React.FormEvent) => { e.preventDefault(); router.push(`${BASE}/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`); };
  return (
    <header className="hdr">
      <div className="factline"><span className="fact-full">{CLAIMS.factLine}</span><span className="fact-short">Five-position regulation · 5-year warranty</span></div>
      <div className="hdr-in">
        <button className="icon-btn menu-btn" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}>☰</button>
        <Link href={BASE} className="wordmark" aria-label="Halden home">HALDEN<span>Watch Co. · Clerkenwell</span></Link>
        <nav className="hdr-nav" aria-label="Primary">
          {NAV.map(([label, href]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <form className="hdr-search" onSubmit={search} role="search">
          <label className="sr" htmlFor="hdr-q">Search reference</label>
          <input id="hdr-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ref. H.40.01…" />
          <button type="submit" aria-label="Search">⌕</button>
        </form>
        <Link className="icon-btn" href={`${BASE}/wishlist`} aria-label={`Wishlist, ${wishlist.length} saved`}>♡{wishlist.length > 0 && <em>{wishlist.length}</em>}</Link>
        <button className="bag-btn" onClick={() => setDrawerOpen(true)} aria-label={`Open bag, ${count} items`}>Bag{count > 0 && <em>{count}</em>}</button>
      </div>
      {menu && (
        <div className="sheet-overlay" onClick={() => setMenu(false)}>
          <nav className="menu-sheet" aria-label="Menu" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-head"><strong>Halden</strong><button className="icon-btn" aria-label="Close menu" onClick={() => setMenu(false)}>✕</button></div>
            {NAV.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <Link href={`${BASE}/shop`}>All references</Link>
            <Link href={`${BASE}/about`}>The bench</Link>
            <Link href={`${BASE}/contact`}>Contact</Link>
            <Link href={`${BASE}/faq`}>FAQ</Link>
            <form className="menu-search" onSubmit={search} role="search">
              <label className="sr" htmlFor="menu-q">Search reference</label>
              <input id="menu-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reference, e.g. H.40.01" />
              <button className="btn btn-brass" type="submit">Search</button>
            </form>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  const sub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg("Enter a valid email address."); return; }
    setMsg("You're on the bench list. One letter a month, no noise."); setEmail("");
  };
  return (
    <footer className="ftr">
      <div className="ftr-in">
        <div>
          <p className="wordmark">HALDEN<span>Watch Co. · Clerkenwell</span></p>
          <p className="ftr-note">Automatic, chronograph and dress watches, regulated in five positions and signed by the watchmaker who timed them.</p>
          <p className="ftr-note">{CLAIMS.contact.address}<br />{CLAIMS.contact.email} · {CLAIMS.contact.phone}</p>
        </div>
        <nav aria-label="References"><h3>References</h3>
          {COLLECTIONS.map((c) => <Link key={c.slug} href={`${BASE}/collections/${c.slug}`}>{c.name}</Link>)}
          <Link href={`${BASE}/shop`}>All references</Link><Link href={`${BASE}/compare`}>Compare</Link>
        </nav>
        <nav aria-label="Ownership"><h3>Ownership</h3>
          <Link href={`${BASE}/regulation`}>Regulation record</Link><Link href={`${BASE}/service`}>Service &amp; warranty</Link>
          <Link href={`${BASE}/faq`}>FAQ</Link><Link href={`${BASE}/about`}>The bench</Link><Link href={`${BASE}/contact`}>Contact</Link>
        </nav>
        <div>
          <h3>The bench list</h3>
          <p className="ftr-note">Batch dates, new references and regulation notes. Monthly.</p>
          <form onSubmit={sub} noValidate>
            <label className="sr" htmlFor="nl-email">Email address</label>
            <div className="nl-row"><input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /><button className="btn btn-brass" type="submit">Join</button></div>
            {msg && <p className="form-msg" role="status">{msg}</p>}
          </form>
        </div>
      </div>
      <p className="ftr-legal">© 2026 Halden Watch Co. Concept store — prices in USD, insured shipping and duties included as stated. {CLAIMS.accuracy}</p>
    </footer>
  );
}

export function CartDrawer() {
  const { items, subtotal, drawerOpen, setDrawerOpen, setQty, remove, showToast, restore } = useCart();
  useScrollLock(drawerOpen);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    if (drawerOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, setDrawerOpen]);
  if (!drawerOpen) return null;
  return (
    <div className="sheet-overlay" onClick={() => setDrawerOpen(false)}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your bag" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head"><strong>Your bag</strong><button className="icon-btn" aria-label="Close bag" onClick={() => setDrawerOpen(false)}>✕</button></div>
        {items.length === 0 ? (
          <div className="empty"><p>Your bag is empty.</p><Link className="btn btn-brass" href={`${BASE}/shop`} onClick={() => setDrawerOpen(false)}>Browse references</Link></div>
        ) : (
          <>
            <ul className="drawer-items">
              {items.map((i) => (
                <li key={i.key}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.image} alt="" />
                  <div className="di-main">
                    <strong>{i.name}</strong><span>{i.variant}</span>
                    <div className="qty" aria-label={`Quantity for ${i.name}`}>
                      <button aria-label="Decrease quantity" onClick={() => setQty(i.key, i.qty - 1)}>−</button>
                      <span aria-live="polite">{i.qty}</span>
                      <button aria-label="Increase quantity" onClick={() => setQty(i.key, i.qty + 1)}>+</button>
                    </div>
                  </div>
                  <div className="di-side"><strong>{money(i.price * i.qty)}</strong>
                    <button className="link-btn" onClick={() => { const r = remove(i.key); if (r) showToast(`${r.name} removed from bag`, "Undo", () => restore(r)); }}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <p><span>Subtotal</span><strong>{money(subtotal)}</strong></p>
              <p className="fine">Insured shipping included. Duties prepaid in the US, UK and EU.</p>
              <Link className="btn btn-brass btn-wide" href={`${BASE}/checkout`} onClick={() => setDrawerOpen(false)}>Checkout</Link>
              <Link className="btn btn-ghost btn-wide" href={`${BASE}/cart`} onClick={() => setDrawerOpen(false)}>View bag</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export function Toast() {
  const { toast, dismissToast, announce } = useCart();
  return (
    <>
      <span className="sr" aria-live="polite">{announce}</span>
      {toast && (
        <div className="toast" role="status">
          <span>{toast.msg}</span>
          {toast.actionLabel && <button onClick={() => { toast.onAction?.(); dismissToast(); }}>{toast.actionLabel}</button>}
          <button aria-label="Dismiss" onClick={dismissToast}>✕</button>
        </div>
      )}
    </>
  );
}

/* ---------------- dimensioned drawing ----------------
   Calibrated per photograph: extension lines land on the measured case
   edges and lug-tip midpoints of that image (percent coordinates read
   from gridded proofs). Thickness is a leader callout to the case flank,
   never a line across the dial — it cannot be measured front-on. */
interface Cal { aspect: number; caseX: [number, number]; caseY: [number, number];
  lugY: [number, number]; flank: [number, number]; thickLabel: [number, number];
  diag?: { lugTop: [number, number]; lugBot: [number, number]; dimTop: [number, number]; dimBot: [number, number]; label: [number, number] } }
const CAL: Record<string, Cal> = {
  "/img/hd-hero.webp": { aspect: 1.5, caseX: [23.3, 72], caseY: [25, 80], lugY: [25, 83], flank: [34, 65], thickLabel: [37, 94],
    diag: { lugTop: [37.8, 24.8], lugBot: [61.4, 83.2], dimTop: [19.8, 32.8], dimBot: [43.4, 91.2], label: [13, 62] } },
  "/img/hd-meridian36.webp": { aspect: 1.14, caseX: [13.8, 81.6], caseY: [18, 66], lugY: [25, 69], flank: [36, 65], thickLabel: [39, 94],
    diag: { lugTop: [32.9, 25], lugBot: [57.9, 69], dimTop: [8, 42], dimBot: [28, 86], label: [5, 65] } },
  "/img/hd-product-meridian.webp": { aspect: 0.8, caseX: [20.5, 66.7], caseY: [24, 61], lugY: [22, 66], flank: [22, 59], thickLabel: [6, 78] },
  "/img/hd-product-field.webp": { aspect: 0.8, caseX: [17, 72], caseY: [24, 61], lugY: [22, 67], flank: [22, 59], thickLabel: [6, 82] },
  "/img/hd-crop-atlas.webp": { aspect: 0.7, caseX: [8, 82], caseY: [27, 73], lugY: [25, 81], flank: [14, 70], thickLabel: [5, 94] },
  "/img/hd-crop-north.webp": { aspect: 0.79, caseX: [10, 80], caseY: [32, 79], lugY: [30, 86], flank: [16, 76], thickLabel: [5, 96] },
  "/img/hd-product-chronograph.webp": { aspect: 0.8, caseX: [16, 68], caseY: [25, 62], lugY: [23, 67], flank: [21, 60], thickLabel: [6, 78] },
  "/img/hd-crop-apex.webp": { aspect: 0.788, caseX: [15, 79.5], caseY: [29, 80], lugY: [27, 87], flank: [17, 77], thickLabel: [5, 96] },
  "/img/hd-product-dress.webp": { aspect: 0.8, caseX: [20, 72], caseY: [23, 64], lugY: [21, 68], flank: [25, 61], thickLabel: [6, 78] },
  "/img/hd-slim.webp": { aspect: 0.989, caseX: [17, 72], caseY: [28, 82], lugY: [25, 87], flank: [22, 79], thickLabel: [5, 95] },
  "/img/hd-product-heritage.webp": { aspect: 0.8, caseX: [23, 72], caseY: [29, 65], lugY: [27, 70], flank: [28, 62], thickLabel: [6, 84] },
};
export const hasCalibration = (src: string) => src in CAL;
export function DimensionOverlay({ r, src }: { r: Reference; src: string }) {
  const c = CAL[src];
  if (!c) return null;
  const W = c.aspect * 100, H = 100;
  const X = (v: number) => (v / 100) * W, Y = (v: number) => v;
  const [x1, x2] = c.caseX, [y1, y2] = c.caseY, cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  const dimY = Math.max(4, y1 - 7.5);
  const fs = Math.max(3.1, c.aspect * 3.4);
  const l2lX = Math.min(92, x2 + 8);
  const d = c.diag;
  const diagAngle = d ? Math.atan2(d.dimBot[1] - d.dimTop[1], X(d.dimBot[0]) - X(d.dimTop[0])) * 180 / Math.PI : 0;
  return (
    <svg className="dim-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <g className="dim-ext">
        <line x1={X(x1)} y1={Y(cy)} x2={X(x1)} y2={Y(dimY - 2.5)} />
        <line x1={X(x2)} y1={Y(cy)} x2={X(x2)} y2={Y(dimY - 2.5)} />
        {d ? <>
          <line x1={X(d.lugTop[0])} y1={Y(d.lugTop[1])} x2={X(d.dimTop[0])} y2={Y(d.dimTop[1])} />
          <line x1={X(d.lugBot[0])} y1={Y(d.lugBot[1])} x2={X(d.dimBot[0])} y2={Y(d.dimBot[1])} />
        </> : <>
          <line x1={X(cx)} y1={Y(c.lugY[0])} x2={X(l2lX + 2.5)} y2={Y(c.lugY[0])} />
          <line x1={X(cx)} y1={Y(c.lugY[1])} x2={X(l2lX + 2.5)} y2={Y(c.lugY[1])} />
        </>}
      </g>
      <g className="dim-lines">
        <line x1={X(x1)} y1={Y(dimY)} x2={X(x2)} y2={Y(dimY)} />
        <line x1={X(x1)} y1={Y(dimY - 2.2)} x2={X(x1)} y2={Y(dimY + 2.2)} />
        <line x1={X(x2)} y1={Y(dimY - 2.2)} x2={X(x2)} y2={Y(dimY + 2.2)} />
        {d ? <>
          <line x1={X(d.dimTop[0])} y1={Y(d.dimTop[1])} x2={X(d.dimBot[0])} y2={Y(d.dimBot[1])} />
        </> : <>
          <line x1={X(l2lX)} y1={Y(c.lugY[0])} x2={X(l2lX)} y2={Y(c.lugY[1])} />
          <line x1={X(l2lX - 2.2)} y1={Y(c.lugY[0])} x2={X(l2lX + 2.2)} y2={Y(c.lugY[0])} />
          <line x1={X(l2lX - 2.2)} y1={Y(c.lugY[1])} x2={X(l2lX + 2.2)} y2={Y(c.lugY[1])} />
        </>}
      </g>
      <text x={X(cx)} y={Y(dimY - 3)} textAnchor="middle" fontSize={fs}>Ø {r.caseMm.toFixed(1)}mm</text>
      {d
        ? <text x={X(d.label[0])} y={Y(d.label[1])} textAnchor="middle" fontSize={fs}
            transform={`rotate(${diagAngle.toFixed(1)} ${X(d.label[0])} ${Y(d.label[1])})`}>L2L {r.lugToLugMm.toFixed(1)}mm</text>
        : <text x={X(Math.min(98, l2lX + 4.6))} y={Y((c.lugY[0] + c.lugY[1]) / 2)} textAnchor="middle" fontSize={fs}
            transform={`rotate(90 ${X(Math.min(98, l2lX + 4.6))} ${Y((c.lugY[0] + c.lugY[1]) / 2)})`}>L2L {r.lugToLugMm.toFixed(1)}mm</text>}
    </svg>
  );
}

/* ---------------- quick-choose sheet ---------------- */
export function ConfigureSheet({ r, onClose }: { r: Reference; onClose: () => void }) {
  const { add } = useCart(); const profile = useWristProfile();
  const [strapId, setStrapId] = useState(r.straps[0].id);
  const [len, setLen] = useState<"S" | "M" | "L">("M");
  useScrollLock(true);
  useEffect(() => { if (profile) setLen(strapLengthFor(profile.circMm, r.lugToLugMm)); }, [profile, r]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const strap = r.straps.find((s) => s.id === strapId) || r.straps[0];
  const price = r.price + strap.delta;
  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="quick-sheet" role="dialog" aria-modal="true" aria-label={`Configure ${r.name} ${r.ref}`} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head"><strong>Ref. {r.ref} — {r.name}</strong><button className="icon-btn" aria-label="Close" onClick={onClose}>✕</button></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="qs-img" src={strapImage(r, strapId).src} alt={strapImage(r, strapId).caption} />
        <p className="qs-caption">{strapImage(r, strapId).caption}</p>
        <p className="fine">{statusLabel(r)}</p>
        <fieldset><legend>Strap</legend>
          {r.straps.map((s) => (
            <label key={s.id} className={`opt ${strapId === s.id ? "sel" : ""}`}>
              <input type="radio" name="qs-strap" checked={strapId === s.id} onChange={() => setStrapId(s.id)} />
              <span>{s.label}</span><span className="mono">{s.delta === 0 ? "Included" : `+${money(s.delta)}`}</span>
            </label>
          ))}
        </fieldset>
        <fieldset><legend>Length{profile ? ` — preselected for your ${profile.circMm}mm wrist` : ""}</legend>
          <div className="seg">
            {(["S", "M", "L"] as const).map((l) => (
              <button key={l} type="button" className={len === l ? "sel" : ""} aria-pressed={len === l} onClick={() => setLen(l)}>{l}<small>{strap.lengths[l]}</small></button>
            ))}
          </div>
        </fieldset>
        {purchasable(r) ? (
          <button className="btn btn-brass btn-wide" onClick={() => { add({ slug: r.slug, name: `${r.name} ${r.ref}`, price, image: strapImage(r, strapId).src, variant: `${strap.label} · Length ${len}` }); onClose(); }}>
            Add to bag — {money(price)}
          </button>
        ) : (
          <Link className="btn btn-brass btn-wide" href={`${BASE}/products/${r.slug}#waitlist`} onClick={onClose}>Join the waitlist</Link>
        )}
        <Link className="link-btn qs-full" href={`${BASE}/products/${r.slug}`} onClick={onClose}>Full specification →</Link>
      </div>
    </div>
  );
}

const CARD_FOCUS: Record<string, string> = {
  "H.40.01": "40% 42%", "H.36.01": "46% 42%", "H.42.02": "42% 40%",
  "H.40.03": "44% 42%", "H.36.04": "46% 40%", "H.40.05": "50% 44%",
};
/* ---------------- reference card ---------------- */
export function RefCard({ r }: { r: Reference }) {
  const { toggleWish, isWished, showToast } = useCart();
  const profile = useWristProfile();
  const [sheet, setSheet] = useState(false);
  const wished = isWished(r.slug);
  return (
    <article className="card">
      <Link href={`${BASE}/products/${r.slug}`} className="card-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={strapImage(r, r.straps[0].id).src} alt={r.imageAlt} loading="lazy" style={{ objectPosition: CARD_FOCUS[r.ref] || "50% 42%" }} />
        <span className="card-ref mono">Ref. {r.ref}</span>
        {!purchasable(r) && <span className="card-status">Sold out</span>}
      </Link>
      <button className={`wish-btn ${wished ? "on" : ""}`} aria-pressed={wished} aria-label={`${wished ? "Remove" : "Save"} ${r.name} ${r.ref} ${wished ? "from" : "to"} wishlist`}
        onClick={() => { toggleWish(r.slug); showToast(wished ? `${r.name} removed from wishlist` : `${r.name} saved to wishlist`); }}>{wished ? "♥" : "♡"}</button>
      <div className="card-body">
        <h3><Link href={`${BASE}/products/${r.slug}`}>{r.name}</Link></h3>
        <p className="card-spec mono">Ø{r.caseMm} · L2L {r.lugToLugMm.toFixed(1)} · {r.thicknessMm.toFixed(1)}mm · {r.waterM}m</p>
        <p className="card-sub">{r.complication} · Cal. {r.calibre.code}</p>
        <FitBadge r={r} profile={profile} />
        <div className="card-row">
          <strong>{money(r.price)}{r.straps.some((s) => s.delta > 0) && <small> from</small>}</strong>
          <button className="btn btn-small" onClick={() => setSheet(true)}>{purchasable(r) ? "Configure" : "Waitlist"}</button>
        </div>
      </div>
      {sheet && <ConfigureSheet r={r} onClose={() => setSheet(false)} />}
    </article>
  );
}
