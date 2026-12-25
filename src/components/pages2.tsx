"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { REFERENCES, ARTICLES, CLAIMS, bySlug, statusLabel, purchasable } from "../data/halden";
import { useCart } from "../lib/cart";
import { money, BASE, RefCard } from "./halden";
import { ReferenceTable, WristExplorer, RegulationRecord } from "./halden2";

export function AboutPage() {
  return (
    <>
      <section className="collection-hero">
        <div>
          <p className="ref-kicker mono">Est. Clerkenwell, London</p>
          <h1>The bench</h1>
          <p className="lede">Two benches, four watchmakers, ten references. Halden exists because the numbers a watch buyer actually needs — lug-to-lug, calibre, measured rate, service price — were the numbers brands hid.</p>
          <p>So we publish them: every dimension, the bought-in base under every Halden calibre code, the five measured rates for your individual watch, and the full service price before you buy. What remains is the part numbers cannot do — lacquer depth, a polished chamfer, a strap that darkens where your wrist bends it.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/hd-workshop-about.webp" alt="Watchmaker at the Halden bench, regulating a movement under a brass lamp" />
      </section>
      <section className="section">
        <div className="own-grid">
          <article><h3>Measured, then signed</h3><p>{CLAIMS.accuracy} The watchmaker who timed your watch signs the card.</p><Link href={`${BASE}/regulation`}>The regulation record →</Link></article>
          <article><h3>Named calibres</h3><p>Halden codes with the base movement disclosed — H-101 is a Sellita SW200-1, regulated here. Any competent independent can service a Halden; we earn the work instead of locking you in.</p><Link href={`${BASE}/service`}>Service &amp; warranty →</Link></article>
          <article><h3>Honest scale</h3><p>Lug-to-lug on every page, a wrist explorer that says “edge” when it means edge, and {CLAIMS.returnsDays} days worn to change your mind.</p><Link href={`${BASE}/#wrist-explorer`}>Wrist explorer →</Link></article>
        </div>
        <figure className="wide-fig">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hd-detail-case.webp" alt="Meridian case side profile on slate — brushed flank and polished bezel" loading="lazy" />
          <figcaption>Case finishing is where a photograph earns its keep: brushed flank, polished bezel edge, chamfered lugs.</figcaption>
        </figure>
      </section>
    </>
  );
}

export function RegulationPage() {
  return (
    <section className="section page-top">
      <div className="section-head"><h1>The regulation record</h1>
        <p>Here is exactly what ±4 seconds means at Halden — and what it does not.</p></div>
      <RegulationRecord />
      <div className="prose">
        <h2>Mean, not bound</h2>
        <p>{CLAIMS.accuracy} A single position may run outside ±4 — crown-down at +4 and crown-up at −1 average out across a day on a wrist, which is the point of measuring five.</p>
        <h2>On the wrist</h2>
        <p>{CLAIMS.accuracyOnWrist}</p>
        <h2>If yours runs outside it</h2>
        <p>Within the first year, regulation is free under warranty and the new record is filed beside the old. After that, regulation is included in every full service, priced per reference on the <Link href={`${BASE}/service`}>service page</Link>.</p>
      </div>
      <figure className="wide-fig">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/hd-movement.webp" alt="Calibre H-101 macro — balance, jewels and gear train" loading="lazy" />
        <figcaption>Calibre H-101. The record in your box is for your movement, not a sample — the table above is the sample.</figcaption>
      </figure>
    </section>
  );
}

