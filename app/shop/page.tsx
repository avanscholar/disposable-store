import type { Metadata } from "next";
import { Storefront } from "@/components/storefront";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return <section className="section page-section"><div className="page-heading"><span className="eyebrow">SHIVA DISPOSAL CATALOG</span><h1>Find products by type</h1><p>Select a product type from the left, then choose a size or subcategory.</p></div><Storefront /></section>;
}
