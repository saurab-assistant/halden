import { notFound } from "next/navigation";
import { CartProvider } from "../../lib/cart";
import { Header, Footer, CartDrawer, Toast } from "../../components/halden";
export function generateStaticParams() { return [{ store: "halden" }]; }
export default async function StoreLayout({ children, params }: { children: React.ReactNode; params: Promise<{ store: string }> }) {
  if ((await params).store !== "halden") notFound();
  return (
    <CartProvider storeSlug="halden">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <CartDrawer />
      <Toast />
    </CartProvider>
  );
}
