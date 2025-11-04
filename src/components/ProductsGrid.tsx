import React from "react";

import { ProductCard } from "./ProductCard";
import { SkeletonCard } from "./SkeletonCard";
import type { Product } from "../types/Product";


export function ProductsGrid({
  products,
  loading,onAddToCart
}: {
  products: Product[];
  loading: boolean;
  onAddToCart: (p: Product) => void;
}) {
  return (
    <div className="product-grid">
      {loading
        ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
        : products.map(p => <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />)}
    </div>
  );
}
