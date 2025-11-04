import React, { useEffect, useState } from "react";




import "./../styles/dream.css";
import type { Product } from "../types/Product";
import { AdminUpload } from "./AdminUpload";
import { ProductsGrid } from "./ProductsGrid";
import { Banner } from "./Banner";
import { Header } from "./Header";
import dreamboyImg from "../assets/dreamboy.jpeg"
import {RegisterModal} from "./RegisterModal";
import { CartModal } from "./CartModal";

const SAMPLE_PRODUCTS: Product[] = [ 



{
id: "p2",
title: "Стильная сумка через плечо",
price: 1999,
oldPrice: 2599,
description: "Компактная, с несколькими отделениями",
rating: 4.2,
reviews: 42,
image: dreamboyImg
},
{
id: "p3",
title: "Тёплый свитер из шерсти",
price: 3199,
oldPrice: 3999,
description: "Мягкий, не колется",
rating: 4.8,
reviews: 87,
image: dreamboyImg
},
{
id: "p4",
title: "Часы с кожаным ремешком",
price: 4599,
oldPrice: 5999,
description: "Водонепроницаемые, оригинальный дизайн",
rating: 4.6,
reviews: 210,
image: dreamboyImg
},
{
id: "p5",
title: "Наушники с шумоподавлением",
price: 5299,
oldPrice: 6999,
description: "До 30 часов автономной работы",
rating: 4.4,
reviews: 340,
image: dreamboyImg
},
{
id: "p6",
title: "Спортивные штаны",
price: 1299,
oldPrice: 1799,
description: "Эластичные, быстро сохнут",
rating: 4.1,
reviews: 54,
image: dreamboyImg
},
{
id: "p7",
title: "Рюкзак для ноутбука 15''",
price: 2799,
oldPrice: 3499,
description: "Защита ноутбука, USB-порт",
rating: 4.3,
reviews: 98,
image: dreamboyImg
},
{
id: "p8",
title: "Косметика набором",
price: 899,
oldPrice: 1299,
description: "Набор мини-форматов",
rating: 4.0,
reviews: 12,
image: dreamboyImg
}]

export default function DreamOnlineHome() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
   const [user, setUser] = useState<string | null>(null); // хранит имя пользователя
  const [showRegister, setShowRegister] = useState(false);
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState(false);
  const[count,setCount]=useState(0);

  useEffect(() => {
  setLoading(true);
  
  const saved = localStorage.getItem("do_products");
  if (saved) {
    setProducts(JSON.parse(saved));
  } else { 
    setProducts(SAMPLE_PRODUCTS); 
    localStorage.setItem("do_products", JSON.stringify(SAMPLE_PRODUCTS));
  }

  setLoading(false);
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
  const handleAddToCart = (p: Product) => {
    setCartItems(prev => [...prev, p]);
    setCount(prev => prev + 1);

  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="dream-online-root">
      <Header onSearch={handleSearch}
      onLogin={() => setShowRegister(true)}
        user={user} 
        onCartClick={() => setShowCart(true)} count={count}/>
        {showRegister && (
        <RegisterModal
          onClose={() => setShowRegister(false)}
          onRegister={(username) => {
            setUser(username);
            setShowRegister(false);
          }}
        />
      )}

      {user ? (
        <AdminUpload onAdd={handleAdd} setUser={setUser} />
      ) : (
        <ProductsGrid products={[]} loading={false} onAddToCart={handleAddToCart} />
      )}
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

            
            <h2 className="section-title">Популярные товары</h2>
            <ProductsGrid products={filtered} loading={loading} onAddToCart={handleAddToCart} />
          </section>
        </div>
      </main>
      {showCart && (
        <CartModal
          items={cartItems}
          onClose={() => setShowCart(false)}
          onRemove={handleRemoveFromCart}
        />
      )}
      <footer className="do-footer">
        <div className="container">
          © {new Date().getFullYear()} МЕЧТА В ОНЛАЙН — Все права защищены
        </div>
      </footer>
    </div>
  );
}