export function ServicePage() {
  return (
    <section className="section page-top">
      <div className="section-head"><h1>Service &amp; warranty</h1>
        <p>Ten-year cost, in the open. Every reference carries a {CLAIMS.warrantyYears}-year warranty and a published, fixed full-service price.</p></div>
      <div className="table-wrap sheet-inset">
        <table className="ref-table service-table" aria-label="Published service prices per reference">
          <thead><tr><th scope="col">Ref.</th><th scope="col">Watch</th><th scope="col" className="hide-m">Calibre</th><th scope="col" className="hide-m">Interval</th><th scope="col">Full service</th><th scope="col">Warranty</th></tr></thead>
          <tbody>
            {REFERENCES.map((r) => (
              <tr key={r.ref}>
                <td className="mono ref-cell"><Link href={`${BASE}/products/${r.slug}`}>{r.ref}</Link></td>
                <td><Link href={`${BASE}/products/${r.slug}`}>{r.name}</Link></td>
                <td className="mono hide-m">{r.calibre.code}</td><td className="hide-m">{r.serviceInterval}</td>
                <td className="mono strong">{money(r.servicePrice)}</td><td>{r.warrantyYears} years</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="prose">
        <h2>What a full service includes</h2>
        <p>Full disassembly, cleaning, replacement of worn parts and all gaskets, re-regulation in five positions with a new signed record, water-resistance testing to the rated depth, and case refinishing only if you ask for it — original edges are worth keeping. Three to four weeks at the bench, insured return shipping included.</p>
        <h2>Warranty</h2>
        <p>{CLAIMS.warrantyYears} years on movement, case and rated water resistance. Straps are covered for defects for two years; leather darkening and creasing is wear, not a defect, and replacement straps are priced in Configure on every product page. Accidental damage is repaired at fixed prices quoted before work begins — never after.</p>
        <h2>Book a service</h2>
        <p>Email <a href={`mailto:${CLAIMS.contact.email}`}>{CLAIMS.contact.email}</a> with your reference number and we will send insured packaging. Or use the <Link href={`${BASE}/contact`}>contact page</Link>.</p>
      </div>
    </section>
  );
}

export function JournalPage() {
  return (
    <section className="section page-top">
      <div className="section-head"><h1>Bench notes</h1><p>Regulation, fit and ownership — written by the people who time the watches.</p></div>
      <div className="journal-grid">
        {ARTICLES.map((a) => (
          <article key={a.slug} className="journal-card">
            <Link href={`${BASE}/journal/${a.slug}`}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={a.image} alt="" loading="lazy" /></Link>
            <p className="fine mono">{a.date} · {a.readMins} min</p>
            <h2><Link href={`${BASE}/journal/${a.slug}`}>{a.title}</Link></h2>
            <p>{a.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ArticlePage({ slug }: { slug: string }) {
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return <section className="section page-top"><h1>Note not found</h1><Link className="btn btn-brass" href={`${BASE}/journal`}>All bench notes</Link></section>;
  return (
    <article className="section page-top article">
      <p className="fine mono">{a.date} · {a.readMins} min read</p>
      <h1>{a.title}</h1>
      <p className="lede">{a.excerpt}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="article-img" src={a.image} alt="" />
      <div className="prose">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      <div className="cta-row">
        <Link className="btn btn-brass" href={`${BASE}/shop`}>Browse references</Link>
        <Link className="btn btn-ghost" href={`${BASE}/journal`}>More bench notes</Link>
      </div>
    </article>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: "Sizing advice", message: "" });
  const [err, setErr] = useState(""); const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return setErr("Please add your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setErr("Enter a valid email address.");
    if (form.message.trim().length < 10) return setErr("Tell us a little more (10+ characters) so the right watchmaker can reply.");
    setErr(""); setDone(true);
  };
  return (
    <section className="section page-top two-col">
      <div>
        <h1>Contact the bench</h1>
        <p className="lede">Sizing questions get a watchmaker, not a script. Include your wrist circumference and the reference you are considering.</p>
        <p>{CLAIMS.contact.address}<br />{CLAIMS.contact.email}<br />{CLAIMS.contact.phone}<br />{CLAIMS.contact.hours}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="side-img" src="/img/hd-wrist-journal.webp" alt="Meridian on a 170mm wrist" loading="lazy" />
      </div>
      {done ? (
        <div className="success-box" role="status">
          <h2>Message received</h2>
          <p>Thank you, {form.name.split(" ")[0]}. We reply within one working day ({CLAIMS.contact.hours}).</p>
          <button className="btn btn-ghost" onClick={() => { setDone(false); setForm({ name: "", email: "", topic: "Sizing advice", message: "" }); }}>Send another</button>
        </div>
      ) : (
        <form className="form" onSubmit={submit} noValidate>
          <label className="field"><span>Name</span><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
          <label className="field"><span>Email</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" /></label>
          <label className="field"><span>Topic</span>
            <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
              {["Sizing advice", "Order question", "Service booking", "Waitlist", "Other"].map((t) => <option key={t}>{t}</option>)}
            </select></label>
          <label className="field"><span>Message</span><textarea rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="e.g. My wrist is 158mm, flat shape. Meridian 40 or 36?" /></label>
          {err && <p className="form-err" role="alert">{err}</p>}
          <button className="btn btn-brass btn-lg" type="submit">Send to the bench</button>
        </form>
      )}
    </section>
  );
}

export function FaqPage() {
  const faqs: [string, string][] = [
    ["How do I choose a size?", "Measure your wrist circumference in millimetres where the watch will sit, then use the wrist explorer on the home page. It is built on lug-to-lug — the number that decides fit — and gives a plain verdict: compact, balanced, bold, edge or overhang. Save your wrist and a fit verdict appears beside every reference."],
    ["What does ±4 seconds a day mean?", CLAIMS.accuracy + " " + CLAIMS.accuracyOnWrist],
    ["Are the calibres in-house?", "No, and we print the base movement under every Halden calibre code — H-101 is a Sellita SW200-1 regulated at our bench. Named calibres mean honest pricing and service by any competent independent watchmaker."],
    ["Can I swim in it?", "It depends on the reference, and each product page says so in plain language: 30–50m is splash and rain only, 100m is swim and shower, and the Atlas at 200m is the one to dive in. Never operate chronograph pushers underwater."],
    ["What does servicing cost?", `Published per reference, from ${money(CLAIMS.serviceFrom)} (Field/Atlas) to ${money(460)} (chronographs), every 5–7 years. The full table is on the service page — no quote-request theatre.`],
    ["What is the warranty?", `${CLAIMS.warrantyYears} years on movement, case and rated water resistance. Regulation outside the published on-wrist range is corrected free in the first year.`],
    ["Shipping, duties and returns?", `${CLAIMS.shipNote} Returns are ${CLAIMS.returnsDays} days, worn — if the fit is wrong, send it back for a full refund.`],
    ["Why is there no promo code?", "Because the price is the price. No compare-at strikethroughs, no codes, no countdowns. Strap and bracelet deltas are shown explicitly in Configure instead."],
    ["The Apex is sold out — now what?", "The Apex Chronograph is a numbered edition of 300 and the first run has sold out. Join the waitlist on its product page; we email in order when the second run opens, with no deposit taken."],
  ];
  return (
    <section className="section page-top narrow">
      <div className="section-head"><h1>Questions, answered plainly</h1></div>
      {faqs.map(([q, a]) => (
        <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>
      ))}
      <p style={{ marginTop: 24 }}>Still unsure? <Link href={`${BASE}/contact`}>Ask the bench</Link> with your wrist measurement.</p>
    </section>
  );
}

export function SearchPage() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase().replace(/^ref\.?\s*/, "");
    if (!needle) return REFERENCES;
    return REFERENCES.filter((r) => [r.ref, r.name, r.complication, r.calibre.code, r.calibre.base, r.family, r.dialColour, `${r.caseMm}mm`]
      .join(" ").toLowerCase().includes(needle));
  }, [q]);
  return (
    <section className="section page-top">
      <div className="section-head"><h1>Search references</h1>
        <p>Reference numbers work here — try <button className="link-btn mono" onClick={() => setQ("H.40.01")}>H.40.01</button>, a calibre like <button className="link-btn mono" onClick={() => setQ("H-201")}>H-201</button>, or “GMT”.</p></div>
      <form className="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="sr" htmlFor="search-q">Search references</label>
        <input id="search-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reference, name or calibre…" autoFocus />
        {q && <button type="button" className="btn btn-ghost" onClick={() => setQ("")}>Clear</button>}
      </form>
      <p aria-live="polite" className="fine">{results.length} {results.length === 1 ? "reference" : "references"}{q ? ` for “${q}”` : ""}</p>
      {results.length === 0
        ? <div className="empty-note"><p>Nothing matches “{q}”. Check the reference format (H.40.01) or browse the full index.</p><Link className="btn btn-brass" href={`${BASE}/shop`}>All references</Link></div>
        : <div className="card-grid">{results.map((r) => <RefCard key={r.ref} r={r} />)}</div>}
    </section>
  );
}

export function WishlistPage() {
  const { wishlist, toggleWish, add, showToast } = useCart();
  const refs = wishlist.map((s) => bySlug(s)).filter(Boolean) as NonNullable<ReturnType<typeof bySlug>>[];
  const available = refs.filter(purchasable);
  return (
    <section className="section page-top">
      <div className="section-head"><h1>Wishlist</h1>
        <p>{refs.length ? `${refs.length} saved reference${refs.length > 1 ? "s" : ""}. Sold-out references stay saved but cannot be added to the bag.` : "Nothing saved yet — tap the heart on any reference."}</p></div>
      {refs.length === 0
        ? <Link className="btn btn-brass" href={`${BASE}/shop`}>Browse references</Link>
        : <>
            <div className="card-grid">{refs.map((r) => <RefCard key={r.ref} r={r} />)}</div>
            <div className="cta-row" style={{ marginTop: 24 }}>
              <button className="btn btn-brass" disabled={available.length === 0}
                onClick={() => { available.forEach((r) => add({ slug: r.slug, name: `${r.name} ${r.ref}`, price: r.price, image: r.image, variant: `${r.straps[0].label} · Length M` }, 1, false)); showToast(`${available.length} reference${available.length > 1 ? "s" : ""} added to bag`); }}>
                Add available to bag ({available.length})
              </button>
              <button className="btn btn-ghost" onClick={() => refs.forEach((r) => toggleWish(r.slug))}>Clear wishlist</button>
            </div>
            {refs.some((r) => !purchasable(r)) && <p className="fine">Sold-out references were not added — join their waitlist from the product page.</p>}
          </>}
    </section>
  );
}

export function CartPage() {
  const { items, subtotal, setQty, remove, restore, showToast } = useCart();
  return (
    <section className="section page-top narrow">
      <div className="section-head"><h1>Your bag</h1></div>
      {items.length === 0 ? (
        <div className="empty-note"><p>Your bag is empty.</p><Link className="btn btn-brass" href={`${BASE}/shop`}>Browse references</Link></div>
      ) : (
        <>
          <ul className="cart-items">
            {items.map((i) => (
              <li key={i.key}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.image} alt="" />
                <div className="di-main">
                  <Link href={`${BASE}/products/${i.slug}`}><strong>{i.name}</strong></Link><span>{i.variant}</span>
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
          <div className="totals sheet-inset">
            <p><span>Subtotal</span><strong>{money(subtotal)}</strong></p>
            <p><span>Insured shipping &amp; duties (US/UK/EU)</span><strong>Included</strong></p>
            <p className="totals-grand"><span>Total</span><strong>{money(subtotal)}</strong></p>
            <p className="fine">No promo codes, no surprise fees at checkout. {CLAIMS.returnsDays}-day worn returns.</p>
            <Link className="btn btn-brass btn-wide btn-lg" href={`${BASE}/checkout`}>Checkout</Link>
            <Link className="btn btn-ghost btn-wide" href={`${BASE}/shop`}>Continue browsing</Link>
          </div>
        </>
      )}
    </section>
  );
}

export function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", postcode: "", country: "United Kingdom", card: "", expiry: "", cvc: "" });
  const [err, setErr] = useState(""); const [order, setOrder] = useState<string | null>(null);
  const set = (k: string, v: string) => setForm({ ...form, [k]: v });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return setErr("Your bag is empty.");
    if (!form.name.trim()) return setErr("Add the name for delivery.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setErr("Enter a valid email for the order confirmation.");
    if (!form.address.trim() || !form.city.trim() || !form.postcode.trim()) return setErr("Complete the delivery address.");
    const digits = form.card.replace(/\D/g, "");
    if (digits.length < 15 || digits.length > 16) return setErr("Enter a valid card number (demo checkout — use 4242 4242 4242 4242).");
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) return setErr("Expiry as MM/YY.");
    if (!/^\d{3,4}$/.test(form.cvc)) return setErr("CVC is 3–4 digits.");
    setErr("");
    setOrder("HLD-" + Math.floor(100000 + Math.random() * 900000));
    clear();
  };
  if (order) return (
    <section className="section page-top narrow">
      <div className="success-box" role="status">
        <h1>Order confirmed</h1>
        <p>Order <strong className="mono">{order}</strong> — thank you, {form.name.split(" ")[0]}. A confirmation is on its way to {form.email}.</p>
        <p>Your watch is regulated, timed in five positions and signed before it ships in 2 working days, insured, with the regulation record in the box.</p>
        <div className="cta-row">
          <Link className="btn btn-brass" href={`${BASE}/shop`}>Continue browsing</Link>
          <Link className="btn btn-ghost" href={`${BASE}/service`}>Service &amp; warranty</Link>
        </div>
      </div>
    </section>
  );
  return (
    <section className="section page-top two-col">
      <form className="form" onSubmit={submit} noValidate>
        <h1>Checkout</h1>
        <p className="fine">Demo checkout — no payment is taken. Use card 4242 4242 4242 4242.</p>
        <label className="field"><span>Full name</span><input value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></label>
        <label className="field"><span>Email</span><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></label>
        <label className="field"><span>Address</span><input value={form.address} onChange={(e) => set("address", e.target.value)} autoComplete="street-address" /></label>
        <div className="form-2">
          <label className="field"><span>City</span><input value={form.city} onChange={(e) => set("city", e.target.value)} autoComplete="address-level2" /></label>
          <label className="field"><span>Postcode</span><input value={form.postcode} onChange={(e) => set("postcode", e.target.value)} autoComplete="postal-code" /></label>
        </div>
        <label className="field"><span>Country</span>
          <select value={form.country} onChange={(e) => set("country", e.target.value)}>
            {["United Kingdom", "United States", "India", "Germany", "France", "United Arab Emirates", "Australia", "Japan", "Other"].map((c) => <option key={c}>{c}</option>)}
          </select></label>
        <label className="field"><span>Card number</span>
          <input inputMode="numeric" value={form.card} placeholder="4242 4242 4242 4242"
            onChange={(e) => set("card", e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "))} autoComplete="cc-number" /></label>
        <div className="form-2">
          <label className="field"><span>Expiry MM/YY</span><input value={form.expiry} placeholder="12/28" onChange={(e) => set("expiry", e.target.value)} autoComplete="cc-exp" /></label>
          <label className="field"><span>CVC</span><input inputMode="numeric" value={form.cvc} onChange={(e) => set("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))} autoComplete="cc-csc" /></label>
        </div>
        {err && <p className="form-err" role="alert">{err}</p>}
        <button className="btn btn-brass btn-lg btn-wide" type="submit" disabled={items.length === 0}>Pay {money(subtotal)}</button>
        <button type="button" className="link-btn" onClick={() => router.push(`${BASE}/cart`)}>← Back to bag</button>
      </form>
      <aside className="totals sheet-inset checkout-summary" aria-label="Order summary">
        <h2>Order summary</h2>
        {items.length === 0 ? <p>Your bag is empty. <Link href={`${BASE}/shop`}>Browse references</Link></p> : (
          <>
            <ul className="summary-items">
              {items.map((i) => <li key={i.key}><span>{i.name}<small>{i.variant} × {i.qty}</small></span><strong>{money(i.price * i.qty)}</strong></li>)}
            </ul>
            <p><span>Insured shipping &amp; duties</span><strong>Included</strong></p>
            <p className="totals-grand"><span>Total</span><strong>{money(subtotal)}</strong></p>
            <p className="fine">{CLAIMS.factLine}. {CLAIMS.returnsDays}-day worn returns.</p>
          </>
        )}
      </aside>
    </section>
  );
}

export { ReferenceTable, WristExplorer, statusLabel };
