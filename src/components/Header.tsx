import React, { useState } from "react";
export function Header({ onSearch }: { onSearch: (q: string) => void }) {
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