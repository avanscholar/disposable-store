"use client";

import { ChevronRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { productTypes, products } from "@/lib/products";
import { ProductCard } from "./product-card";

export function Storefront({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [productType, setProductType] = useState("All Products");
  const [subcategory, setSubcategory] = useState("All");
  const [limit, setLimit] = useState(compact ? 6 : 24);
  const subcategories = useMemo(() => {
    const relevant = productType === "All Products" ? products : products.filter((product) => product.productType === productType);
    return ["All", ...Array.from(new Set(relevant.map((product) => product.subcategory))).sort()];
  }, [productType]);
  const filtered = useMemo(() => products.filter((product) =>
    (productType === "All Products" || product.productType === productType) &&
    (subcategory === "All" || product.subcategory === subcategory) &&
    `${product.name} ${product.productType} ${product.subcategory}`.toLowerCase().includes(query.toLowerCase())), [query, productType, subcategory]);
  const visible = compact && !query && productType === "All Products" ? filtered.filter((item) => item.featured) : filtered;

  function selectType(type: string) {
    setProductType(type);
    setSubcategory("All");
    setLimit(compact ? 6 : 24);
  }

  return <div className="storefront">
    {!compact && <div className="catalog-notice"><strong>{products.length} products available</strong><span>Choose a product type, then select a size or subcategory.</span></div>}
    <div className={compact ? "catalog-layout compact-catalog" : "catalog-layout"}>
      <aside className="catalog-sidebar" aria-label="Product types">
        <h3>Product Types</h3>
        <div className="type-list">{productTypes.map((type) => {
          const count = type === "All Products" ? products.length : products.filter((product) => product.productType === type).length;
          return <button key={type} className={productType === type ? "active" : ""} onClick={() => selectType(type)}><span>{type}</span><small>{count}</small><ChevronRight size={15} /></button>;
        })}</div>
      </aside>
      <div className="catalog-main">
        <label className="search-box"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products…" /></label>
        <div className="catalog-selection"><div><small>Showing</small><h3>{productType}</h3></div><span>{filtered.length} items</span></div>
        <div className="subcategory-list" aria-label="Product subcategories">{subcategories.map((item) => <button key={item} className={subcategory === item ? "active" : ""} onClick={() => { setSubcategory(item); setLimit(compact ? 6 : 24); }}>{item}</button>)}</div>
        <div className="product-grid">{visible.slice(0, limit).map((product) => <ProductCard key={product.id} product={product} />)}</div>
        {!visible.length && <div className="empty-state"><h3>No products found</h3><p>Try another product type, size, or search.</p></div>}
        {visible.length > limit && <div className="load-more"><button className="button secondary-button" onClick={() => setLimit((current) => current + 24)}>Show more products</button><span>Showing {Math.min(limit, visible.length)} of {visible.length}</span></div>}
      </div>
    </div>
  </div>;
}
