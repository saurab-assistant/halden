import { ArticlePage } from "../../../../components/pages2";
import { ARTICLES } from "../../../../data/halden";
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug; const a = ARTICLES.find((x) => x.slug === slug);
  return { title: a ? `${a.title} — Halden bench notes` : "Halden" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ArticlePage slug={(await params).slug} />;
}
