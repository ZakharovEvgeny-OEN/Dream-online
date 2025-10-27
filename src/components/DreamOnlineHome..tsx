import React, { useEffect, useState } from "react";




import "./../styles/dream.css";
import type { Product } from "../types/Product";
import { AdminUpload } from "./AdminUpload";
import { ProductsGrid } from "./ProductsGrid";
import { Banner } from "./Banner";
import { Header } from "./Header";


const SAMPLE_PRODUCTS: Product[] = [  ];

export default function DreamOnlineHome() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      const saved = localStorage.getItem("do_products");
      if (saved) setProducts(JSON.parse(saved));
      else {
        setProducts(SAMPLE_PRODUCTS);
        localStorage.setItem("do_products", JSON.stringify(SAMPLE_PRODUCTS));
      }
      setLoading(false);
    }, 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    localStorage.setItem("do_products", JSON.stringify(products));
  }, [products]);

  const handleAdd = (p: Product) => setProducts(prev => [p, ...prev]);
  const handleSearch = (q: string) => setQuery(q.trim().toLowerCase());

  const filtered = products.filter(
    p =>
      p.title.toLowerCase().includes(query) ||
      (p.description || "").toLowerCase().includes(query)
  );

  return (
    <div className="dream-online-root">
      <Header onSearch={handleSearch} />
      <main className="container">
        <Banner />
        <div className="content-row">
          <aside className="filters">
            <h4>Категории</h4>
            <ul>
              <li>Одежда</li>
              <li>Обувь</li>
              <li>Аксессуары</li>
              <li>Электроника</li>
            </ul>
            <h4>Сортировать</h4>
            <select>
              <option>По популярности</option>
              <option>По цене (возр.)</option>
              <option>По цене (уб.)</option>
              <option>Новинки</option>
            </select>
          </aside>
          <section className="products-area">
            <AdminUpload onAdd={handleAdd} />
            <h2 className="section-title">Популярные товары</h2>
            <ProductsGrid products={filtered} loading={loading} />
          </section>
        </div>
      </main>
      <footer className="do-footer">
        <div className="container">
          © {new Date().getFullYear()} МЕЧТА В ОНЛАЙН — Все права защищены
        </div>
      </footer>
    </div>
  );
}
