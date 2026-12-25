# Halden — Bench Book watch store

Luxury premium watch store built on the Bench Book direction: graphite-ink
`#161C22` / blueprint `#1E3444` / brass, IBM Plex Sans Condensed + Sans +
Mono (data only), dimensioned technical-drawing entrance, reference index
table (sortable/filterable/compare), true-scale wrist explorer
(140–210mm, ellipse maths, calibration honesty), regulation record, and a
dimensioned-elevation PDP. Bench motif capped to entrance / explorer /
regulation; the rest is photography, space and service.

Single data source: `src/data/halden.ts` — every number on every route
reads from the ten `Reference` records (validated at import). Reference
scheme `H.<caseØ>.<seq>`; Halden calibre codes with bought-in base
disclosed; accuracy defined once in `CLAIMS` (mean of five positions
within ±4 s/day, wider on-wrist range stated); strap is the only variant
axis with explicit price deltas; no compare-at prices, no promo codes;
sold-out Apex (edition of 300) is unpurchasable with a waitlist.

Imagery: local `public/img/hd-*.webp` only, no remote stock. Five dial
designs cover ten references as size/family siblings; movement, dial
macro, case-side and on-wrist photographs appear only on the blue
Meridian references they actually depict.

Routes: `/halden` home, shop, collections (automatic/chronograph/dress),
PDP per reference, compare, regulation, service, about, journal +
articles, contact, FAQ, search (reference numbers work), wishlist, bag,
demo checkout.

## Run
```bash
npm install
npm run dev    # http://localhost:3000 -> /halden
npm run build
```
Demo checkout takes no real payment (use 4242 4242 4242 4242).
