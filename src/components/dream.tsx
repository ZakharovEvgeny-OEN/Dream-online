import React, { useEffect, useState, type JSX } from "react";

// DreamOnlineHome.tsx
// Single-file React + TypeScript component that implements:
// - Header (logo, search, cart)
// - Banner
// - Product grid (Wildberries-like)
// - Skeleton loading while fetching
// - Admin upload form (add products with image upload or URL)
// - Uses plain CSS embedded via a <style> tag so you can paste this file into your project

export type Product = {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  description?: string;
  rating?: number; // 0..5
  reviews?: number;
  image: string; // data URL or remote URL
};

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Удобные кроссовки для прогулок",
    price: 2499,
    oldPrice: 3499,
    description: "Лёгкие дышащие кроссовки",
    rating: 4.5,
    reviews: 123,
    image: "https://picsum.photos/id/21/400/400",
  },
  {
    id: "p2",
    title: "Стильная сумка через плечо",
    price: 1999,
    oldPrice: 2599,
    description: "Компактная, с несколькими отделениями",
    rating: 4.2,
    reviews: 42,
    image: "https://picsum.photos/id/1011/400/400",
  },
  {
    id: "p3",
    title: "Тёплый свитер из шерсти",
    price: 3199,
    oldPrice: 3999,
    description: "Мягкий, не колется",
    rating: 4.8,
    reviews: 87,
    image: "https://picsum.photos/id/1005/400/400",
  },
  {
    id: "p4",
    title: "Часы с кожаным ремешком",
    price: 4599,
    oldPrice: 5999,
    description: "Водонепроницаемые, оригинальный дизайн",
    rating: 4.6,
    reviews: 210,
    image: "https://picsum.photos/id/1062/400/400",
  },
  {
    id: "p5",
    title: "Наушники с шумоподавлением",
    price: 5299,
    oldPrice: 6999,
    description: "До 30 часов автономной работы",
    rating: 4.4,
    reviews: 340,
    image: "https://picsum.photos/id/180/400/400",
  },
  {
    id: "p6",
    title: "Спортивные штаны",
    price: 1299,
    oldPrice: 1799,
    description: "Эластичные, быстро сохнут",
    rating: 4.1,
    reviews: 54,
    image: "https://picsum.photos/id/1025/400/400",
  },
  {
    id: "p7",
    title: "Рюкзак для ноутбука 15''",
    price: 2799,
    oldPrice: 3499,
    description: "Защита ноутбука, USB-порт",
    rating: 4.3,
    reviews: 98,
    image: "https://picsum.photos/id/103/400/400",
  },
  {
    id: "p8",
    title: "Косметика набором",
    price: 899,
    oldPrice: 1299,
    description: "Набор мини-форматов",
    rating: 4.0,
    reviews: 12,
    image: "https://picsum.photos/id/237/400/400",
  },
];

function formatPrice(n: number) {
  return n.toLocaleString("ru-RU") + " ₽";
}

function calcDiscount(oldP?: number, p?: number) {
  if (!oldP || !p || oldP <= p) return null;
  const d = Math.round(((oldP - p) / oldP) * 100);
  return d;
}

