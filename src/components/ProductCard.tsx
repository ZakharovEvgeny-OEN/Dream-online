import React from "react";
import type { Product } from "../types/Product";


export function ProductCard({ product,onAddToCart }: { product: Product;onAddToCart:(p: Product) => void }) {
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : null;

  const formatPrice = (n: number) => n.toLocaleString("ru-RU") + " ₽";

  const renderStars = (r: number) => {
    const full = Math.floor(r);
    const half = r - full >= 0.5;
    return (
      <div className="stars-inner">
        {[...Array(5)].map((_, i) => (
          <span key={i}>{i < full ? "★" : half && i === full ? "☆" : "☆"}</span>
        ))}
      </div>
    );
  };

  return (
    <article className="product-card">
      <div className="product-media">
        {discount && <div className="badge">-{discount}%</div>}
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-body">
        <div className="title">{product.title}</div>
        <div className="price-row">
          <div className="price">{formatPrice(product.price)}</div>
          {product.oldPrice && (
            <div className="old">{formatPrice(product.oldPrice)}</div>
          )}
        </div>
        <div className="rating-row">
          <div className="stars">{renderStars(product.rating || 0)}</div>
          <div className="reviews">{product.reviews ?? 0}</div>
        </div>
        <div className="card-actions">
          <button className="add" onClick={() => onAddToCart(product)}>В корзину</button>
          <button className="more ghost">Подробнее</button>
        </div>
      </div>
    </article>
  );
}
