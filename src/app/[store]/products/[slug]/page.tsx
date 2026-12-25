import { ProductPage } from "../../../../components/pages";
import { REFERENCES, bySlug } from "../../../../data/halden";
export function generateStaticParams() { return REFERENCES.map((r) => ({ slug: r.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const r = bySlug((await params).slug);
  return r ? { title: `${r.name} Ref. ${r.ref} — Halden`, description: r.blurb } : { title: "Halden" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ProductPage slug={(await params).slug} />;
}
