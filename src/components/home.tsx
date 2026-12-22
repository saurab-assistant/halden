import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { money } from "../lib/format";
import { Newsletter } from "./forms";
import { FilmInit } from "./film";

/* Halden — precision horology. Steel and ink, macro dial and movement,
   engineering restraint. Poster type over the product, one CTA per scene,
   measured motion. Principles only: monochrome grid + product-first
   photography (NOMOS), geometry and legibility over decoration
   (Grand Seiko). No copied look. */

const words = (text: string) =>
  text.split(" ").map((w, i) => (
    <span key={i} className="film-word">{w} </span>
  ));

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const from = (col: string) =>
    Math.min(...store.products.filter(p => p.collection === col).map(p => p.price));
  const picks: [string, string][] = [
    ["meridian-automatic-40", "Sunray ink dial, applied indices, sapphire back"],
    ["vector-chronograph", "Column-wheel pushers with a mechanical snap"],
    ["slim-dress-36", "8mm thin. Slides under any cuff, says nothing"],
    ["apex-chronograph", "Exhibition case back, hand-finished calibre"],
  ];
  const best = picks
    .map(([slug, note]) => ({ p: store.products.find(x => x.slug === slug)!, note }))
    .filter(x => x.p);
  const t = store.testimonials[0];

  return (
    <div className="film">
      <FilmInit />
      <div className="film-tickrail" aria-hidden="true"><i /></div>

      {/* SCENE 1 — threshold: the dial, macro, nothing else */}
      <section className="film-hero">
        <div className="film-hero-media">
          <Image className="film-hero-img" src="/img/hero.webp" alt="Halden Meridian Automatic macro — ink-blue sunray dial, applied steel baton indices, brushed steel bracelet on a slate backdrop" fill priority sizes="100vw" />
          <div className="film-hero-scrim" aria-hidden="true" />
        </div>
        <div className="film-hero-copy">
          <p className="film-eyebrow film-hero-fade">Halden Watch Co. — Regulated in five positions</p>
          <h1 className="film-h1">
            <span className="film-line"><span>±4 seconds</span></span>
            <span className="film-line"><span>a <em>day.</em></span></span>
          </h1>
          <p className="film-hero-sub film-hero-fade">
            Automatic, chronograph and dress watches, timed by hand<br />
            before they leave the bench. From {money(from("dress"))}.
          </p>
          <p className="film-hero-cta film-hero-fade">
            <Link href={`${b}/shop`}>Shop the watches</Link>
          </p>
        </div>
        <div className="film-hero-specs film-hero-fade" aria-hidden="true">
          <span>40 mm</span><span>316L steel</span><span>Sapphire</span><span>100 m</span>
        </div>
        <div className="film-dial" aria-hidden="true"><i className="film-dial-hand" /></div>
      </section>

      {/* SCENE 2 — manifesto + the numbers that matter */}
      <section className="film-manifesto">
        <p className="film-manifesto-text">
          {words("Fewer references, finished properly. Every movement regulated by hand, every dial printed to be read at a glance — built to be serviced, not replaced.")}
        </p>
        <div className="film-numbers" data-film-reveal>
          <div><strong>±4s</strong><span>Daily accuracy, regulated in five positions</span></div>
          <div><strong>28,800</strong><span>Beats per hour, hacking seconds</span></div>
          <div><strong>42h</strong><span>Power reserve on the Meridian calibre</span></div>
          <div><strong>5 years</strong><span>International warranty, signed timing card</span></div>
        </div>
      </section>

      {/* SCENE 3 — collection chapters */}
      <section className="film-chapters" aria-label="Collections">
        <Link className="film-chapter" href={`${b}/collections/automatic`}>
          <span className="film-chapter-media">
            <Image className="film-chapter-img pos-auto" src="/img/hero.webp" alt="Meridian Automatic ink-blue dial in macro" fill sizes="100vw" />
          </span>
          <span className="film-chapter-copy">
            <span className="film-chapter-kicker">Collection — 01</span>
            <span className="film-chapter-title">Automatic</span>
            <span className="film-chapter-note">Self-winding, regulated by hand · from {money(from("automatic"))}</span>
            <span className="film-chapter-go">View automatic →</span>
          </span>
        </Link>
        <Link className="film-chapter" href={`${b}/collections/chronograph`}>
          <span className="film-chapter-media">
            <Image className="film-chapter-img pos-chrono" src="/img/chronograph.webp" alt="Vector Chronograph matte black dial with three sub-dials and steel bracelet" fill sizes="100vw" />
          </span>
          <span className="film-chapter-copy">
            <span className="film-chapter-kicker">Collection — 02</span>
            <span className="film-chapter-title">Chronograph</span>
            <span className="film-chapter-note">Column-wheel timing, machined pushers · from {money(from("chronograph"))}</span>
            <span className="film-chapter-go">View chronograph →</span>
          </span>
        </Link>
        <Link className="film-chapter light" href={`${b}/collections/dress`}>
          <span className="film-chapter-media">
            <Image className="film-chapter-img pos-dress" src="/img/dress.webp" alt="Slim Dress silver brushed dial on a black leather strap against pale grey" fill sizes="100vw" />
          </span>
          <span className="film-chapter-copy">
            <span className="film-chapter-kicker">Collection — 03</span>
            <span className="film-chapter-title">Dress</span>
            <span className="film-chapter-note">Slim cases, quiet dials, no date window · from {money(from("dress"))}</span>
            <span className="film-chapter-go">View dress →</span>
          </span>
        </Link>
      </section>

      {/* SCENE 4 — the movement, full-bleed, with its spec sheet */}
      <section className="film-movement">
        <div className="film-movement-media">
          <Image className="film-chapter-img pos-move" src="/img/movement.webp" alt="Macro of a Halden movement through the sapphire case back — Geneva-striped bridges, balance wheel, ruby jewels and blued screws" fill sizes="100vw" />
          <div className="film-movement-scrim" aria-hidden="true" />
        </div>
        <div className="film-movement-copy">
          <p className="film-eyebrow" data-film-reveal>The movement</p>
          <h2 className="film-h2" data-film-reveal>Nothing decorative<br />without a <em>reason.</em></h2>
          <dl className="film-specs">
            <div className="film-spec-row"><dt>Calibre</dt><dd>24-jewel automatic, hacking seconds</dd></div>
            <div className="film-spec-row"><dt>Regulation</dt><dd>Five positions, ±4 s/day, signed card</dd></div>
            <div className="film-spec-row"><dt>Reserve</dt><dd>42 hours, hand-windable</dd></div>
            <div className="film-spec-row"><dt>Case</dt><dd>316L steel, sapphire front and back</dd></div>
            <div className="film-spec-row"><dt>Service</dt><dd>Standard gaskets &amp; screws — any good watchmaker</dd></div>
          </dl>
          <p className="film-movement-link" data-film-reveal>
            <Link href={`${b}/journal/how-we-regulate`}>How we regulate, in detail →</Link>
          </p>
        </div>
      </section>

      {/* SCENE 5 — the references */}
      <section className="film-pieces">
        <div className="film-pieces-head" data-film-reveal>
          <p className="film-eyebrow dark">The references</p>
          <h2 className="film-h2">Four ways<br />to keep <em>time.</em></h2>
        </div>
        <div className="film-pieces-grid">
          {best.map(({ p, note }, i) => (
            <Link key={p.slug} className={`film-piece ${i % 2 ? "offset" : ""}`} href={`${b}/products/${p.slug}`} data-film-reveal>
              <span className="film-piece-media">
                <Image className={`film-piece-img piece-${p.slug}`} src={p.images[0].replace("-p.webp", ".webp")} alt={p.name} fill sizes="(max-width:720px) 88vw, 42vw" />
              </span>
              <span className="film-piece-meta"><span>{p.name}</span><span>{money(p.price)}</span></span>
              <span className="film-piece-note">{note} · ★ {p.rating.toFixed(1)} ({p.reviews})</span>
            </Link>
          ))}
        </div>
        <p className="film-pieces-more" data-film-reveal>
          <Link href={`${b}/shop`}>Shop all ten references</Link>
        </p>
      </section>

      {/* SCENE 6 — materials, accuracy, ownership */}
      <section className="film-materials">
        <p className="film-eyebrow dark" data-film-reveal>Materials &amp; ownership</p>
        <h2 className="film-h2" data-film-reveal>Specified plainly.<br /><em>Kept for decades.</em></h2>
        <div className="film-materials-grid">
          <div data-film-reveal><h3>Steel, sapphire, leather</h3><p>316L cases machined, brushed and polished in small batches. Sapphire crystal front and back, anti-reflective where it counts. Full-grain straps, standard spring bars — no proprietary traps.</p></div>
          <div data-film-reveal><h3>Accuracy you can check</h3><p>Your watch ships with its individual timing card, signed by the watchmaker who regulated it. If it drifts outside ±4 seconds a day under warranty, we re-regulate it free.</p></div>
          <div data-film-reveal><h3>Priced without middlemen</h3><p>We sell directly, so the margin that would go to retail goes into the movement, the crystal and a five-year warranty. Insured shipping is free over {money(store.freeShipOver)}.</p></div>
        </div>
        <blockquote className="film-quote" data-film-reveal>
          <p>“{t.quote}”</p>
          <footer>{t.name} · {t.role}</footer>
        </blockquote>
      </section>

      {/* SCENE 7 — sizing, servicing, journal */}
      <section className="film-making">
        <p className="film-eyebrow dark" data-film-reveal>Fit &amp; aftercare</p>
        <h2 className="film-h2" data-film-reveal>Choose by wrist,<br />not by <em>guess.</em></h2>
        <div className="film-sizes" data-film-reveal>
          <div><strong>36 mm</strong><span>Wrists under 16 cm</span><p>Compact, cuff-clean. Field &amp; Slim Dress.</p></div>
          <div><strong>40 mm</strong><span>Wrists 16–19 cm</span><p>The default. Meridian, North GMT, Apex.</p></div>
          <div><strong>42 mm</strong><span>Wrists over 19 cm</span><p>Bolder presence. Atlas &amp; Vector.</p></div>
        </div>
        <p className="film-sizes-note" data-film-reveal>
          Lug-to-lug length matters more than diameter — it is listed on every product page.
          Between sizes? Size down; a watch should sit, not slide. 60-day returns, free exchanges.
        </p>
        <ol className="film-steps">
          <li data-film-reveal><span>01</span><div><h3>Regulate</h3><p>Timed in five positions on a timing machine, adjusted until the average sits within ±4 seconds a day, amplitude checked for health — not just accuracy.</p></div></li>
          <li data-film-reveal><span>02</span><div><h3>Warranty</h3><p>Five years on movement, case, dial and hands. Accidental damage gets fixed-price workshop repairs, quoted before we start.</p></div></li>
          <li data-film-reveal><span>03</span><div><h3>Service</h3><p>Every five to seven years: full disassembly, cleaning, re-lubrication, new gaskets, pressure test, re-regulation. Published pricing, standard calibres.</p></div></li>
          <li data-film-reveal><span>04</span><div><h3>Journal</h3><p>Regulation, strap choice and servicing intervals — the workshop notes, written plainly. <Link href={`${b}/journal`}>Read the journal →</Link></p></div></li>
        </ol>
      </section>

      {/* CLOSING */}
      <section className="film-closing">
        <h2 className="film-closing-h">
          <span className="film-closing-line"><span>Keep time.</span></span>
          <span className="film-closing-line"><span>Keep the <em>watch.</em></span></span>
        </h2>
        <p className="film-closing-cta" data-film-reveal>
          <Link href={`${b}/shop`}>Shop the watches</Link>
        </p>
        <div className="film-newsletter" data-film-reveal>
          <Newsletter store={store} />
        </div>
      </section>
    </div>
  );
}