// Header component
function Header({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState("");
  return (
    <header className="do-header">
      <div className="do-header-inner">
        <div className="logo">МЕЧТА <span>В ОНЛАЙН</span></div>
        <div className="search">
          <input
            placeholder="Поиск по товарам и брендам"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') onSearch(q); }}
          />
          <button onClick={() => onSearch(q)}>Поиск</button>
        </div>
        <div className="header-actions">
          <button className="ghost">Войти</button>
          <button className="ghost">Избранное</button>
          <button className="cart">Корзина (0)</button>
        </div>
      </div>
    </header>
  );
}

// Banner component
function Banner() {
  return (
    <section className="do-banner">
      <div className="do-banner-inner">
        <h1>Добро пожаловать в МЕЧТА В ОНЛАЙН</h1>
        <p>Большой выбор товаров. Быстрая доставка. Выгодные скидки.</p>
        <button className="primary">Перейти к товарам</button>
      </div>
    </section>
  );
}

// ProductCard
function ProductCard({ product }: { product: Product }) {
  const discount = calcDiscount(product.oldPrice, product.price);
  return (
    <article className="product-card">
      <div className="product-media">
        {discount ? <div className="badge">-{discount}%</div> : null}
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-body">
        <div className="title">{product.title}</div>
        <div className="price-row">
          <div className="price">{formatPrice(product.price)}</div>
          {product.oldPrice ? <div className="old">{formatPrice(product.oldPrice)}</div> : null}
        </div>
        <div className="rating-row">
          <div className="stars">{renderStars(product.rating || 0)}</div>
          <div className="reviews">{product.reviews ?? 0}</div>
        </div>
        <div className="card-actions">
          <button className="add">В корзину</button>
          <button className="more ghost">Подробнее</button>
        </div>
      </div>
    </article>
  );
}

function renderStars(r: number) {
  const full = Math.floor(r);
  const half = r - full >= 0.5;
  const arr: JSX.Element[] = [];
  for (let i = 0; i < 5; i++) {
    if (i < full) arr.push(<span key={i}>★</span>);
    else if (i === full && half) arr.push(<span key={i}>☆</span>);
    else arr.push(<span key={i}>☆</span>);
  }
  return <div className="stars-inner">{arr}</div>;
}

// Skeleton card used while loading
function SkeletonCard() {
  return (
    <article className="product-card skeleton">
      <div className="product-media"><div className="s-img"/></div>
      <div className="product-body">
        <div className="s-line s-title" />
        <div className="s-line s-price" />
        <div className="s-line s-rating" />
        <div className="s-line s-button" />
      </div>
    </article>
  );
}

// Admin upload form - you can later move this to a protected admin page
function AdminUpload({ onAdd }: { onAdd: (p: Product) => void }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [oldPrice, setOldPrice] = useState<number | undefined>(undefined);
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState(4);
  const [reviews, setReviews] = useState(0);
  const [imageURL, setImageURL] = useState("");
  const [filePreview, setFilePreview] = useState<string | null>(null);

  useEffect(() => {
    // clear preview if imageURL set
    if (imageURL) setFilePreview(null);
  }, [imageURL]);

  const handleFile = (f?: File) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setFilePreview(String(reader.result));
    reader.readAsDataURL(f);
  };

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!title || !price) return alert("Введите название и цену");
    const id = "p-" + Date.now();
    const image = filePreview || imageURL || "https://via.placeholder.com/400";
    const product: Product = {
      id,
      title,
      price,
      oldPrice: oldPrice && oldPrice > 0 ? oldPrice : undefined,
      description,
      rating,
      reviews,
      image,
    };
    onAdd(product);
    // reset
    setTitle(""); setPrice(0); setOldPrice(undefined); setDescription(""); setRating(4); setReviews(0); setImageURL(""); setFilePreview(null);
  };

  return (
    <section className="admin-upload">
      <h3>Инструмент загрузки товаров (быстро)</h3>
      <form onSubmit={submit} className="upload-form">
        <div className="row">
          <input placeholder="Название" value={title} onChange={e=>setTitle(e.target.value)} />
          <input placeholder="Цена" type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} />
          <input placeholder="Старая цена (опционально)" type="number" value={oldPrice ?? ''} onChange={e=>setOldPrice(e.target.value ? Number(e.target.value) : undefined)} />
        </div>
        <div className="row">
          <input placeholder="Image URL (или загрузите файл ниже)" value={imageURL} onChange={e=>setImageURL(e.target.value)} />
        </div>
        <div className="row file-row">
          <input type="file" accept="image/*" onChange={e=>handleFile(e.target.files?.[0])} />
          {filePreview ? <img className="preview" src={filePreview} alt="preview" /> : null}
        </div>
        <div className="row">
          <textarea placeholder="Описание" value={description} onChange={e=>setDescription(e.target.value)} />
        </div>
        <div className="row small">
          <input placeholder="Рейтинг (0-5)" type="number" min={0} max={5} step={0.1} value={rating} onChange={e=>setRating(Number(e.target.value))} />
          <input placeholder="Отзывы" type="number" value={reviews} onChange={e=>setReviews(Number(e.target.value))} />
        </div>
        <div className="row">
          <button className="primary" type="submit">Добавить товар</button>
        </div>
      </form>
    </section>
  );
}

// Main exported component
export default function DreamOnlineHome() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    // simulate loading
    setLoading(true);
    const t = setTimeout(() => {
      // load from localStorage if exists
      const saved = localStorage.getItem("do_products");
      if (saved) setProducts(JSON.parse(saved));
      else { setProducts(SAMPLE_PRODUCTS); localStorage.setItem("do_products", JSON.stringify(SAMPLE_PRODUCTS)); }
      setLoading(false);
    }, 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    localStorage.setItem("do_products", JSON.stringify(products));
  }, [products]);

  const handleAdd = (p: Product) => {
    setProducts(prev => [p, ...prev]);
  };

  const handleSearch = (q: string) => setQuery(q.trim().toLowerCase());

  const filtered = products.filter(p => p.title.toLowerCase().includes(query) || (p.description || "").toLowerCase().includes(query));

  return (
    <div className="dream-online-root">
      <style>{STYLES}</style>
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

            <div className="product-grid">
              {loading ? (
                // show 8 skeletons
                Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              ) : (
                filtered.map(p => <ProductCard key={p.id} product={p} />)
              )}
            </div>

          </section>
        </div>
      </main>

      <footer className="do-footer">
        <div className="container">© {new Date().getFullYear()} МЕЧТА В ОНЛАЙН — Все права защищены</div>
      </footer>
    </div>
  );
}

