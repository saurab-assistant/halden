import { CollectionPage } from "../../../../components/pages";
import { COLLECTIONS } from "../../../../data/halden";
export function generateStaticParams() { return COLLECTIONS.map((c) => ({ collection: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ collection: string }> }) {
  const slug = (await params).collection; const c = COLLECTIONS.find((x) => x.slug === slug);
  return { title: c ? `${c.name} — Halden` : "Halden" };
}
export default async function Page({ params }: { params: Promise<{ collection: string }> }) {
  return <CollectionPage slug={(await params).collection} />;
}