const STYLES = `
:root{
  --accent:#a100ff; /* яркий фиолетовый */
  --accent-2:#cb11ab;
  --bg:#f6f6fb;
  --card:#fff;
  --muted:#9b9b9b;
}
*{box-sizing:border-box}
body{font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; margin:0; background:var(--bg); color:#111}
.container{max-width:1200px;margin:0 auto;padding:16px}

.do-header{background:linear-gradient(90deg,var(--accent),var(--accent-2)); color:white; padding:12px 0}
.do-header-inner{display:flex;gap:16px;align-items:center}
.logo{font-weight:700;font-size:20px;margin-left:8px}
.logo span{font-weight:400;font-size:14px;display:block}
.search{flex:1;display:flex;gap:8px;align-items:center}
.search input{flex:1;padding:10px;border-radius:6px;border:0}
.search button{padding:10px 14px;border-radius:6px;background:#fff;color:var(--accent);border:0;font-weight:600}
.header-actions{display:flex;gap:8px}
.header-actions .ghost{background:transparent;border:1px solid rgba(255,255,255,0.25);color:white;padding:8px 10px;border-radius:6px}
.header-actions .cart{background:rgba(255,255,255,0.12);padding:8px 10px;border-radius:8px;border:0}

.do-banner{background:linear-gradient(90deg, rgba(161,0,255,0.08), rgba(203,17,171,0.06)); padding:28px;border-radius:12px;margin:18px 0}
.do-banner-inner{display:flex;flex-direction:column;gap:10px}
.do-banner h1{margin:0;color:var(--accent)}
.do-banner p{margin:0;color:var(--muted)}
.do-banner .primary{align-self:flex-start;padding:10px 18px;border-radius:8px;border:0;background:var(--accent);color:white}

.content-row{display:flex;gap:24px}
.filters{width:220px;background:var(--card);padding:14px;border-radius:10px}
.filters h4{margin:0 0 8px}
.filters ul{list-style:none;padding:0;margin:0 0 12px}
.filters li{padding:8px 6px;border-radius:6px;cursor:pointer}
.filters li:hover{background:#f2f2f6}
.products-area{flex:1}
.section-title{margin:12px 0}

.product-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
@media (max-width:1100px){.product-grid{grid-template-columns:repeat(3,1fr)}}
@media (max-width:760px){.content-row{flex-direction:column}.filters{width:100%}.product-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:420px){.product-grid{grid-template-columns:1fr}}

.product-card{background:var(--card);border-radius:10px;overflow:hidden;box-shadow:0 2px 6px rgba(16,16,16,0.05);display:flex;flex-direction:column}
.product-media{position:relative;min-height:200px;background:#fff;display:flex;align-items:center;justify-content:center}
.product-media img{width:100%;height:100%;object-fit:cover}
.badge{position:absolute;left:8px;top:8px;background:var(--accent);color:white;padding:6px 8px;border-radius:6px;font-weight:700}
.product-body{padding:12px;display:flex;flex-direction:column;gap:8px}
.title{font-size:14px;min-height:40px}
.price-row{display:flex;gap:8px;align-items:center}
.price{font-weight:700}
.old{color:var(--muted);text-decoration:line-through;font-size:13px}
.rating-row{display:flex;gap:8px;align-items:center;color:var(--muted);font-size:13px}
.stars-inner span{color:#f4b400}
.card-actions{display:flex;gap:8px;margin-top:auto}
.add{background:var(--accent);color:white;padding:8px 10px;border-radius:8px;border:0}
.more{padding:8px 10px;border-radius:8px;border:1px solid #eee}

/* Skeleton styles */
.skeleton .s-img{height:180px;background:linear-gradient(90deg,#eee,#f3f3f3,#eee);animation: shimmer 1.2s infinite}
.skeleton .s-line{height:14px;background:#eee;border-radius:6px}
.s-title{width:80%;height:18px}
.s-price{width:40%;margin-top:10px}
.s-rating{width:30%;margin-top:8px}
.s-button{width:60%;height:36px;margin-top:14px}
@keyframes shimmer{0%{background-position:-200px 0}100%{background-position:200px 0}}

/* Admin upload */
.admin-upload{background:linear-gradient(90deg,rgba(161,0,255,0.04),transparent);padding:10px;border-radius:10px;margin-bottom:14px}
.upload-form .row{display:flex;gap:8px;margin-bottom:8px}
.upload-form input,.upload-form textarea,.upload-form select{flex:1;padding:8px;border-radius:8px;border:1px solid #e6e6e9}
.upload-form textarea{min-height:64px}
.file-row .preview{width:80px;height:80px;object-fit:cover;border-radius:6px}
.upload-form .small input{flex:0 0 120px}

.do-footer{padding:18px 0;margin-top:18px}
` 
